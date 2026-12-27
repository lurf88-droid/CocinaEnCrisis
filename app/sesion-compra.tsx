// app/sesion-compra.tsx

import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useSesionCompra } from '@/context/SesionCompraContext';
import { usePreciosAprendidos } from '@/context/PreciosAprendidosContext';
import { TicketEnSesionCard } from '@/components/sesion/TicketEnSesionCard';

export default function SesionCompraScreen() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const {
    sesion,
    cargando,
    totalActual,
    puedeFinalizar,
    iniciarSesion,
    eliminarTicket,
    finalizar,
  } = useSesionCompra();

  // 💰 Precios reales aprendidos
  const { aprenderDeCompra } = usePreciosAprendidos();

  const [pickerVisible, setPickerVisible] = useState(false);

  // Auto-inicializar sesión si no hay una activa
  useEffect(() => {
    if (!cargando && !sesion) {
      iniciarSesion();
    }
  }, [cargando, sesion, iniciarSesion]);

  const handleAgregarManual = () => {
    setPickerVisible(false);
    router.push('/revisar-ticket');
  };

  const handleEliminarTicket = (ticketId: string) => {
    Alert.alert(
      'Eliminar ticket',
      '¿Quitar este ticket de la sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => eliminarTicket(ticketId),
        },
      ],
    );
  };

  const handleFinalizar = () => {
    if (!sesion || sesion.tickets.length === 0) return;

    const n = sesion.tickets.length;
    Alert.alert(
      'Finalizar compra',
      `${n} ${n === 1 ? 'ticket' : 'tickets'} · Total: $${totalActual.toFixed(0)}\n\nLos ingredientes se agregarán a tu despensa.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Finalizar',
          onPress: async () => {
            try {
              // 💰 Aprender precios reales de todos los tickets de la sesión
              // ANTES de finalizar, para que no se pierda el detalle.
              const itemsAprendidos: Array<{
                ingredienteId: string;
                cantidad: number;
                unidad: string;
                precioTotal: number;
              }> = [];

              for (const ticket of sesion.tickets) {
                for (const item of ticket.items) {
                  // Solo ingredientes catalogados, confirmados y con precio > 0
                  if (item.noCatalogado) continue;
                  if (!item.confirmado) continue;
                  if (!item.ingredienteId) continue;
                  if (!Number.isFinite(item.cantidad) || item.cantidad <= 0) continue;
                  if (!Number.isFinite(item.precioTotal) || (item.precioTotal ?? 0) <= 0) continue;

                  itemsAprendidos.push({
                    ingredienteId: item.ingredienteId,
                    cantidad: item.cantidad,
                    unidad: item.unidad,
                    precioTotal: item.precioTotal as number,
                  });
                }
              }

              if (itemsAprendidos.length > 0) {
                aprenderDeCompra({
                  ingredientes: itemsAprendidos,
                  total: totalActual,
                  fuente: 'sesion',
                });
              }

              const resumen = await finalizar();
              void Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Success,
              );
              router.replace({
                pathname: '/momento-chef-luna',
                params: {
                  totalGastado: String(resumen.totalGastado),
                  ingredientes: String(resumen.ingredientesAgregados.length),
                  tickets: String(resumen.ticketsCount),
                  duplicados: String(resumen.duplicadosConsolidados),
                  preciosActualizados: String(resumen.preciosActualizados),
                },
              });
            } catch (e) {
              if (__DEV__) console.error('Error al finalizar:', e);
              Alert.alert('Error', 'No se pudo finalizar la compra.');
            }
          },
        },
      ],
    );
  };

  if (cargando || !sesion) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={theme.accent} size="large" />
      </View>
    );
  }

  const n = sesion.tickets.length;

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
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
              {n} {n === 1 ? 'ticket' : 'tickets'} · ${totalActual.toFixed(0)}
            </Text>
          </View>
        </View>

        {/* LISTA DE TICKETS o ESTADO VACÍO */}
        {n === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIconWrap}>
              <MaterialCommunityIcons
                name="receipt"
                size={54}
                color={theme.accent}
              />
            </View>
            <Text style={styles.emptyTitle}>Sin tickets todavía</Text>
            <Text style={styles.emptyText}>
              Agrega el primero para empezar tu sesión de compra.
            </Text>
          </View>
        ) : (
          sesion.tickets.map((ticket) => (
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

        {/* BOTONES */}
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => setPickerVisible(true)}
          activeOpacity={0.86}
        >
          <MaterialCommunityIcons
            name="plus"
            size={20}
            color={theme.accent}
          />
          <Text style={styles.addBtnText}>Agregar otro ticket</Text>
        </TouchableOpacity>

        {n > 0 && (
          <TouchableOpacity
            style={[
              styles.finalizeBtn,
              !puedeFinalizar && { opacity: 0.5 },
            ]}
            disabled={!puedeFinalizar}
            onPress={handleFinalizar}
            activeOpacity={0.86}
          >
            <MaterialCommunityIcons
              name="check-circle"
              size={22}
              color={theme.primaryText}
            />
            <Text style={styles.finalizeBtnText}>Finalizar compra</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* MODAL: elegir método */}
      <Modal
        visible={pickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setPickerVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Agregar ticket</Text>

            <TouchableOpacity
              style={styles.optionRow}
              onPress={handleAgregarManual}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name="pencil-outline"
                size={24}
                color={theme.accent}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.optionTitle}>Manual</Text>
                <Text style={styles.optionDesc}>
                  Buscar y agregar ingredientes
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionRow}
              onPress={() => {
                setPickerVisible(false);
                router.push('/scanner?mode=session');
              }}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name="barcode-scan"
                size={24}
                color={theme.accent}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.optionTitle}>Código de barras</Text>
                <Text style={styles.optionDesc}>
                  Escanea productos uno por uno
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionRow}
              onPress={() => {
                setPickerVisible(false);
                router.push('/packs-sesion');
              }}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name="package-variant"
                size={24}
                color={theme.accent}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.optionTitle}>Packs rápidos</Text>
                <Text style={styles.optionDesc}>
                  8 ingredientes básicos en 1 tap
                </Text>
              </View>
            </TouchableOpacity>

            <View style={[styles.optionRow, { opacity: 0.4 }]}>
              <MaterialCommunityIcons
                name="receipt"
                size={24}
                color={theme.textMuted}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.optionTitle}>Escanear ticket</Text>
                <Text style={styles.optionDesc}>Próximamente</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: theme.background },
    container: { flex: 1 },
    content: { paddingHorizontal: 16, paddingBottom: 40 },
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
      paddingTop: 20,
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
    title: {
      color: theme.text,
      fontSize: 22,
      fontWeight: '900',
    },
    empty: {
      alignItems: 'center',
      paddingVertical: 48,
      paddingHorizontal: 24,
    },
    emptyIconWrap: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: theme.iconBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 20,
    },
    emptyTitle: {
      color: theme.text,
      fontSize: 20,
      fontWeight: '900',
      marginBottom: 8,
    },
    emptyText: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 19,
    },
    addBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 54,
      marginTop: 4,
      borderRadius: 16,
      borderWidth: 1.5,
      borderColor: theme.accent,
      backgroundColor: 'transparent',
    },
    addBtnText: {
      color: theme.accent,
      fontSize: 15,
      fontWeight: '900',
    },
    finalizeBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      minHeight: 58,
      marginTop: 12,
      borderRadius: 18,
      backgroundColor: theme.accent,
    },
    finalizeBtnText: {
      color: theme.primaryText,
      fontSize: 16,
      fontWeight: '900',
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.7)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    },
    modalCard: {
      width: '100%',
      backgroundColor: theme.card,
      borderRadius: 22,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    modalTitle: {
      color: theme.text,
      fontSize: 20,
      fontWeight: '900',
      marginBottom: 16,
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      paddingVertical: 14,
      paddingHorizontal: 4,
      borderRadius: 14,
    },
    optionTitle: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '800',
    },
    optionDesc: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 2,
    },
  });