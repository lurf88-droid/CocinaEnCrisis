import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
  Linking,
  TextInput,
  Modal,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSesionCompra } from '@/context/SesionCompraContext';
import { useIngredientes } from '@/context/IngredientesContext';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { CATALOGO_INGREDIENTES } from '@/data/catalogo-ingredientes';
import { resolverIngredienteId } from '@/utils/resolverIngrediente';
import Constants from 'expo-constants';
// ✅ Después
const CONTACT_EMAIL = 'lurf88@gmail.com';
const APP_VERSION = Constants.expoConfig?.version ?? '1.0.12';
const USER_AGENT = `ChefLuna/${APP_VERSION} (com.lunacode.cocinaencrisis) - ${CONTACT_EMAIL}`;
const CACHE_KEY = '@chef_luna_scanner_cache';
const CACHE_TTL = 1000 * 60 * 60 * 24 * 7;

type ProductoCache = { id: string; nombre: string; ts: number };
type Producto = { id: string; nombre: string; noCatalogado?: boolean };

export default function ScannerScreen() {
  const { agregarIngrediente } = useIngredientes();
  const { agregarProductoBarcode } = useSesionCompra();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [permission, requestPermission] = useCameraPermissions();

  // Modo dual: normal (agrega a despensa) o sesión (agrega a la sesión activa)
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const isSessionMode = mode === 'session';

  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [torch, setTorch] = useState(false);
  const [producto, setProducto] = useState<Producto | null>(null);
  const [manualVisible, setManualVisible] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const [cache, setCache] = useState<Record<string, ProductoCache>>({});

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(CACHE_KEY);
        if (raw) setCache(JSON.parse(raw));
      } catch {}
    })();
  }, []);

  const guardarCache = async (code: string, prod: { id: string; nombre: string }) => {
    const nuevo = { ...cache, [code]: { ...prod, ts: Date.now() } };
    setCache(nuevo);
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(nuevo));
  };

  const buscarProducto = useCallback(async (codigo: string) => {
    if (!codigo) return;
    setLoading(true);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const cached = cache[codigo];
    if (cached && Date.now() - cached.ts < CACHE_TTL) {
      const esCatalogo = CATALOGO_INGREDIENTES.some(i => i.id === cached.id);
      setProducto({ id: cached.id, nombre: cached.nombre, noCatalogado: !esCatalogo });
      setLoading(false);
      return;
    }

    const netState = await NetInfo.fetch();
    if (!netState.isConnected) {
      Alert.alert('Sin conexión', 'Necesitas internet para identificar el producto.', [
        { text: 'Reintentar', onPress: () => { setScanned(false); setLoading(false); } },
      ]);
      return;
    }

    try {
      const response = await fetch(
        `https://world.openfoodfacts.org/api/v2/product/${codigo}.json`,
        { headers: { 'User-Agent': USER_AGENT } }
      );

      if (response.status === 429) {
        Alert.alert(
          'Espera un momento',
          'Has escaneado muy rápido. Intenta de nuevo en unos segundos.',
          [{ text: 'Reintentar', onPress: () => { setScanned(false); setLoading(false); } }]
        );
        return;
      }

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const json = await response.json();

      if (json.status === 1 && json.product) {
        const nombreProducto = json.product.product_name_es || json.product.product_name || '';

        if (!nombreProducto) {
          Alert.alert(
            'Producto sin nombre',
            'Encontré el producto pero no tiene nombre registrado.',
            [{ text: 'Reintentar', onPress: () => { setScanned(false); setLoading(false); } }]
          );
          return;
        }

        const idCatalogo = resolverIngredienteId(nombreProducto);

        if (idCatalogo) {
          const info = CATALOGO_INGREDIENTES.find(item => item.id === idCatalogo);
          const final = { id: idCatalogo, nombre: info?.nombre ?? idCatalogo };
          setProducto(final);
          await guardarCache(codigo, final);
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
          setProducto({ id: nombreProducto.toLowerCase().replace(/\s+/g, '_'), nombre: nombreProducto, noCatalogado: true });
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        }
      } else {
        Alert.alert(
          'Producto no encontrado',
          'Este código no está registrado en la base de datos mundial. ¿Quieres agregarlo manualmente?',
          [
            { text: 'Cancelar', onPress: () => { setScanned(false); setLoading(false); }, style: 'cancel' },
            { text: 'Agregar manual', onPress: () => { setScanned(false); setLoading(false); setManualVisible(true); } },
          ]
        );
      }
    } catch (error) {
      Alert.alert(
        'Error de conexión',
        'No pude consultar la base de datos. Revisa tu internet.',
        [{ text: 'Reintentar', onPress: () => { setScanned(false); setLoading(false); } }]
      );
    }
  }, [cache]);

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned || loading) return;
    setScanned(true);
    buscarProducto(data);
  };

  const handleManualSubmit = () => {
    const code = manualCode.trim();
    if (!code) return;
    setManualVisible(false);
    setManualCode('');
    setScanned(true);
    buscarProducto(code);
  };

  const agregarYVolver = () => {
    if (!producto) return;

    if (isSessionMode) {
      const ok = agregarProductoBarcode(producto);
      if (!ok) {
        Alert.alert(
          'No hay sesión activa',
          'Vuelve a "Nueva compra" para iniciar una sesión antes de escanear.',
          [{ text: 'OK', onPress: () => router.back() }],
        );
        return;
      }

      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        'Agregado ✓',
        `${producto.nombre} se sumó a tu compra.`,
        [
          { text: 'Escanear otro', onPress: () => resetear() },
          { text: 'Listo', onPress: () => router.back(), style: 'cancel' },
        ]
      );
      return;
    }

    // Modo normal (despensa directa) — sin cambios
    agregarIngrediente(producto.id);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      '¡Agregado!',
      `${producto.nombre} ya está en tu despensa.`,
      [
        { text: 'Escanear otro', onPress: () => resetear() },
        { text: 'Ir al inicio', onPress: () => router.push('/(tabs)') },
      ]
    );
  };

  const resetear = () => {
    setProducto(null);
    setScanned(false);
    setLoading(false);
  };

  if (!permission || !permission.granted) {
    const denegado = permission && !permission.granted && !permission.canAskAgain;

    return (
      <View style={styles.center}>
        <View style={styles.permissionIconWrap}>
          <MaterialCommunityIcons name="camera-off" size={54} color={theme.accent} />
        </View>
        <Text style={styles.title}>Escáner Chef Luna</Text>
        <Text style={styles.permissionText}>
          {denegado
            ? 'Bloqueaste el acceso a la cámara. Puedes activarlo desde los ajustes del teléfono.'
            : 'Necesito acceso a tu cámara para escanear productos.'}
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={denegado ? () => Linking.openSettings() : requestPermission}
        >
          <Text style={styles.primaryButtonText}>
            {denegado ? 'Abrir ajustes del teléfono' : 'Permitir cámara'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setManualVisible(true)}
        >
          <Text style={styles.secondaryButtonText}>Ingresar código manualmente</Text>
        </TouchableOpacity>

        <ManualModal
          visible={manualVisible}
          code={manualCode}
          setCode={setManualCode}
          onClose={() => setManualVisible(false)}
          onSubmit={handleManualSubmit}
        />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <View style={styles.header}>
          <View>
        <Text style={styles.eyebrow}>
  {isSessionMode ? 'MODO COMPRA' : 'CHEF LUNA'}
</Text>
<Text style={styles.headerTitle}>
  {isSessionMode ? 'Escanear productos' : 'Escáner de productos'}
</Text>
          </View>
          <View style={styles.aiBadge}>
            <MaterialCommunityIcons name="barcode-scan" size={22} color={theme.accent} />
          </View>
        </View>

        <View style={styles.cameraCard}>
          <CameraView
            style={styles.camera}
            facing="back"
            enableTorch={torch}
            onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            barcodeScannerSettings={{
              barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128'],
            }}
          />

          {loading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color={theme.accent} />
              <Text style={styles.loadingText}>Buscando producto...</Text>
            </View>
          )}

          <View style={styles.cameraGuide}>
            <View style={[styles.corner, styles.cornerTopLeft]} />
            <View style={[styles.corner, styles.cornerTopRight]} />
            <View style={[styles.corner, styles.cornerBottomLeft]} />
            <View style={[styles.corner, styles.cornerBottomRight]} />
            <View style={styles.guideTextBox}>
              <Text style={styles.guideText}>Apunta al código de barras</Text>
              <Text style={styles.guideSubtext}>Busca el recuadro de líneas negras</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => {
              void Haptics.selectionAsync();
              setTorch(t => !t);
            }}
            style={[styles.torchButton, torch && styles.torchButtonActive]}
          >
            <MaterialCommunityIcons
              name={torch ? 'flashlight' : 'flashlight-off'}
              size={22}
              color={torch ? theme.primaryText : theme.accent}
            />
          </TouchableOpacity>
        </View>

        {!producto && (
          <TouchableOpacity
            style={styles.manualButton}
            onPress={() => setManualVisible(true)}
          >
            <MaterialCommunityIcons name="keyboard-outline" size={18} color={theme.accent} />
            <Text style={styles.manualButtonText}>Ingresar código manualmente</Text>
          </TouchableOpacity>
        )}

        {producto && (
          <View style={styles.resultBox}>
            <View style={styles.resultHeaderRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.resultEyebrow}>
                  {producto.noCatalogado ? 'PRODUCTO NO CATALOGADO' : 'PRODUCTO DETECTADO'}
                </Text>
                <Text style={styles.resultTitle} numberOfLines={2}>
                  {producto.nombre}
                </Text>
                {producto.noCatalogado && (
                  <Text style={styles.resultWarning}>
                    No está en tu catálogo, pero puedes agregarlo como ingrediente personalizado.
                  </Text>
                )}
              </View>
              <View
                style={[
                  styles.countBadge,
                  producto.noCatalogado && { backgroundColor: theme.accent },
                ]}
              >
                <MaterialCommunityIcons
                  name={producto.noCatalogado ? 'alert' : 'check'}
                  size={20}
                  color={theme.primaryText}
                />
              </View>
            </View>

           <TouchableOpacity style={styles.primaryButton} onPress={agregarYVolver}>
  <MaterialCommunityIcons
    name={isSessionMode ? 'cart-plus' : 'basket-plus'}
    size={20}
    color={theme.primaryText}
  />
  <Text style={styles.primaryButtonText}>
    {isSessionMode ? 'Agregar a la sesión' : 'Agregar a mi despensa'}
  </Text>
</TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} onPress={resetear}>
              <Text style={styles.secondaryButtonText}>Escanear otro producto</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.attribution}>
          <Text style={styles.attributionText}>
            Datos de productos por{' '}
            <Text
              style={styles.attributionLink}
              onPress={() => Linking.openURL('https://openfoodfacts.org')}
            >
              Open Food Facts
            </Text>
            {' '}(licencia ODbL).
          </Text>
        </View>
      </ScrollView>

      <ManualModal
        visible={manualVisible}
        code={manualCode}
        setCode={setManualCode}
        onClose={() => setManualVisible(false)}
        onSubmit={handleManualSubmit}
      />
    </View>
  );
}

function ManualModal({
  visible,
  code,
  setCode,
  onClose,
  onSubmit,
}: {
  visible: boolean;
  code: string;
  setCode: (v: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <MaterialCommunityIcons name="barcode" size={26} color={theme.accent} />
            <Text style={styles.modalTitle}>Código de barras</Text>
          </View>
          <Text style={styles.modalSubtitle}>
            Escribe los números que ves debajo del código de barras.
          </Text>
          <TextInput
            style={styles.modalInput}
            value={code}
            onChangeText={setCode}
            placeholder="Ej. 7501031311309"
            placeholderTextColor={theme.textMuted}
            keyboardType="number-pad"
            autoFocus
            maxLength={14}
          />
          <View style={styles.modalRow}>
            <TouchableOpacity style={styles.modalCancel} onPress={onClose}>
              <Text style={styles.modalCancelText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalConfirm} onPress={onSubmit}>
              <Text style={styles.modalConfirmText}>Buscar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: theme.background },
    container: { flex: 1, backgroundColor: theme.background },
    contentContainer: { paddingBottom: 34 },
    header: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 14,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    eyebrow: { color: theme.accent, fontSize: 11, fontWeight: '800', letterSpacing: 2, marginBottom: 4 },
    headerTitle: { color: theme.text, fontSize: 24, fontWeight: '800' },
    aiBadge: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: theme.card,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    cameraCard: {
      marginHorizontal: 16,
      borderRadius: 24,
      overflow: 'hidden',
      backgroundColor: '#0A0908',
      position: 'relative',
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    camera: { width: '100%', height: 430 },
    cameraGuide: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
    corner: { position: 'absolute', width: 42, height: 42, borderColor: theme.accent },
    cornerTopLeft: { top: 34, left: 30, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 12 },
    cornerTopRight: { top: 34, right: 30, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 12 },
    cornerBottomLeft: { bottom: 34, left: 30, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 12 },
    cornerBottomRight: { bottom: 34, right: 30, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 12 },
    guideTextBox: {
      position: 'absolute',
      bottom: 28,
      backgroundColor: 'rgba(29,20,16,0.84)',
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 14,
      alignItems: 'center',
    },
    guideText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
    guideSubtext: { color: 'rgba(255,255,255,0.72)', fontSize: 11, marginTop: 2 },
    torchButton: {
      position: 'absolute',
      top: 14,
      right: 14,
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor: 'rgba(29,20,16,0.85)',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    torchButtonActive: { backgroundColor: theme.accent, borderColor: theme.accent },
    manualButton: {
      marginHorizontal: 16,
      marginTop: 14,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 14,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    manualButtonText: { color: theme.accent, fontWeight: '800', fontSize: 13 },
    resultBox: {
      backgroundColor: theme.card,
      marginHorizontal: 16,
      marginTop: 16,
      padding: 18,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    resultHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, gap: 10 },
    resultEyebrow: { color: theme.accent, fontWeight: '800', letterSpacing: 1.5, fontSize: 10, marginBottom: 4 },
    resultTitle: { color: theme.text, fontSize: 20, fontWeight: '800' },
    resultWarning: { color: theme.accent, fontSize: 11, marginTop: 6, lineHeight: 16 },
    countBadge: { width: 38, height: 38, borderRadius: 19, backgroundColor: theme.success, alignItems: 'center', justifyContent: 'center' },
    primaryButton: {
      minHeight: 58,
      backgroundColor: theme.accent,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 18,
      flexDirection: 'row',
      gap: 10,
    },
    primaryButtonText: { color: theme.primaryText, fontWeight: '900', fontSize: 16 },
    secondaryButton: {
      minHeight: 52,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 10,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    secondaryButtonText: { color: theme.text, fontWeight: '700' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.background, padding: 30 },
    permissionIconWrap: {
      width: 100, height: 100, borderRadius: 50,
      backgroundColor: theme.iconBg, borderWidth: 1, borderColor: theme.cardBorder,
      alignItems: 'center', justifyContent: 'center', marginBottom: 20,
    },
    title: { color: theme.text, fontSize: 28, fontWeight: '900', marginBottom: 12, textAlign: 'center' },
    permissionText: { color: theme.textMuted, textAlign: 'center', lineHeight: 21, marginBottom: 24 },
    loadingOverlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: 'rgba(15,10,8,0.8)',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
    },
    loadingText: { color: '#FFFFFF', marginTop: 12, fontSize: 16, fontWeight: '700' },
    attribution: { paddingHorizontal: 20, paddingTop: 24, alignItems: 'center' },
    attributionText: { color: theme.textMuted, fontSize: 11, textAlign: 'center', lineHeight: 16 },
    attributionLink: { color: theme.accent, textDecorationLine: 'underline' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center', padding: 24 },
    modalCard: { width: '100%', backgroundColor: theme.card, borderRadius: 24, padding: 22, borderWidth: 1, borderColor: theme.cardBorder },
    modalHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
    modalTitle: { color: theme.text, fontSize: 20, fontWeight: '900' },
    modalSubtitle: { color: theme.textMuted, fontSize: 13, lineHeight: 19, marginBottom: 16 },
    modalInput: {
      backgroundColor: theme.inputBg,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      color: theme.text,
      fontSize: 18,
      fontWeight: '700',
      paddingHorizontal: 16,
      paddingVertical: 14,
      letterSpacing: 2,
    },
    modalRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
    modalCancel: { flex: 1, paddingVertical: 14, borderRadius: 14, borderWidth: 1, borderColor: theme.cardBorder, alignItems: 'center' },
    modalCancelText: { color: theme.text, fontWeight: '700' },
    modalConfirm: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: theme.accent, alignItems: 'center' },
    modalConfirmText: { color: theme.primaryText, fontWeight: '900' },
  });