// app/historial-compras.tsx

import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { cargarHistorialCompras, consolidarItems } from '@/lib/sesion';
import type { SesionCompra } from '@/types/sesion';

export default function HistorialComprasScreen() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [sesiones, setSesiones] = useState<SesionCompra[] | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    let activo = true;
    (async () => {
      try {
        const h = await cargarHistorialCompras();
        if (activo) setSesiones(h);
      } catch {
        if (activo) setSesiones([]);
      }
    })();
    return () => {
      activo = false;
    };
  }, []);

  const stats = useMemo(() => {
    if (!sesiones) return { mes: 0, semana: 0, totalCompras: 0 };
    const ahora = new Date();
    const inicioMes = new Date(ahora.getFullYear(), ahora.getMonth(), 1);
    const inicioSemana = new Date(ahora);
    inicioSemana.setDate(ahora.getDate() - 7);

    let mes = 0;
    let semana = 0;
    for (const s of sesiones) {
      if (!s.finalizadaEn) continue;
      const f = new Date(s.finalizadaEn);
      const consolidados = consolidarItems(s.tickets);
      const total = consolidados.reduce((acc, c) => acc + (c.precioTotal ?? 0), 0);
      if (f >= inicioMes) mes += total;
      if (f >= inicioSemana) semana += total;
    }
    return { mes, semana, totalCompras: sesiones.length };
  }, [sesiones]);

  if (sesiones === null) {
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
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons name="arrow-left" size={22} color={theme.text} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>HISTORIAL</Text>
            <Text style={styles.title}>Mis compras</Text>
          </View>
        </View>

        {sesiones.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIconWrap}>
              <MaterialCommunityIcons
                name="receipt-text-outline"
                size={54}
                color={theme.accent}
              />
            </View>
            <Text style={styles.emptyTitle}>Sin compras registradas</Text>
            <Text style={styles.emptyText}>
              Cuando finalices tu primera compra, aparecerá aquí.
            </Text>
            <TouchableOpacity
              style={styles.emptyBtn}
              onPress={() => router.replace('/sesion-compra')}
              activeOpacity={0.86}
            >
              <Text style={styles.emptyBtnText}>Nueva compra</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>ÚLTIMA SEMANA</Text>
                <Text style={styles.statValue}>${stats.semana.toFixed(0)}</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>ESTE MES</Text>
                <Text style={styles.statValue}>${stats.mes.toFixed(0)}</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>COMPRAS</Text>
                <Text style={styles.statValue}>{stats.totalCompras}</Text>
              </View>
            </View>

            {sesiones.map((s) => {
              const consolidados = consolidarItems(s.tickets);
              const total = consolidados.reduce(
                (acc, c) => acc + (c.precioTotal ?? 0),
                0,
              );
              const expandido = expandedId === s.id;
              const fecha = s.finalizadaEn
                ? new Date(s.finalizadaEn)
                : new Date(s.iniciadaEn);
              const tiendas = Array.from(
                new Set(
                  s.tickets.map((t) => t.tienda).filter((x): x is string => !!x),
                ),
              );

              return (
                <View key={s.id} style={styles.card}>
                  <TouchableOpacity
                    style={styles.cardHeader}
                    onPress={() => setExpandedId(expandido ? null : s.id)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.cardLeft}>
                      <Text style={styles.cardFecha}>{formatearFecha(fecha)}</Text>
                      <Text style={styles.cardTiendas} numberOfLines={1}>
                        {tiendas.length > 0 ? tiendas.join(' · ') : 'Compra'}
                      </Text>
                      <Text style={styles.cardMeta}>
                        {s.tickets.length}{' '}
                        {s.tickets.length === 1 ? 'ticket' : 'tickets'} ·{' '}
                        {consolidados.length}{' '}
                        {consolidados.length === 1 ? 'ingrediente' : 'ingredientes'}
                      </Text>
                    </View>
                    <View style={styles.cardRight}>
                      <Text style={styles.cardTotal}>${total.toFixed(0)}</Text>
                      <MaterialCommunityIcons
                        name={expandido ? 'chevron-up' : 'chevron-down'}
                        size={20}
                        color={theme.accent}
                      />
                    </View>
                  </TouchableOpacity>

                  {expandido && (
                    <View style={styles.cardExpanded}>
                      {consolidados.map((c) => (
                        <View key={c.ingredienteId} style={styles.itemRow}>
                          <Text style={styles.itemName} numberOfLines={1}>
                            {c.nombre}
                          </Text>
                          <Text style={styles.itemCantidad}>
                            {redondear(c.cantidadTotal)} {c.unidad}
                          </Text>
                          <Text style={styles.itemPrecio}>
                            ${(c.precioTotal ?? 0).toFixed(0)}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              );
            })}
          </>
        )}
      </ScrollView>
    </View>
  );
}

function formatearFecha(fecha: Date): string {
  try {
    return fecha.toLocaleDateString('es-MX', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  } catch {
    return fecha.toISOString().slice(0, 10);
  }
}

function redondear(n: number): number {
  return Math.round(n * 1000) / 1000;
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: theme.background },
    container: { flex: 1 },
    content: { paddingHorizontal: 16, paddingBottom: 60 },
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
    title: { color: theme.text, fontSize: 22, fontWeight: '900' },

    empty: { alignItems: 'center', paddingVertical: 60, paddingHorizontal: 24 },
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
      marginBottom: 24,
    },
    emptyBtn: {
      paddingVertical: 14,
      paddingHorizontal: 24,
      borderRadius: 16,
      backgroundColor: theme.accent,
    },
    emptyBtnText: { color: theme.primaryText, fontSize: 14, fontWeight: '900' },

    statsRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 16,
    },
    statCard: {
      flex: 1,
      backgroundColor: theme.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 12,
      alignItems: 'center',
    },
    statLabel: {
      color: theme.textMuted,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1,
      marginBottom: 4,
    },
    statValue: {
      color: theme.accent,
      fontSize: 18,
      fontWeight: '900',
    },

    card: {
      backgroundColor: theme.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      marginBottom: 10,
      overflow: 'hidden',
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 14,
      gap: 10,
    },
    cardLeft: { flex: 1 },
    cardFecha: { color: theme.text, fontSize: 14, fontWeight: '900' },
    cardTiendas: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 2,
    },
    cardMeta: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 4,
    },
    cardRight: { alignItems: 'flex-end', gap: 4 },
    cardTotal: { color: theme.accent, fontSize: 18, fontWeight: '900' },

    cardExpanded: {
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
      padding: 14,
      backgroundColor: theme.inputBg,
      gap: 8,
    },
    itemRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    itemName: { flex: 1, color: theme.text, fontSize: 13, fontWeight: '700' },
    itemCantidad: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '700',
    },
    itemPrecio: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '800',
      minWidth: 50,
      textAlign: 'right',
    },
  });