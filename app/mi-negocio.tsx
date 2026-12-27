// app/mi-negocio.tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  TextInput,
  Modal,
  Platform,
  FlatList,
  KeyboardAvoidingView,
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Plus,
  Trash2,
  Award,
  Settings,
  Lock,
  Receipt,
  Search,
  X,
  Minus,
  RefreshCw,
  Calculator,
  Percent,
  Trophy,
  Calendar,
} from 'lucide-react-native';

import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';
import { useMiNegocio, type Venta } from '@/context/MiNegocioContext';
import {
  usePreciosAprendidos,
  type PrecioAprendido,
} from '@/context/PreciosAprendidosContext';
import { useIngredientes } from '@/context/IngredientesContext';
import { Spacing } from '@/constants/theme';
import { PRICING } from '@/constants/premium';
import { formatearPrecio, RECETAS } from '@/data/recetas';
import type { Receta } from '@/types/receta';
import { calcularCostoRecetaAprendido } from '@/services/costos-aprendidos.service';
import {
  resumenVentas,
  filtrarMesActual,
  topPlatillos,
  progresoMeta,
  serieUltimos7Dias,
  precioSugerido,
  costoConMerma,
} from '@/utils/mi-negocio';

// ======================================================
// HELPERS
// ======================================================

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function getCostoBaseReceta(
  receta: Receta,
  precios: Record<string, PrecioAprendido>,
): { costo: number; usaReal: boolean } {
  try {
    const a = calcularCostoRecetaAprendido(receta, precios);
    const costo = a.usaPreciosReales
      ? a.costoRealPorPorcion
      : a.costoPorPorcion ?? 0;
    return {
      costo: Number.isFinite(costo) ? costo : 0,
      usaReal: !!a.usaPreciosReales,
    };
  } catch {
    return { costo: 0, usaReal: false };
  }
}

// ======================================================
// NUEVOS HELPERS: PERÍODO, FOOD COST, TOP POR GANANCIA
// ======================================================

type PeriodoFiltro = 'mes' | 'mes-pasado' | '7d' | '30d' | 'todo';

const PERIODOS: { id: PeriodoFiltro; label: string }[] = [
  { id: 'mes', label: 'Este mes' },
  { id: 'mes-pasado', label: 'Mes pasado' },
  { id: '7d', label: '7 días' },
  { id: '30d', label: '30 días' },
  { id: 'todo', label: 'Todo' },
];

function filtrarPorPeriodo(ventas: Venta[], periodo: PeriodoFiltro): Venta[] {
  const ahora = new Date();

  if (periodo === 'todo') return ventas;

  if (periodo === '7d') {
    const hace7 = new Date(ahora.getTime() - 7 * 24 * 60 * 60 * 1000);
    return ventas.filter((v) => new Date(v.fecha) >= hace7);
  }

  if (periodo === '30d') {
    const hace30 = new Date(ahora.getTime() - 30 * 24 * 60 * 60 * 1000);
    return ventas.filter((v) => new Date(v.fecha) >= hace30);
  }

  if (periodo === 'mes') {
    return ventas.filter((v) => {
      const f = new Date(v.fecha);
      return (
        f.getMonth() === ahora.getMonth() &&
        f.getFullYear() === ahora.getFullYear()
      );
    });
  }

  if (periodo === 'mes-pasado') {
    const inicio = new Date(ahora.getFullYear(), ahora.getMonth() - 1, 1);
    const fin = new Date(ahora.getFullYear(), ahora.getMonth(), 0, 23, 59, 59);
    return ventas.filter((v) => {
      const f = new Date(v.fecha);
      return f >= inicio && f <= fin;
    });
  }

  return ventas;
}

type TopPlatillo = {
  recetaId: string;
  titulo: string;
  unidades: number;
  ingresos: number;
  ganancia: number;
  margenPct: number;
};

function topPlatillosPorGanancia(ventas: Venta[], limit: number): TopPlatillo[] {
  const mapa = new Map<
    string,
    { recetaId: string; titulo: string; unidades: number; ingresos: number; ganancia: number }
  >();

  for (const v of ventas) {
    const key = v.recetaId;
    const ingreso = v.precioUnitario * v.cantidad;
    const ganancia = (v.precioUnitario - v.costoUnitario) * v.cantidad;
    const actual = mapa.get(key);
    if (actual) {
      actual.unidades += v.cantidad;
      actual.ingresos += ingreso;
      actual.ganancia += ganancia;
    } else {
      mapa.set(key, {
        recetaId: key,
        titulo: v.recetaTitulo,
        unidades: v.cantidad,
        ingresos: ingreso,
        ganancia,
      });
    }
  }

  return Array.from(mapa.values())
    .sort((a, b) => b.ganancia - a.ganancia)
    .slice(0, limit)
    .map((p) => ({
      ...p,
      margenPct: p.ingresos > 0 ? (p.ganancia / p.ingresos) * 100 : 0,
    }));
}

function calcularFoodCost(ingresos: number, costos: number): number {
  if (ingresos <= 0) return 0;
  return (costos / ingresos) * 100;
}

function statusFoodCost(pct: number): {
  colorKey: 'success' | 'accent' | 'danger';
  label: string;
  emoji: string;
} {
  if (pct <= 30) return { colorKey: 'success', label: 'Excelente', emoji: '🏆' };
  if (pct <= 35) return { colorKey: 'success', label: 'Saludable', emoji: '✅' };
  if (pct <= 40) return { colorKey: 'accent', label: 'Ajustado', emoji: '⚠️' };
  return { colorKey: 'danger', label: 'Alto', emoji: '🚨' };
}

function cambioPct(actual: number, anterior: number): number | null {
  if (anterior <= 0) return null;
  return ((actual - anterior) / anterior) * 100;
}

// ======================================================
// SCREEN
// ======================================================

export default function MiNegocioScreen() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;

  const { ventas, config, setConfig, registrarVenta, eliminarVenta } =
    useMiNegocio();
  const { precios } = usePreciosAprendidos();
  const { favoritos } = useIngredientes();

  const [modalVenta, setModalVenta] = useState(false);
  const [modalAjustes, setModalAjustes] = useState(false);
  const [ventaInitialReceta, setVentaInitialReceta] = useState<Receta | null>(
    null,
  );
  const [periodo, setPeriodo] = useState<PeriodoFiltro>('mes');
  const [topMode, setTopMode] = useState<'unidades' | 'ganancia'>('ganancia');

  // ============ CÁLCULOS DEL PERÍODO ============
  const ventasPeriodo = useMemo(
    () => filtrarPorPeriodo(ventas, periodo),
    [ventas, periodo],
  );
  const resumen = useMemo(() => resumenVentas(ventasPeriodo), [ventasPeriodo]);

  // Mes actual y mes pasado para comparación
  const resumenMesActual = useMemo(
    () => resumenVentas(filtrarPorPeriodo(ventas, 'mes')),
    [ventas],
  );
  const resumenMesPasado = useMemo(
    () => resumenVentas(filtrarPorPeriodo(ventas, 'mes-pasado')),
    [ventas],
  );

  const cambioIngresos = useMemo(
    () => cambioPct(resumenMesActual.ingresos, resumenMesPasado.ingresos),
    [resumenMesActual.ingresos, resumenMesPasado.ingresos],
  );
  const cambioGanancia = useMemo(
    () => cambioPct(resumenMesActual.ganancia, resumenMesPasado.ganancia),
    [resumenMesActual.ganancia, resumenMesPasado.ganancia],
  );

  // Food Cost % del período
  const foodCostPct = useMemo(
    () => calcularFoodCost(resumen.ingresos, resumen.costos),
    [resumen.ingresos, resumen.costos],
  );
  const fcStatus = useMemo(() => statusFoodCost(foodCostPct), [foodCostPct]);

  // Meta mensual (siempre sobre mes actual, no sobre el filtro)
  const meta = useMemo(
    () => progresoMeta(resumenMesActual.ganancia, config.metaMensual),
    [resumenMesActual.ganancia, config.metaMensual],
  );

  // Gráfica 7 días (siempre últimos 7 días reales)
  const serie = useMemo(() => serieUltimos7Dias(ventas), [ventas]);
  const maxSerie = Math.max(1, ...serie.map((p) => p.ganancia));

  // Top platillos: cambia según modo
  const topUnidades = useMemo(
    () => topPlatillos(ventasPeriodo, 5),
    [ventasPeriodo],
  );
  const topGanancia = useMemo(
    () => topPlatillosPorGanancia(ventasPeriodo, 5),
    [ventasPeriodo],
  );

  // Ventas recientes con badge REAL
  const ventasRecientes = useMemo(() => {
    return ventas.slice(0, 8).map((v) => {
      const receta = RECETAS.find((r) => r.id === v.recetaId);
      let usaReal = false;
      if (receta) {
        try {
          usaReal = calcularCostoRecetaAprendido(receta, precios).usaPreciosReales;
        } catch {
          usaReal = false;
        }
      }
      return { ...v, usaReal };
    });
  }, [ventas, precios]);

  // Calculadora: 5 platillos sugeridos
  const calculadoraItems = useMemo(() => {
    const byId = new Map<string, Receta>();
    for (const r of RECETAS) byId.set(r.id, r);

    const elegidas: Receta[] = [];
    const usados = new Set<string>();

    const favs = Array.isArray(favoritos) ? favoritos : [];
    for (const id of favs) {
      const r = byId.get(id);
      if (r && !usados.has(r.id)) {
        elegidas.push(r);
        usados.add(r.id);
        if (elegidas.length >= 5) break;
      }
    }

    if (elegidas.length < 5) {
      for (const r of RECETAS) {
        if (usados.has(r.id)) continue;
        elegidas.push(r);
        usados.add(r.id);
        if (elegidas.length >= 5) break;
      }
    }

    return elegidas
      .map((receta) => {
        const info = getCostoBaseReceta(receta, precios);
        const costoUnit = costoConMerma(info.costo, config.mermaPct);
        const sugerido = precioSugerido(costoUnit, config.margenPct);
        const ganancia = sugerido - costoUnit;
        return {
          receta,
          costoBase: info.costo,
          usaReal: info.usaReal,
          costoConMerma: costoUnit,
          sugerido,
          ganancia,
        };
      })
      .filter((x) => Number.isFinite(x.costoBase));
  }, [favoritos, precios, config.mermaPct, config.margenPct]);

  // ============ ACCIONES ============
  const abrirVenta = (receta?: Receta) => {
    setVentaInitialReceta(receta ?? null);
    setModalVenta(true);
  };

  const handleGuardarVenta = (data: Omit<Venta, 'id'>) => {
    registrarVenta(data);
    setModalVenta(false);
    const ganancia = (data.precioUnitario - data.costoUnitario) * data.cantidad;
    Alert.alert(
      '✅ Venta registrada',
      `Ganancia: ${formatearPrecio(ganancia)} en ${data.cantidad} ${
        data.cantidad === 1 ? 'unidad' : 'unidades'
      }.`,
    );
  };

  const handleRepetirVenta = (v: Venta) => {
    registrarVenta({
      recetaId: v.recetaId,
      recetaTitulo: v.recetaTitulo,
      cantidad: v.cantidad,
      precioUnitario: v.precioUnitario,
      costoUnitario: v.costoUnitario,
      fecha: new Date().toISOString(),
    });
    Alert.alert(
      '✅ Venta repetida',
      `Se registró otra venta de ${v.recetaTitulo}.`,
    );
  };

  const handleEliminarVenta = (v: Venta) => {
    Alert.alert('Eliminar venta', `¿Borrar la venta de ${v.recetaTitulo}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => eliminarVenta(v.id),
      },
    ]);
  };

  // ============ GATING ============
  if (!efectivoPremium) {
    return (
      <Screen style={styles.container}>
        <Header theme={theme} onAjustes={() => {}} mostrarAjustes={false} />
        <View style={styles.lockedBox}>
          <View
            style={[
              styles.lockedIcon,
              { backgroundColor: theme.iconBg, borderColor: theme.accent },
            ]}
          >
            <Lock size={40} color={theme.accent} strokeWidth={2.5} />
          </View>
          <AppText style={[styles.lockedTitle, { color: theme.text }]}>
            Mi Negocio es Premium
          </AppText>
          <AppText style={[styles.lockedDesc, { color: theme.textMuted }]}>
            Calcula cuánto te cuesta cada platillo y a cuánto conviene venderlo.
            Lleva el control de tus ventas, costos, food cost y ganancias como
            cocinero profesional.
          </AppText>
          <TouchableOpacity
            style={[styles.ctaBtn, { backgroundColor: theme.accent }]}
            onPress={() => router.push('/premium')}
            activeOpacity={0.86}
          >
            <AppText style={[styles.ctaBtnText, { color: theme.primaryText }]}>
              Ver Premium · ${PRICING.mensual.precio}/mes
            </AppText>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }

  // ============ DASHBOARD ============
  return (
    <Screen style={styles.container}>
      <Header
        theme={theme}
        onAjustes={() => setModalAjustes(true)}
        mostrarAjustes
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* BOTÓN PRINCIPAL */}
        <TouchableOpacity
          style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
          onPress={() => abrirVenta()}
          activeOpacity={0.86}
        >
          <Plus size={20} color={theme.primaryText} strokeWidth={3} />
          <AppText
            style={[styles.primaryBtnText, { color: theme.primaryText }]}
          >
            Registrar venta
          </AppText>
        </TouchableOpacity>

        {/* FILTRO DE PERÍODO */}
        {ventas.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.periodoRow}
          >
            {PERIODOS.map((p) => {
              const activo = periodo === p.id;
              return (
                <TouchableOpacity
                  key={p.id}
                  style={[
                    styles.periodoChip,
                    {
                      backgroundColor: activo ? theme.accent : theme.card,
                      borderColor: activo ? theme.accent : theme.cardBorder,
                    },
                  ]}
                  onPress={() => setPeriodo(p.id)}
                  activeOpacity={0.8}
                >
                  <AppText
                    style={{
                      color: activo ? theme.primaryText : theme.text,
                      fontSize: 12,
                      fontWeight: '900',
                    }}
                  >
                    {p.label}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* ESTADO VACÍO */}
        {ventas.length === 0 && (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}
          >
            <View style={styles.emptyIconWrap}>
              <Receipt size={30} color={theme.accent} strokeWidth={2} />
            </View>
            <AppText style={[styles.emptyTitle, { color: theme.text }]}>
              Empieza a medir tu ganancia
            </AppText>
            <AppText style={[styles.emptyDesc, { color: theme.textMuted }]}>
              Toca un platillo de abajo o presiona "Registrar venta". Chef Luna
              calcula el costo con tu merma y te sugiere a cuánto venderlo.
            </AppText>
          </View>
        )}

        {/* DASHBOARD SOLO CON VENTAS */}
        {ventas.length > 0 && (
          <>
            {/* FOOD COST — LA MÉTRICA KILLER */}
            <View
              style={[
                styles.foodCostCard,
                {
                  backgroundColor: theme.card,
                  borderColor:
                    fcStatus.colorKey === 'success'
                      ? theme.success
                      : fcStatus.colorKey === 'accent'
                        ? theme.accent
                        : theme.danger,
                },
              ]}
            >
              <View style={styles.foodCostLeft}>
                <View style={styles.foodCostHeader}>
                  <Percent
                    size={16}
                    color={
                      fcStatus.colorKey === 'success'
                        ? theme.success
                        : fcStatus.colorKey === 'accent'
                          ? theme.accent
                          : theme.danger
                    }
                    strokeWidth={2.5}
                  />
                  <AppText
                    style={[styles.foodCostLabel, { color: theme.textMuted }]}
                  >
                    FOOD COST
                  </AppText>
                </View>
                <AppText
                  style={[
                    styles.foodCostValue,
                    {
                      color:
                        fcStatus.colorKey === 'success'
                          ? theme.success
                          : fcStatus.colorKey === 'accent'
                            ? theme.accent
                            : theme.danger,
                    },
                  ]}
                >
                  {foodCostPct.toFixed(1)}%
                </AppText>
                <AppText
                  style={[styles.foodCostHint, { color: theme.textMuted }]}
                >
                  Ideal: 28-35% · Tu margen: {(100 - foodCostPct).toFixed(1)}%
                </AppText>
              </View>

              <View
                style={[
                  styles.foodCostBadge,
                  {
                    backgroundColor:
                      fcStatus.colorKey === 'success'
                        ? theme.success + '20'
                        : fcStatus.colorKey === 'accent'
                          ? theme.accent + '20'
                          : theme.danger + '20',
                    borderColor:
                      fcStatus.colorKey === 'success'
                        ? theme.success
                        : fcStatus.colorKey === 'accent'
                          ? theme.accent
                          : theme.danger,
                  },
                ]}
              >
                <AppText
                  style={{
                    color:
                      fcStatus.colorKey === 'success'
                        ? theme.success
                        : fcStatus.colorKey === 'accent'
                          ? theme.accent
                          : theme.danger,
                    fontSize: 12,
                    fontWeight: '900',
                  }}
                >
                  {fcStatus.emoji} {fcStatus.label}
                </AppText>
              </View>
            </View>

            {/* KPIs */}
            <View style={styles.kpiGrid}>
              <KpiCard
                icon={
                  <DollarSign
                    size={20}
                    color={theme.success}
                    strokeWidth={2.5}
                  />
                }
                label="Ingresos"
                value={formatearPrecio(resumen.ingresos)}
                theme={theme}
                cambio={
                  periodo === 'mes' ? cambioIngresos : undefined
                }
              />
              <KpiCard
                icon={
                  <TrendingUp
                    size={20}
                    color={theme.accent}
                    strokeWidth={2.5}
                  />
                }
                label="Ganancia"
                value={formatearPrecio(resumen.ganancia)}
                theme={theme}
                highlight
                cambio={
                  periodo === 'mes' ? cambioGanancia : undefined
                }
              />
              <KpiCard
                icon={
                  <TrendingDown
                    size={20}
                    color={theme.danger}
                    strokeWidth={2.5}
                  />
                }
                label="Costos"
                value={formatearPrecio(resumen.costos)}
                theme={theme}
              />
              <KpiCard
                icon={
                  <Award size={20} color={theme.accent} strokeWidth={2.5} />
                }
                label="Margen promedio"
                value={`${resumen.margenPct.toFixed(1)}%`}
                theme={theme}
              />
            </View>

            {/* META (siempre sobre el mes actual) */}
            <View
              style={[
                styles.card,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
              ]}
            >
              <View style={styles.cardHeader}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Target size={18} color={theme.accent} strokeWidth={2.5} />
                  <AppText style={[styles.cardTitle, { color: theme.text }]}>
                    Meta mensual
                  </AppText>
                </View>
                <TouchableOpacity
                  onPress={() => setModalAjustes(true)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Settings
                    size={18}
                    color={theme.textMuted}
                    strokeWidth={2.5}
                  />
                </TouchableOpacity>
              </View>
              <AppText style={[styles.metaAmount, { color: theme.text }]}>
                {formatearPrecio(resumenMesActual.ganancia)}{' '}
                <AppText
                  style={[styles.metaTarget, { color: theme.textMuted }]}
                >
                  / {formatearPrecio(config.metaMensual)}
                </AppText>
              </AppText>
              <View style={[styles.metaTrack, { backgroundColor: theme.divider }]}>
                <View
                  style={[
                    styles.metaFill,
                    {
                      width: `${meta.pct}%`,
                      backgroundColor: meta.alcanzada
                        ? theme.success
                        : theme.accent,
                    },
                  ]}
                />
              </View>
              <AppText style={[styles.metaHint, { color: theme.textMuted }]}>
                {meta.alcanzada
                  ? '🎉 ¡Meta alcanzada! Vas brutal.'
                  : `Te faltan ${formatearPrecio(meta.falta)} para tu meta`}
              </AppText>
            </View>

            {/* GRÁFICA 7 DÍAS */}
            <View
              style={[
                styles.card,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
              ]}
            >
              <View style={styles.cardHeader}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Calendar size={18} color={theme.accent} strokeWidth={2.5} />
                  <AppText style={[styles.cardTitle, { color: theme.text }]}>
                    Últimos 7 días
                  </AppText>
                </View>
                <AppText style={[styles.cardSub, { color: theme.textMuted }]}>
                  {formatearPrecio(
                    resumenVentas(filtrarPorPeriodo(ventas, '7d')).ganancia,
                  )}
                </AppText>
              </View>
              <View style={styles.chartRow}>
                {serie.map((p) => {
                  const h = maxSerie > 0 ? (p.ganancia / maxSerie) * 100 : 0;
                  return (
                    <View key={p.fecha} style={styles.chartCol}>
                      <View style={styles.chartBarWrap}>
                        <View
                          style={[
                            styles.chartBar,
                            {
                              height: `${Math.max(4, h)}%`,
                              backgroundColor:
                                p.ganancia > 0 ? theme.accent : theme.divider,
                            },
                          ]}
                        />
                      </View>
                      <AppText
                        style={[styles.chartLabel, { color: theme.textMuted }]}
                      >
                        {p.label}
                      </AppText>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* TOP PLATILLOS con toggle */}
            {(topUnidades.length > 0 || topGanancia.length > 0) && (
              <View
                style={[
                  styles.card,
                  { backgroundColor: theme.card, borderColor: theme.cardBorder },
                ]}
              >
                <View style={styles.cardHeader}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <Trophy size={18} color={theme.accent} strokeWidth={2.5} />
                    <AppText style={[styles.cardTitle, { color: theme.text }]}>
                      Top platillos
                    </AppText>
                  </View>
                </View>

                {/* Toggle unidades / ganancia */}
                <View style={styles.topToggleRow}>
                  <TouchableOpacity
                    style={[
                      styles.topToggle,
                      {
                        backgroundColor:
                          topMode === 'unidades' ? theme.accent : theme.inputBg,
                        borderColor:
                          topMode === 'unidades'
                            ? theme.accent
                            : theme.cardBorder,
                      },
                    ]}
                    onPress={() => setTopMode('unidades')}
                    activeOpacity={0.8}
                  >
                    <AppText
                      style={{
                        color:
                          topMode === 'unidades'
                            ? theme.primaryText
                            : theme.text,
                        fontSize: 11,
                        fontWeight: '900',
                      }}
                    >
                      Más vendidos
                    </AppText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.topToggle,
                      {
                        backgroundColor:
                          topMode === 'ganancia' ? theme.accent : theme.inputBg,
                        borderColor:
                          topMode === 'ganancia'
                            ? theme.accent
                            : theme.cardBorder,
                      },
                    ]}
                    onPress={() => setTopMode('ganancia')}
                    activeOpacity={0.8}
                  >
                    <AppText
                      style={{
                        color:
                          topMode === 'ganancia'
                            ? theme.primaryText
                            : theme.text,
                        fontSize: 11,
                        fontWeight: '900',
                      }}
                    >
                      Más rentables
                    </AppText>
                  </TouchableOpacity>
                </View>

                {topMode === 'unidades'
                  ? topUnidades.map((t, i) => (
                      <View
                        key={t.recetaId}
                        style={[
                          styles.topRow,
                          i > 0 && {
                            borderTopWidth: 1,
                            borderTopColor: theme.divider,
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.topRank,
                            { backgroundColor: theme.iconBg },
                          ]}
                        >
                          <AppText
                            style={[
                              styles.topRankText,
                              { color: theme.accent },
                            ]}
                          >
                            #{i + 1}
                          </AppText>
                        </View>
                        <View style={{ flex: 1 }}>
                          <AppText
                            style={[styles.topTitulo, { color: theme.text }]}
                            numberOfLines={1}
                          >
                            {t.titulo}
                          </AppText>
                          <AppText
                            style={[styles.topMeta, { color: theme.textMuted }]}
                          >
                            {t.unidades}{' '}
                            {t.unidades === 1 ? 'unidad' : 'unidades'} ·{' '}
                            {formatearPrecio(t.ingresos)} ingresos
                          </AppText>
                        </View>
                        <AppText
                          style={[styles.topGanancia, { color: theme.success }]}
                        >
                          +{formatearPrecio(t.ganancia)}
                        </AppText>
                      </View>
                    ))
                  : topGanancia.map((t, i) => (
                      <View
                        key={t.recetaId}
                        style={[
                          styles.topRow,
                          i > 0 && {
                            borderTopWidth: 1,
                            borderTopColor: theme.divider,
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.topRank,
                            { backgroundColor: theme.iconBg },
                          ]}
                        >
                          <AppText
                            style={[
                              styles.topRankText,
                              { color: theme.accent },
                            ]}
                          >
                            #{i + 1}
                          </AppText>
                        </View>
                        <View style={{ flex: 1 }}>
                          <AppText
                            style={[styles.topTitulo, { color: theme.text }]}
                            numberOfLines={1}
                          >
                            {t.titulo}
                          </AppText>
                          <AppText
                            style={[styles.topMeta, { color: theme.textMuted }]}
                          >
                            {t.unidades}{' '}
                            {t.unidades === 1 ? 'unidad' : 'unidades'} ·{' '}
                            {t.margenPct.toFixed(0)}% margen
                          </AppText>
                        </View>
                        <AppText
                          style={[styles.topGanancia, { color: theme.success }]}
                        >
                          +{formatearPrecio(t.ganancia)}
                        </AppText>
                      </View>
                    ))}
              </View>
            )}

            {/* VENTAS RECIENTES */}
            <View
              style={[
                styles.card,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
              ]}
            >
              <View style={styles.cardHeader}>
                <AppText style={[styles.cardTitle, { color: theme.text }]}>
                  Ventas recientes
                </AppText>
                <AppText style={[styles.cardSub, { color: theme.textMuted }]}>
                  {ventas.length}
                </AppText>
              </View>

              {ventasRecientes.map((v, i) => (
                <View
                  key={v.id}
                  style={[
                    styles.ventaRow,
                    i > 0 && {
                      borderTopWidth: 1,
                      borderTopColor: theme.divider,
                    },
                  ]}
                >
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <AppText
                        style={[styles.ventaTitulo, { color: theme.text }]}
                        numberOfLines={1}
                      >
                        {v.recetaTitulo}
                      </AppText>
                      {v.usaReal && (
                        <View
                          style={[
                            styles.realBadge,
                            {
                              backgroundColor: theme.success + '20',
                              borderColor: theme.success,
                            },
                          ]}
                        >
                          <AppText
                            style={[
                              styles.realBadgeText,
                              { color: theme.success },
                            ]}
                          >
                            REAL
                          </AppText>
                        </View>
                      )}
                    </View>
                    <AppText style={[styles.ventaMeta, { color: theme.textMuted }]}>
                      {v.cantidad} × {formatearPrecio(v.precioUnitario)} ·{' '}
                      {new Date(v.fecha).toLocaleDateString('es-MX')}
                    </AppText>
                  </View>

                  <AppText style={[styles.ventaGanancia, { color: theme.success }]}>
                    +
                    {formatearPrecio(
                      (v.precioUnitario - v.costoUnitario) * v.cantidad,
                    )}
                  </AppText>

                  <TouchableOpacity
                    onPress={() => handleRepetirVenta(v)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    style={styles.iconBtn}
                  >
                    <RefreshCw
                      size={16}
                      color={theme.accent}
                      strokeWidth={2.5}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleEliminarVenta(v)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    style={styles.iconBtn}
                  >
                    <Trash2
                      size={16}
                      color={theme.textMuted}
                      strokeWidth={2.5}
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </>
        )}

        {/* CALCULADORA: ¿A CUÁNTO VENDER? */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <View style={styles.cardHeader}>
            <View
              style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
            >
              <Calculator size={18} color={theme.accent} strokeWidth={2.5} />
              <AppText style={[styles.cardTitle, { color: theme.text }]}>
                ¿A cuánto vender?
              </AppText>
            </View>
          </View>
          <AppText
            style={{
              color: theme.textMuted,
              fontSize: 11,
              fontWeight: '700',
              marginBottom: 8,
            }}
          >
            Con tu merma ({config.mermaPct}%) y margen ({config.margenPct}%).
            Toca "Vender" para registrar una venta.
          </AppText>

          {calculadoraItems.length === 0 ? (
            <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
              Agrega recetas o marca favoritos para ver sugerencias de precio.
            </AppText>
          ) : (
            calculadoraItems.map((item, i) => (
              <View
                key={item.receta.id}
                style={[
                  styles.calcRow,
                  i > 0 && {
                    borderTopWidth: 1,
                    borderTopColor: theme.divider,
                  },
                ]}
              >
                <View style={{ flex: 1, paddingRight: 8 }}>
                  <AppText
                    style={[styles.calcTitulo, { color: theme.text }]}
                    numberOfLines={1}
                  >
                    {item.receta.titulo}
                  </AppText>
                  <AppText style={[styles.calcSub, { color: theme.textMuted }]}>
                    Costo {formatearPrecio(item.costoConMerma)}
                    {item.usaReal ? ' (real)' : ''} · Sugerido{' '}
                    {formatearPrecio(item.sugerido)}
                  </AppText>
                </View>

                <View style={{ alignItems: 'flex-end', marginRight: 8 }}>
                  <AppText
                    style={{
                      color: theme.success,
                      fontSize: 12,
                      fontWeight: '900',
                    }}
                  >
                    +{formatearPrecio(item.ganancia)}
                  </AppText>
                  <AppText
                    style={{
                      color: theme.textMuted,
                      fontSize: 9,
                      fontWeight: '700',
                    }}
                  >
                    por porción
                  </AppText>
                </View>

                <TouchableOpacity
                  style={[styles.calcBtn, { backgroundColor: theme.accent }]}
                  onPress={() => abrirVenta(item.receta)}
                  activeOpacity={0.86}
                >
                  <AppText
                    style={{
                      color: theme.primaryText,
                      fontSize: 11,
                      fontWeight: '900',
                    }}
                  >
                    Vender
                  </AppText>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      {/* MODAL REGISTRAR VENTA */}
      <SaleModal
        visible={modalVenta}
        theme={theme}
        styles={styles}
        precios={precios}
        config={config}
        initialReceta={ventaInitialReceta}
        onClose={() => setModalVenta(false)}
        onSave={handleGuardarVenta}
      />

      {/* MODAL AJUSTES */}
      <AjustesModal
        visible={modalAjustes}
        theme={theme}
        styles={styles}
        config={config}
        onClose={() => setModalAjustes(false)}
        onSave={(c) => {
          setConfig(c);
          setModalAjustes(false);
          Alert.alert(
            '✅ Ajustes guardados',
            'Se aplicarán a nuevas ventas y precios sugeridos.',
          );
        }}
      />
    </Screen>
  );
}

// ======================================================
// HEADER
// ======================================================

function Header({
  theme,
  onAjustes,
  mostrarAjustes,
}: {
  theme: ThemeColors;
  onAjustes: () => void;
  mostrarAjustes: boolean;
}) {
  return (
    <View
      style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}
    >
      <TouchableOpacity
        onPress={() => router.back()}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        style={{ padding: 8, marginLeft: -8 }}
      >
        <ArrowLeft size={24} color={theme.text} strokeWidth={2.5} />
      </TouchableOpacity>
      <View style={{ flex: 1 }}>
        <AppText
          style={{
            color: theme.accent,
            fontSize: 10,
            fontWeight: '900',
            letterSpacing: 1.8,
          }}
        >
          COCINERO PRO
        </AppText>
        <AppText style={{ color: theme.text, fontSize: 26, fontWeight: '900' }}>
          Mi Negocio
        </AppText>
      </View>
      {mostrarAjustes && (
        <TouchableOpacity
          onPress={onAjustes}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: theme.card,
            borderWidth: 1,
            borderColor: theme.cardBorder,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Settings size={18} color={theme.textMuted} strokeWidth={2.5} />
        </TouchableOpacity>
      )}
    </View>
  );
}

// ======================================================
// KPI CARD
// ======================================================

function KpiCard({
  icon,
  label,
  value,
  theme,
  highlight,
  cambio,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  theme: ThemeColors;
  highlight?: boolean;
  cambio?: number | null;
}) {
  const cambioVisible = cambio !== null && cambio !== undefined;
  const cambioPositivo = (cambio ?? 0) >= 0;
  const cambioColor = cambioPositivo ? theme.success : theme.danger;

  return (
    <View
      style={{
        flex: 1,
        minWidth: '47%',
        padding: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: highlight ? theme.accent : theme.cardBorder,
        backgroundColor: highlight ? theme.iconBg : theme.card,
      }}
    >
      {icon}
      <AppText
        style={{
          color: theme.text,
          fontSize: 18,
          fontWeight: '900',
          marginTop: 8,
        }}
      >
        {value}
      </AppText>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
          marginTop: 2,
        }}
      >
        <AppText
          style={{
            color: theme.textMuted,
            fontSize: 11,
            fontWeight: '700',
          }}
        >
          {label}
        </AppText>
        {cambioVisible && (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 2,
              paddingHorizontal: 4,
              paddingVertical: 1,
              borderRadius: 4,
              backgroundColor: cambioColor + '20',
            }}
          >
            <AppText
              style={{
                color: cambioColor,
                fontSize: 9,
                fontWeight: '900',
              }}
            >
              {cambioPositivo ? '↑' : '↓'} {Math.abs(cambio ?? 0).toFixed(0)}%
            </AppText>
          </View>
        )}
      </View>
    </View>
  );
}

// ======================================================
// MODAL REGISTRAR VENTA
// ======================================================

function SaleModal({
  visible,
  theme,
  styles,
  precios,
  config,
  initialReceta,
  onClose,
  onSave,
}: {
  visible: boolean;
  theme: ThemeColors;
  styles: ReturnType<typeof createStyles>;
  precios: Record<string, PrecioAprendido>;
  config: { mermaPct: number; margenPct: number };
  initialReceta: Receta | null;
  onClose: () => void;
  onSave: (data: Omit<Venta, 'id'>) => void;
}) {
  const [busqueda, setBusqueda] = useState('');
  const [receta, setReceta] = useState<Receta | null>(null);
  const [manualMode, setManualMode] = useState(false);
  const [manualNombre, setManualNombre] = useState('');
  const [manualCostoTexto, setManualCostoTexto] = useState('');
  const [cantidad, setCantidad] = useState('1');
  const [precioTexto, setPrecioTexto] = useState('');

  useEffect(() => {
    if (!visible) return;
    setBusqueda('');
    setCantidad('1');
    if (initialReceta) {
      const { costo } = getCostoBaseReceta(initialReceta, precios);
      const cu = costoConMerma(costo, config.mermaPct);
      const sug = precioSugerido(cu, config.margenPct);
      setReceta(initialReceta);
      setManualMode(false);
      setManualNombre('');
      setManualCostoTexto('');
      setPrecioTexto(sug > 0 ? String(Math.round(sug * 100) / 100) : '');
    } else {
      setReceta(null);
      setManualMode(false);
      setManualNombre('');
      setManualCostoTexto('');
      setPrecioTexto('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, initialReceta?.id]);

  const resultados = useMemo(() => {
    const q = normalizar(busqueda);
    if (!q) return RECETAS.slice(0, 30);
    return RECETAS.filter((r) => normalizar(r.titulo).includes(q)).slice(0, 40);
  }, [busqueda]);

  const handleSeleccionarReceta = (r: Receta) => {
    const { costo } = getCostoBaseReceta(r, precios);
    const cu = costoConMerma(costo, config.mermaPct);
    const sug = precioSugerido(cu, config.margenPct);
    setReceta(r);
    setManualMode(false);
    setCantidad('1');
    setPrecioTexto(sug > 0 ? String(Math.round(sug * 100) / 100) : '');
    setBusqueda('');
  };

  const handleManual = () => {
    setReceta(null);
    setManualMode(true);
    setManualNombre('');
    setManualCostoTexto('');
    setCantidad('1');
    setPrecioTexto('');
    setBusqueda('');
  };

  const cambiarSeleccion = () => {
    setReceta(null);
    setManualMode(false);
    setManualNombre('');
    setManualCostoTexto('');
    setPrecioTexto('');
    setCantidad('1');
  };

  const cantNum = Math.max(1, parseInt(cantidad, 10) || 1);
  const precioNum = parseFloat(precioTexto.replace(',', '.')) || 0;

  const infoReceta = receta ? getCostoBaseReceta(receta, precios) : null;
  const manualCostoNum = parseFloat(manualCostoTexto.replace(',', '.')) || 0;
  const costoBaseNum = receta ? infoReceta?.costo ?? 0 : manualCostoNum;

  const costoUnit = costoConMerma(costoBaseNum, config.mermaPct);
  const sugerido = precioSugerido(costoUnit, config.margenPct);

  const ingresos = precioNum * cantNum;
  const costos = costoUnit * cantNum;
  const ganancia = ingresos - costos;
  const margenPct = ingresos > 0 ? (ganancia / ingresos) * 100 : 0;

  const valido =
    (receta !== null || (manualMode && manualNombre.trim().length > 0)) &&
    precioNum > 0;

  const guardar = () => {
    if (!valido) return;
    const titulo = receta ? receta.titulo : manualNombre.trim();
    onSave({
      recetaId: receta?.id ?? `manual_${Date.now()}`,
      recetaTitulo: titulo,
      cantidad: cantNum,
      precioUnitario: Math.round(precioNum * 100) / 100,
      costoUnitario: Math.round(costoUnit * 100) / 100,
      fecha: new Date().toISOString(),
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.modalOverlay}
      >
        <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
          <View style={styles.modalHeaderRow}>
            <AppText style={[styles.modalTitle, { color: theme.text }]}>
              Registrar venta
            </AppText>
            <TouchableOpacity
              onPress={onClose}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <X size={22} color={theme.textMuted} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          {!receta && !manualMode && (
            <>
              <View
                style={[
                  styles.searchBox,
                  {
                    backgroundColor: theme.inputBg,
                    borderColor: theme.cardBorder,
                  },
                ]}
              >
                <Search size={18} color={theme.textMuted} strokeWidth={2.5} />
                <TextInput
                  placeholder="Buscar platillo de tu recetario..."
                  placeholderTextColor={theme.textMuted}
                  value={busqueda}
                  onChangeText={setBusqueda}
                  style={[styles.searchInput, { color: theme.text }]}
                  autoCorrect={false}
                />
                {busqueda.length > 0 && (
                  <TouchableOpacity onPress={() => setBusqueda('')}>
                    <X size={16} color={theme.textMuted} strokeWidth={2.5} />
                  </TouchableOpacity>
                )}
              </View>

              <TouchableOpacity
                style={[
                  styles.manualOption,
                  { backgroundColor: theme.card, borderColor: theme.cardBorder },
                ]}
                onPress={handleManual}
                activeOpacity={0.8}
              >
                <Plus size={16} color={theme.accent} strokeWidth={2.5} />
                <AppText
                  style={{
                    color: theme.accent,
                    fontWeight: '900',
                    fontSize: 13,
                  }}
                >
                  Otro platillo (sin receta)
                </AppText>
              </TouchableOpacity>

              <FlatList
                data={resultados}
                keyExtractor={(item) => item.id}
                keyboardShouldPersistTaps="handled"
                style={{ maxHeight: 300 }}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[styles.pickRow, { borderBottomColor: theme.divider }]}
                    onPress={() => handleSeleccionarReceta(item)}
                    activeOpacity={0.75}
                  >
                    <View style={{ flex: 1 }}>
                      <AppText
                        style={{
                          color: theme.text,
                          fontWeight: '800',
                          fontSize: 14,
                        }}
                        numberOfLines={1}
                      >
                        {item.titulo}
                      </AppText>
                      <AppText
                        style={{
                          color: theme.textMuted,
                          fontSize: 11,
                          marginTop: 2,
                        }}
                      >
                        {item.porciones}{' '}
                        {item.porciones === 1 ? 'porción' : 'porciones'}
                      </AppText>
                    </View>
                    <Plus size={18} color={theme.accent} />
                  </TouchableOpacity>
                )}
                ListEmptyComponent={
                  <AppText
                    style={{
                      color: theme.textMuted,
                      textAlign: 'center',
                      marginTop: 20,
                    }}
                  >
                    No encontramos ese platillo.
                  </AppText>
                }
              />
            </>
          )}

          {(receta || manualMode) && (
            <>
              <View
                style={[
                  styles.selectedCard,
                  { backgroundColor: theme.iconBg, borderColor: theme.accent },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <AppText
                    style={{ color: theme.text, fontWeight: '900', fontSize: 15 }}
                  >
                    {receta
                      ? receta.titulo
                      : manualNombre || 'Platillo personalizado'}
                  </AppText>
                  {receta && (
                    <AppText
                      style={{
                        color: theme.textMuted,
                        fontSize: 11,
                        marginTop: 3,
                        fontWeight: '700',
                      }}
                    >
                      Costo base: {formatearPrecio(costoBaseNum)} / porción
                      {infoReceta?.usaReal
                        ? ' · usa tus precios reales'
                        : ' · estimado'}
                    </AppText>
                  )}
                </View>
                <TouchableOpacity onPress={cambiarSeleccion}>
                  <AppText
                    style={{ color: theme.accent, fontSize: 12, fontWeight: '900' }}
                  >
                    Cambiar
                  </AppText>
                </TouchableOpacity>
              </View>

              {manualMode && (
                <>
                  <AppText
                    style={[styles.fieldLabel, { color: theme.textMuted }]}
                  >
                    NOMBRE DEL PLATILLO
                  </AppText>
                  <TextInput
                    value={manualNombre}
                    onChangeText={setManualNombre}
                    placeholder="Ej. Flan casero"
                    placeholderTextColor={theme.textMuted}
                    style={[
                      styles.input,
                      {
                        backgroundColor: theme.inputBg,
                        borderColor: theme.cardBorder,
                        color: theme.text,
                      },
                    ]}
                  />

                  <AppText
                    style={[
                      styles.fieldLabel,
                      { color: theme.textMuted, marginTop: 10 },
                    ]}
                  >
                    COSTO POR PORCIÓN (SIN MERMA)
                  </AppText>
                  <TextInput
                    value={manualCostoTexto}
                    onChangeText={setManualCostoTexto}
                    keyboardType="decimal-pad"
                    placeholder="0"
                    placeholderTextColor={theme.textMuted}
                    style={[
                      styles.input,
                      {
                        backgroundColor: theme.inputBg,
                        borderColor: theme.cardBorder,
                        color: theme.text,
                      },
                    ]}
                  />
                </>
              )}

              <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
                <View style={{ flex: 1 }}>
                  <AppText
                    style={[styles.fieldLabel, { color: theme.textMuted }]}
                  >
                    CANTIDAD
                  </AppText>
                  <View
                    style={[
                      styles.stepperBox,
                      {
                        backgroundColor: theme.inputBg,
                        borderColor: theme.cardBorder,
                      },
                    ]}
                  >
                    <TouchableOpacity
                      onPress={() => setCantidad(String(Math.max(1, cantNum - 1)))}
                      style={styles.stepperBtn}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <Minus size={16} color={theme.accent} strokeWidth={2.5} />
                    </TouchableOpacity>
                    <AppText
                      style={{
                        color: theme.text,
                        fontSize: 16,
                        fontWeight: '900',
                        minWidth: 24,
                        textAlign: 'center',
                      }}
                    >
                      {cantNum}
                    </AppText>
                    <TouchableOpacity
                      onPress={() => setCantidad(String(cantNum + 1))}
                      style={styles.stepperBtn}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <Plus size={16} color={theme.accent} strokeWidth={2.5} />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={{ flex: 1 }}>
                  <AppText
                    style={[styles.fieldLabel, { color: theme.textMuted }]}
                  >
                    PRECIO DE VENTA C/U
                  </AppText>
                  <View
                    style={[
                      styles.priceInputBox,
                      {
                        backgroundColor: theme.inputBg,
                        borderColor: theme.cardBorder,
                      },
                    ]}
                  >
                    <AppText
                      style={{ color: theme.textMuted, fontWeight: '900' }}
                    >
                      $
                    </AppText>
                    <TextInput
                      value={precioTexto}
                      onChangeText={setPrecioTexto}
                      keyboardType="decimal-pad"
                      placeholder="0"
                      placeholderTextColor={theme.textMuted}
                      style={[styles.priceInput, { color: theme.text }]}
                      selectTextOnFocus
                    />
                  </View>
                </View>
              </View>

              {sugerido > 0 && (
                <TouchableOpacity
                  onPress={() =>
                    setPrecioTexto(String(Math.round(sugerido * 100) / 100))
                  }
                  style={{ marginTop: 8, alignSelf: 'flex-start' }}
                >
                  <AppText
                    style={{
                      color: theme.accent,
                      fontSize: 12,
                      fontWeight: '900',
                    }}
                  >
                    Usar precio sugerido: {formatearPrecio(sugerido)}
                  </AppText>
                </TouchableOpacity>
              )}

              {precioNum > 0 && (
                <View
                  style={[
                    styles.summaryBox,
                    { backgroundColor: theme.card, borderColor: theme.cardBorder },
                  ]}
                >
                  <View style={styles.summaryRow}>
                    <AppText
                      style={[styles.summaryLabel, { color: theme.textMuted }]}
                    >
                      Costo con merma ({config.mermaPct}%)
                    </AppText>
                    <AppText style={[styles.summaryValue, { color: theme.text }]}>
                      {formatearPrecio(costoUnit)} c/u
                    </AppText>
                  </View>
                  <View style={styles.summaryRow}>
                    <AppText
                      style={[styles.summaryLabel, { color: theme.textMuted }]}
                    >
                      Ingresos
                    </AppText>
                    <AppText style={[styles.summaryValue, { color: theme.text }]}>
                      {formatearPrecio(ingresos)}
                    </AppText>
                  </View>
                  <View style={styles.summaryRow}>
                    <AppText
                      style={[styles.summaryLabel, { color: theme.textMuted }]}
                    >
                      Ganancia ({margenPct.toFixed(0)}% margen)
                    </AppText>
                    <AppText
                      style={[
                        styles.summaryValue,
                        {
                          color: ganancia >= 0 ? theme.success : theme.danger,
                          fontSize: 15,
                        },
                      ]}
                    >
                      {formatearPrecio(ganancia)}
                    </AppText>
                  </View>
                </View>
              )}

              <View style={styles.modalFooterRow}>
                <TouchableOpacity
                  style={[styles.modalBtnGhost, { borderColor: theme.cardBorder }]}
                  onPress={onClose}
                >
                  <AppText style={{ color: theme.textMuted, fontWeight: '900' }}>
                    Cancelar
                  </AppText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.modalBtnPrimary,
                    { backgroundColor: theme.accent, opacity: valido ? 1 : 0.5 },
                  ]}
                  disabled={!valido}
                  onPress={guardar}
                >
                  <AppText style={{ color: theme.primaryText, fontWeight: '900' }}>
                    Guardar venta
                  </AppText>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ======================================================
// MODAL AJUSTES
// ======================================================

function AjustesModal({
  visible,
  theme,
  styles,
  config,
  onClose,
  onSave,
}: {
  visible: boolean;
  theme: ThemeColors;
  styles: ReturnType<typeof createStyles>;
  config: { mermaPct: number; margenPct: number; metaMensual: number };
  onClose: () => void;
  onSave: (c: { mermaPct: number; margenPct: number; metaMensual: number }) => void;
}) {
  const [merma, setMerma] = useState(String(config.mermaPct));
  const [margen, setMargen] = useState(String(config.margenPct));
  const [meta, setMeta] = useState(String(config.metaMensual));

  useEffect(() => {
    if (visible) {
      setMerma(String(config.mermaPct));
      setMargen(String(config.margenPct));
      setMeta(String(config.metaMensual));
    }
  }, [visible, config.mermaPct, config.margenPct, config.metaMensual]);

  const guardar = () => {
    onSave({
      mermaPct: Math.max(0, parseFloat(merma.replace(',', '.')) || 0),
      margenPct: Math.max(0, parseFloat(margen.replace(',', '.')) || 0),
      metaMensual: Math.max(0, parseFloat(meta.replace(',', '.')) || 0),
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.modalOverlay}
      >
        <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
          <View style={styles.modalHeaderRow}>
            <AppText style={[styles.modalTitle, { color: theme.text }]}>
              Ajustes de costeo
            </AppText>
            <TouchableOpacity
              onPress={onClose}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <X size={22} color={theme.textMuted} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          <AppText style={[styles.fieldLabel, { color: theme.textMuted }]}>
            MERMA (DESPERDICIO)
          </AppText>
          <View style={styles.chipRow}>
            {[0, 10, 15, 20].map((m) => {
              const activo = parseFloat(merma) === m;
              return (
                <TouchableOpacity
                  key={m}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: activo ? theme.accent : theme.card,
                      borderColor: activo ? theme.accent : theme.cardBorder,
                    },
                  ]}
                  onPress={() => setMerma(String(m))}
                >
                  <AppText
                    style={{
                      color: activo ? theme.primaryText : theme.text,
                      fontWeight: '900',
                      fontSize: 12,
                    }}
                  >
                    {m}%
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </View>

          <AppText
            style={[
              styles.fieldLabel,
              { color: theme.textMuted, marginTop: 12 },
            ]}
          >
            MARGEN SOBRE COSTO
          </AppText>
          <View style={styles.chipRow}>
            {[30, 40, 50, 60].map((m) => {
              const activo = parseFloat(margen) === m;
              return (
                <TouchableOpacity
                  key={m}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: activo ? theme.accent : theme.card,
                      borderColor: activo ? theme.accent : theme.cardBorder,
                    },
                  ]}
                  onPress={() => setMargen(String(m))}
                >
                  <AppText
                    style={{
                      color: activo ? theme.primaryText : theme.text,
                      fontWeight: '900',
                      fontSize: 12,
                    }}
                  >
                    {m}%
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </View>

          <AppText
            style={[
              styles.fieldLabel,
              { color: theme.textMuted, marginTop: 12 },
            ]}
          >
            META MENSUAL DE GANANCIA
          </AppText>
          <View style={styles.chipRow}>
            {[1000, 2500, 5000, 10000].map((m) => {
              const activo = parseFloat(meta) === m;
              return (
                <TouchableOpacity
                  key={m}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: activo ? theme.accent : theme.card,
                      borderColor: activo ? theme.accent : theme.cardBorder,
                    },
                  ]}
                  onPress={() => setMeta(String(m))}
                >
                  <AppText
                    style={{
                      color: activo ? theme.primaryText : theme.text,
                      fontWeight: '900',
                      fontSize: 12,
                    }}
                  >
                    ${m}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </View>

          <AppText
            style={{
              color: theme.textMuted,
              fontSize: 11,
              marginTop: 10,
              lineHeight: 16,
            }}
          >
            La merma se suma al costo de cada platillo. El margen define el
            precio sugerido. Estos ajustes aplican a nuevas ventas.
          </AppText>

          <View style={styles.modalFooterRow}>
            <TouchableOpacity
              style={[styles.modalBtnGhost, { borderColor: theme.cardBorder }]}
              onPress={onClose}
            >
              <AppText style={{ color: theme.textMuted, fontWeight: '900' }}>
                Cancelar
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalBtnPrimary, { backgroundColor: theme.accent }]}
              onPress={guardar}
            >
              <AppText style={{ color: theme.primaryText, fontWeight: '900' }}>
                Guardar
              </AppText>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ======================================================
// ESTILOS
// ======================================================

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: Spacing.xl,
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
    },
    primaryBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 54,
      borderRadius: 18,
      marginBottom: 14,
    },
    primaryBtnText: { fontSize: 15, fontWeight: '900' },

    // ===== FILTRO DE PERÍODO =====
    periodoRow: {
      gap: 8,
      paddingBottom: 14,
      paddingRight: 8,
    },
    periodoChip: {
      paddingHorizontal: 14,
      paddingVertical: 9,
      borderRadius: 999,
      borderWidth: 1,
    },

    // ===== FOOD COST =====
    foodCostCard: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderRadius: 18,
      borderWidth: 1.5,
      marginBottom: 14,
      gap: 12,
    },
    foodCostLeft: { flex: 1 },
    foodCostHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginBottom: 4,
    },
    foodCostLabel: {
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    foodCostValue: { fontSize: 30, fontWeight: '900' },
    foodCostHint: {
      fontSize: 11,
      fontWeight: '700',
      marginTop: 2,
    },
    foodCostBadge: {
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 10,
      borderWidth: 1,
    },

    // ===== EMPTY =====
    emptyCard: {
      padding: 22,
      borderRadius: 22,
      borderWidth: 1,
      alignItems: 'center',
      marginBottom: 14,
    },
    emptyIconWrap: {
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
    },
    emptyTitle: { fontSize: 18, fontWeight: '900', textAlign: 'center' },
    emptyDesc: {
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 19,
      marginTop: 6,
    },

    // ===== KPI / CARDS =====
    kpiGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
      marginBottom: 14,
    },
    card: {
      padding: 16,
      borderRadius: 18,
      borderWidth: 1,
      marginBottom: 14,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
    },
    cardTitle: { fontSize: 14, fontWeight: '900' },
    cardSub: { fontSize: 12, fontWeight: '800' },

    metaAmount: { fontSize: 22, fontWeight: '900' },
    metaTarget: { fontSize: 13, fontWeight: '700' },
    metaTrack: {
      height: 8,
      borderRadius: 999,
      overflow: 'hidden',
      marginTop: 10,
    },
    metaFill: { height: '100%', borderRadius: 999 },
    metaHint: { fontSize: 11, fontWeight: '700', marginTop: 8 },

    chartRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      height: 110,
      gap: 6,
    },
    chartCol: { flex: 1, alignItems: 'center', height: '100%' },
    chartBarWrap: { flex: 1, width: '100%', justifyContent: 'flex-end' },
    chartBar: { width: '100%', borderRadius: 6 },
    chartLabel: { fontSize: 10, fontWeight: '800', marginTop: 6 },

    // ===== TOP TOGGLE =====
    topToggleRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 10,
    },
    topToggle: {
      flex: 1,
      paddingVertical: 9,
      paddingHorizontal: 12,
      borderRadius: 12,
      borderWidth: 1,
      alignItems: 'center',
    },

    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 10,
    },
    topRank: {
      width: 32,
      height: 32,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    topRankText: { fontSize: 12, fontWeight: '900' },
    topTitulo: { fontSize: 13, fontWeight: '900' },
    topMeta: { fontSize: 11, fontWeight: '700', marginTop: 2 },
    topGanancia: { fontSize: 13, fontWeight: '900' },

    ventaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      gap: 4,
    },
    ventaTitulo: { fontSize: 13, fontWeight: '800', flexShrink: 1 },
    ventaMeta: { fontSize: 11, fontWeight: '700', marginTop: 2 },
    ventaGanancia: { fontSize: 12, fontWeight: '900' },
    realBadge: {
      paddingHorizontal: 5,
      paddingVertical: 1,
      borderRadius: 5,
      borderWidth: 1,
    },
    realBadgeText: { fontSize: 8, fontWeight: '900', letterSpacing: 0.3 },
    iconBtn: { padding: 6 },

    calcRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      gap: 6,
    },
    calcTitulo: { fontSize: 13, fontWeight: '800' },
    calcSub: { fontSize: 10, fontWeight: '700', marginTop: 2 },
    calcBtn: {
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: 10,
    },

    emptyText: {
      fontSize: 12,
      fontWeight: '700',
      textAlign: 'center',
      paddingVertical: 16,
    },

    // ===== MODAL =====
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.75)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      padding: 20,
      paddingBottom: 34,
      maxHeight: '88%',
    },
    modalHeaderRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    modalTitle: { fontSize: 20, fontWeight: '900' },

    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      borderWidth: 1,
      borderRadius: 14,
      paddingHorizontal: 12,
      marginBottom: 10,
    },
    searchInput: {
      flex: 1,
      paddingVertical: 11,
      fontSize: 14,
      fontWeight: '700',
    },
    manualOption: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      borderWidth: 1,
      borderRadius: 14,
      paddingHorizontal: 12,
      paddingVertical: 12,
      marginBottom: 8,
    },
    pickRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 1,
    },

    selectedCard: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
      borderRadius: 14,
      borderWidth: 1,
      marginBottom: 12,
      gap: 10,
    },
    fieldLabel: {
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.2,
      marginBottom: 6,
    },
    input: {
      borderWidth: 1,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontSize: 14,
      fontWeight: '700',
    },
    stepperBox: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderWidth: 1,
      borderRadius: 12,
      paddingHorizontal: 8,
      paddingVertical: 6,
    },
    stepperBtn: { padding: 6 },
    priceInputBox: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderRadius: 12,
      paddingHorizontal: 12,
      gap: 4,
    },
    priceInput: {
      flex: 1,
      paddingVertical: 10,
      fontSize: 15,
      fontWeight: '900',
      textAlign: 'right',
    },

    summaryBox: {
      marginTop: 12,
      padding: 12,
      borderRadius: 14,
      borderWidth: 1,
      gap: 6,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    summaryLabel: { fontSize: 11, fontWeight: '700', flex: 1 },
    summaryValue: { fontSize: 13, fontWeight: '900' },

    modalFooterRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
    modalBtnGhost: {
      flex: 1,
      paddingVertical: 14,
      borderRadius: 14,
      borderWidth: 1,
      alignItems: 'center',
    },
    modalBtnPrimary: {
      flex: 1,
      paddingVertical: 14,
      borderRadius: 14,
      alignItems: 'center',
    },

    chipRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
    chip: {
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 999,
      borderWidth: 1,
    },

    // ===== GATING =====
    lockedBox: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 24,
      gap: 14,
    },
    lockedIcon: {
      width: 100,
      height: 100,
      borderRadius: 50,
      borderWidth: 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    lockedTitle: { fontSize: 22, fontWeight: '900', textAlign: 'center' },
    lockedDesc: {
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 19,
    },
    ctaBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 54,
      borderRadius: 18,
      marginTop: 6,
      paddingHorizontal: 24,
    },
    ctaBtnText: { fontSize: 15, fontWeight: '900' },
  });