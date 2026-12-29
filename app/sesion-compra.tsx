// app/sesion-compra.tsx
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { CameraView, useCameraPermissions } from 'expo-camera';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useSesionCompra } from '@/context/SesionCompraContext';
import { usePremium } from '@/context/PremiumContext';
import { TicketEnSesionCard } from '@/components/sesion/TicketEnSesionCard';
import { crearItem, crearTicket } from '@/lib/sesion';
import { ocrConFallback } from '@/lib/ocr/ocrProviders';
import { parseTicketV2 } from '@/lib/ocr/parseTicketV2';
import { ticketDesdeOcrV2 } from '@/lib/ocr/ticketDesdeOcrV2';
import { getQuota, consumirTicket } from '@/lib/premium/ticketQuota';

// ======================================================
// PACKS RÁPIDOS
// ======================================================

const PACKS_RAPIDOS = [
  {
    id: 'desayuno',
    nombre: 'Desayuno',
    ingredientes: [
      { ingredienteId: 'huevo', nombre: 'Huevo', unidad: 'pz' },
      { ingredienteId: 'leche', nombre: 'Leche', unidad: 'l' },
      { ingredienteId: 'pan', nombre: 'Pan', unidad: 'pz' },
      { ingredienteId: 'cafe', nombre: 'Café', unidad: 'g' },
      { ingredienteId: 'azucar', nombre: 'Azúcar', unidad: 'kg' },
      { ingredienteId: 'mantequilla', nombre: 'Mantequilla', unidad: 'pz' },
    ],
  },
] as const;

// ======================================================
// PANTALLA
// ======================================================

export default function SesionCompraScreen() {
  const insets = useSafeAreaInsets();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const {
    sesion,
    cargando,
    finalizando,
    totalActual,
    puedeFinalizar,
    agregarTicket,
    eliminarTicket,
    finalizar,
    agregarProductoBarcode,
  } = useSesionCompra();

  // 🆕 Premium
  const { isPremium, esBeta } = usePremium();
  const tieneAccesoTotal = isPremium || esBeta;

  const [modalVisible, setModalVisible] = useState(false);
  const [scannerVisible, setScannerVisible] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrStep, setOcrStep] = useState('');

  const tickets = sesion?.tickets ?? [];
  const bloqueada = sesion !== null && sesion.estado !== 'activa';

  // ===== Acciones =====

  const handleManual = () => {
    setModalVisible(false);
    router.push('/revisar-ticket');
  };

  const handleBarcode = () => {
    setModalVisible(false);
    setScannerVisible(true);
  };

  const handleQuickPacks = () => {
    const pack = PACKS_RAPIDOS[0];
    const items = pack.ingredientes.map(ing =>
      crearItem({
        ingredienteId: ing.ingredienteId,
        nombre: ing.nombre,
        cantidad: 1,
        unidad: ing.unidad,
        fuente: 'pack',
      }),
    );
    const ticket = crearTicket({
      tienda: pack.nombre,
      items,
      fuente: 'pack',
    });
    agregarTicket(ticket);
    setModalVisible(false);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleScanProduct = (data: string): boolean => {
    return agregarProductoBarcode({
      id: `barcode_${data}`,
      nombre: `Producto ${data}`,
      noCatalogado: true,
    });
  };

  // 🆕 Escanear ticket con OCR + gate de cuota
  const handleScanTicket = async () => {
    if (!tieneAccesoTotal) {
      const quota = await getQuota();
      if (quota.restantes <= 0) {
        Alert.alert(
          'Llegaste al límite mensual',
          `Ya escaneaste ${quota.limite} tickets este mes. Actualiza a Premium para escanear sin límite.`,
          [
            { text: 'Más tarde', style: 'cancel' },
            {
              text: 'Ver Premium',
              onPress: () =>
                router.push({
                  pathname: '/premium',
                  params: { feature: 'unlimited_tickets' },
                }),
            },
          ],
        );
        return;
      }

      if (quota.esUltimoTicket) {
        Alert.alert(
          'Último ticket del mes',
          `Este es tu último escaneo gratis. Te quedan ${quota.restantes} este mes.`,
        );
      }
    }

    setModalVisible(false);
    Alert.alert('Escanear ticket', '¿Cómo quieres cargar el ticket?', [
      {
        text: 'Tomar foto',
        onPress: async () => {
          const perm = await ImagePicker.requestCameraPermissionsAsync();
          if (!perm.granted) {
            Alert.alert(
              'Permiso necesario',
              'Activa la cámara para escanear.',
            );
            return;
          }
          const res = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.85,
            allowsEditing: false,
          });
          if (res.canceled) return;
          await procesarTicketImagen(res.assets[0].uri);
        },
      },
      {
        text: 'Desde galería',
        onPress: async () => {
          const res = await ImagePicker.launchImageLibraryAsync({
           mediaTypes: ['images'],
            quality: 0.85,
            allowsEditing: false,
          });
          if (res.canceled) return;
          await procesarTicketImagen(res.assets[0].uri);
        },
      },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  const procesarTicketImagen = async (uri: string) => {
    setOcrLoading(true);
    try {
      setOcrStep('Leyendo el ticket…');
      const ocr = await ocrConFallback(uri);

      setOcrStep('Identificando la tienda…');
      const parsed = parseTicketV2(ocr.texto);

      if (parsed.items.length === 0) {
        Alert.alert(
          'No se detectaron productos',
          `El OCR (${ocr.provider}) leyó el ticket pero no pude identificar productos.\n\n¿Ver texto crudo?`,
          [
            { text: 'Cancelar', style: 'cancel' },
            {
              text: 'Ver texto',
              onPress: () =>
                Alert.alert('Texto del ticket', ocr.texto.slice(0, 2500)),
            },
          ],
        );
        return;
      }

      setOcrStep(`Encontrando ${parsed.items.length} productos…`);
      const { ticket } = ticketDesdeOcrV2(parsed, uri);

      agregarTicket(ticket);

      // 🆕 Consumir cuota solo si no tiene acceso total
      if (!tieneAccesoTotal) {
        await consumirTicket();
      }

      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.push({
        pathname: '/revisar-ticket',
        params: { ticketId: ticket.id },
      });
    } catch (e: any) {
      Alert.alert(
        'Error al escanear',
        e?.message ?? 'No se pudo leer el ticket. Intenta con más luz.',
      );
    } finally {
      setOcrLoading(false);
      setOcrStep('');
    }
  };

  const handleEliminarTicket = (ticketId: string) => {
    Alert.alert('Eliminar ticket', '¿Quitar este ticket de la compra?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          eliminarTicket(ticketId);
          void Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Warning,
          );
        },
      },
    ]);
  };

  const handleFinalizar = () => {
    if (!puedeFinalizar) return;

    Alert.alert(
      'Finalizar compra',
      `¿Finalizar la compra con ${tickets.length} ticket(s)? Total: $${totalActual.toFixed(0)}`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Finalizar',
          onPress: async () => {
            try {
              await finalizar();
              void Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Success,
              );

              Alert.alert(
                '¡Compra finalizada! 🎉',
                'Tu despensa ya está actualizada. Chef Luna tiene nuevas recomendaciones.',
                [
                  {
                    text: 'Ver recetas',
                    onPress: () => router.replace('/(tabs)/despensa'),
                  },
                  {
                    text: 'Cerrar',
                    style: 'cancel',
                    onPress: () => {
                      if (router.canGoBack()) router.back();
                      else router.replace('/');
                    },
                  },
                ],
              );
            } catch (e: any) {
              Alert.alert(
                'Error',
                e?.message ?? 'No se pudo finalizar la compra.',
              );
            }
          },
        },
      ],
    );
  };

  if (cargando) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={theme.accent} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 100 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={22}
              color={theme.text}
            />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>NUEVA COMPRA</Text>
            <Text style={styles.title}>
              {tickets.length} ticket{tickets.length !== 1 ? 's' : ''} · $
              {totalActual.toFixed(0)}
            </Text>
          </View>
        </View>

        {/* TICKETS */}
        {tickets.length === 0 ? (
          <View style={styles.emptyTickets}>
            <MaterialCommunityIcons
              name="receipt"
              size={42}
              color={theme.textMuted}
            />
            <Text style={styles.emptyTicketsTitle}>Aún no hay tickets</Text>
            <Text style={styles.emptyTicketsText}>
              Toca “Agregar otro ticket” para empezar.
            </Text>
          </View>
        ) : (
          tickets.map(ticket => (
            <TicketEnSesionCard
              key={ticket.id}
              ticket={ticket}
              onEditar={() =>
                router.push({
                  pathname: '/revisar-ticket',
                  params: { ticketId: ticket.id },
                })
              }
              onEliminar={() => handleEliminarTicket(ticket.id)}
            />
          ))
        )}

        {/* AGREGAR TICKET */}
        <TouchableOpacity
          style={[styles.addTicketBtn, bloqueada && { opacity: 0.45 }]}
          onPress={() => setModalVisible(true)}
          activeOpacity={0.86}
          disabled={bloqueada}
        >
          <MaterialCommunityIcons name="plus" size={20} color={theme.accent} />
          <Text style={styles.addTicketBtnText}>Agregar otro ticket</Text>
        </TouchableOpacity>

        {/* FINALIZAR */}
        <TouchableOpacity
          style={[
            styles.finalizarBtn,
            (!puedeFinalizar || bloqueada) && { opacity: 0.45 },
          ]}
          onPress={handleFinalizar}
          activeOpacity={0.86}
          disabled={!puedeFinalizar || bloqueada || finalizando}
        >
          {finalizando ? (
            <ActivityIndicator color={theme.primaryText} />
          ) : (
            <MaterialCommunityIcons
              name="check-circle"
              size={22}
              color={theme.primaryText}
            />
          )}
          <Text style={styles.finalizarBtnText}>
            {finalizando ? 'Finalizando...' : 'Finalizar compra'}
          </Text>
        </TouchableOpacity>

        {bloqueada && (
          <Text style={styles.sesionCerradaText}>
            Esta sesión ya fue finalizada. No se pueden agregar más tickets.
          </Text>
        )}
      </ScrollView>

      {/* MODAL AGREGAR TICKET */}
      <AddTicketModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onManual={handleManual}
        onBarcode={handleBarcode}
        onQuickPacks={handleQuickPacks}
        onScanTicket={handleScanTicket}
        styles={styles}
        theme={theme}
      />

      {/* MODAL ESCÁNER CÓDIGO BARRAS */}
      {scannerVisible && (
        <BarcodeScannerModal
          onClose={() => setScannerVisible(false)}
          onScan={handleScanProduct}
          styles={styles}
          theme={theme}
        />
      )}

      {/* OVERLAY OCR */}
      {ocrLoading && (
        <View style={styles.ocrOverlay}>
          <View style={styles.ocrCard}>
            <ActivityIndicator color={theme.accent} size="large" />
            <Text style={styles.ocrTitle}>{ocrStep || 'Procesando…'}</Text>
            <Text style={styles.ocrSubtitle}>
              Tarda 4–8 segundos con buena luz.
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

// ======================================================
// MODAL: AGREGAR TICKET
// ======================================================

function AddTicketModal({
  visible,
  onClose,
  onManual,
  onBarcode,
  onQuickPacks,
  onScanTicket,
  styles,
  theme,
}: {
  visible: boolean;
  onClose: () => void;
  onManual: () => void;
  onBarcode: () => void;
  onQuickPacks: () => void;
  onScanTicket: () => void;
  styles: ReturnType<typeof createStyles>;
  theme: ThemeColors;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.modalOverlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Agregar ticket</Text>

          <TouchableOpacity
            style={styles.modalOption}
            onPress={onManual}
            activeOpacity={0.7}
          >
            <View style={styles.modalOptionIcon}>
              <MaterialCommunityIcons
                name="pencil"
                size={22}
                color={theme.accent}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.modalOptionTitle}>Manual</Text>
              <Text style={styles.modalOptionSubtitle}>
                Buscar y agregar ingredientes
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalOption}
            onPress={onBarcode}
            activeOpacity={0.7}
          >
            <View style={styles.modalOptionIcon}>
              <MaterialCommunityIcons
                name="barcode-scan"
                size={22}
                color={theme.accent}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.modalOptionTitle}>Código de barras</Text>
              <Text style={styles.modalOptionSubtitle}>
                Escanea productos uno por uno
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalOption}
            onPress={onQuickPacks}
            activeOpacity={0.7}
          >
            <View style={styles.modalOptionIcon}>
              <MaterialCommunityIcons
                name="package-variant"
                size={22}
                color={theme.accent}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.modalOptionTitle}>Packs rápidos</Text>
              <Text style={styles.modalOptionSubtitle}>
                8 ingredientes básicos en 1 tap
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalOption}
            onPress={onScanTicket}
            activeOpacity={0.7}
          >
            <View style={styles.modalOptionIcon}>
              <MaterialCommunityIcons
                name="receipt"
                size={22}
                color={theme.accent}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.modalOptionTitle}>Escanear ticket</Text>
              <Text style={styles.modalOptionSubtitle}>
                Foto del ticket → extrae productos y precios
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

// ======================================================
// MODAL: ESCÁNER CÓDIGO BARRAS
// ======================================================

function BarcodeScannerModal({
  onClose,
  onScan,
  styles,
  theme,
}: {
  onClose: () => void;
  onScan: (data: string) => boolean;
  styles: ReturnType<typeof createStyles>;
  theme: ThemeColors;
}) {
  const insets = useSafeAreaInsets();
  const [permission, requestPermission] = useCameraPermissions();
  const [count, setCount] = useState(0);
  const lastRef = useRef<{ data: string; time: number } | null>(null);

  useEffect(() => {
    if (!permission?.granted) void requestPermission();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleScanned = ({ data }: { data: string }) => {
    const now = Date.now();
    const last = lastRef.current;
    if (last && last.data === data && now - last.time < 1500) return;
    lastRef.current = { data, time: now };
    const ok = onScan(data);
    if (ok) {
      setCount(c => c + 1);
      void Haptics.selectionAsync();
    }
  };

  if (!permission) {
    return (
      <Modal visible transparent animationType="slide" onRequestClose={onClose}>
        <View style={styles.scannerPermission}>
          <ActivityIndicator color={theme.accent} size="large" />
          <Text style={styles.scannerPermissionText}>
            Cargando permisos de cámara...
          </Text>
        </View>
      </Modal>
    );
  }

  if (!permission.granted) {
    return (
      <Modal visible transparent animationType="slide" onRequestClose={onClose}>
        <View style={styles.scannerPermission}>
          <MaterialCommunityIcons
            name="camera-off"
            size={48}
            color={theme.textMuted}
          />
          <Text style={styles.scannerPermissionText}>
            Necesitamos permiso de cámara para escanear.
          </Text>
          <TouchableOpacity
            style={styles.scannerPermissionBtn}
            onPress={() => void requestPermission()}
          >
            <Text style={styles.scannerPermissionBtnText}>
              Permitir cámara
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onClose} style={{ marginTop: 12 }}>
            <Text style={{ color: theme.textMuted, fontWeight: '700' }}>
              Cancelar
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  }

  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <View style={styles.scannerRoot}>
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: [
              'ean13',
              'ean8',
              'upc_a',
              'upc_e',
              'code128',
              'code39',
              'qr',
            ],
          }}
          onBarcodeScanned={handleScanned}
        />
        <View
          style={[
            styles.scannerOverlay,
            { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 12 },
          ]}
        >
          <View style={styles.scannerTop}>
            <TouchableOpacity style={styles.scannerClose} onPress={onClose}>
              <MaterialCommunityIcons name="close" size={22} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.scannerTitle}>Escanear código de barras</Text>
            <View style={{ width: 44 }} />
          </View>
          <View style={styles.scannerBottom}>
            <Text style={styles.scannerCount}>
              {count}{' '}
              {count === 1 ? 'producto escaneado' : 'productos escaneados'}
            </Text>
            <Text style={styles.scannerHint}>
              {count === 0
                ? 'Apunta la cámara al código de barras.'
                : 'Los productos ya se agregaron al ticket.'}
            </Text>
            <TouchableOpacity
              style={styles.scannerConfirmBtn}
              onPress={onClose}
            >
              <Text style={styles.scannerConfirmText}>Listo ({count})</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// ======================================================
// ESTILOS
// ======================================================

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: theme.background },
    container: { flex: 1 },
    content: { paddingHorizontal: 16 },
    center: {
      flex: 1,
      backgroundColor: theme.background,
      justifyContent: 'center',
      alignItems: 'center',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingBottom: 16,
    },
    backBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    eyebrow: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 2,
      marginBottom: 4,
    },
    title: { color: theme.text, fontSize: 22, fontWeight: '900' },
    emptyTickets: {
      alignItems: 'center',
      paddingVertical: 32,
      paddingHorizontal: 16,
    },
    emptyTicketsTitle: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '900',
      marginTop: 12,
    },
    emptyTicketsText: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '700',
      marginTop: 6,
      textAlign: 'center',
    },
    addTicketBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 52,
      marginTop: 4,
      borderRadius: 16,
      borderWidth: 1.5,
      borderColor: theme.accent,
      backgroundColor: theme.card,
    },
    addTicketBtnText: { color: theme.accent, fontSize: 14, fontWeight: '900' },
    finalizarBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      minHeight: 58,
      marginTop: 14,
      borderRadius: 18,
      backgroundColor: theme.accent,
    },
    finalizarBtnText: {
      color: theme.primaryText,
      fontSize: 16,
      fontWeight: '900',
    },
    sesionCerradaText: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      textAlign: 'center',
      marginTop: 12,
    },

    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.65)',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    modalCard: {
      width: '100%',
      maxWidth: 420,
      backgroundColor: theme.card,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 20,
    },
    modalTitle: {
      color: theme.text,
      fontSize: 20,
      fontWeight: '900',
      marginBottom: 14,
    },
    modalOption: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      paddingVertical: 12,
    },
    modalOptionIcon: { width: 28, alignItems: 'center' },
    modalOptionTitle: { color: theme.text, fontSize: 16, fontWeight: '800' },
    modalOptionSubtitle: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 2,
    },

    ocrOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: 'rgba(0,0,0,0.75)',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 999,
    },
    ocrCard: {
      width: 260,
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 24,
      alignItems: 'center',
      gap: 12,
    },
    ocrTitle: { color: theme.text, fontSize: 16, fontWeight: '900' },
    ocrSubtitle: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      textAlign: 'center',
    },

    scannerRoot: { flex: 1, backgroundColor: '#000' },
    scannerOverlay: {
      flex: 1,
      justifyContent: 'space-between',
      paddingHorizontal: 16,
    },
    scannerTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    scannerClose: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: 'rgba(0,0,0,0.6)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    scannerTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
    scannerBottom: {
      backgroundColor: 'rgba(0,0,0,0.75)',
      borderRadius: 20,
      padding: 16,
    },
    scannerCount: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '800',
      marginBottom: 8,
    },
    scannerHint: {
      color: '#9CA3AF',
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'center',
      paddingVertical: 14,
    },
    scannerConfirmBtn: {
      marginTop: 12,
      backgroundColor: theme.accent,
      borderRadius: 14,
      minHeight: 48,
      alignItems: 'center',
      justifyContent: 'center',
    },
    scannerConfirmText: {
      color: theme.primaryText,
      fontSize: 15,
      fontWeight: '900',
    },
    scannerPermission: {
      flex: 1,
      backgroundColor: '#000',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    },
    scannerPermissionText: {
      color: '#fff',
      fontSize: 15,
      textAlign: 'center',
      marginTop: 16,
      marginBottom: 16,
      fontWeight: '700',
    },
    scannerPermissionBtn: {
      backgroundColor: theme.accent,
      borderRadius: 14,
      paddingVertical: 12,
      paddingHorizontal: 24,
    },
    scannerPermissionBtnText: {
      color: theme.primaryText,
      fontSize: 15,
      fontWeight: '900',
    },
  });