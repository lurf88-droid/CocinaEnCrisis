// components/menu/NutricionSemanaCard.tsx
import { useMemo } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Info,
  Lock,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
} from 'lucide-react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';
import { usePerfilNutricional } from '@/context/PerfilNutricionalContext';
import { OBJETIVOS } from '@/utils/objetivo-nutricional';
import type { NutricionSemana } from '@/services/nutricion.service';
import { PREMIUM_COPY } from '@/constants/premium';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'] as const;
const DIAS_SHORT = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

type Props = { nutricion: NutricionSemana };
type Clase = 'ok' | 'bajo' | 'alto';
type MacroKind = 'prot' | 'carb' | 'grasa' | 'fibra';

const MACRO_COLOR: Record<MacroKind, string> = {
  prot: '#22c55e',
  carb: '#f59e0b',
  grasa: '#60a5fa',
  fibra: '#a78bfa',
};

const MACRO_LABEL: Record<MacroKind, { full: string; short: string }> = {
  prot: { full: 'Proteína', short: 'P' },
  carb: { full: 'Carbohidratos', short: 'C' },
  grasa: { full: 'Grasa', short: 'G' },
  fibra: { full: 'Fibra', short: 'F' },
};

function clasificar(valor: number, objetivo: number): Clase {
  if (objetivo <= 0) return 'ok';
  const ratio = valor / objetivo;
  if (ratio < 0.85) return 'bajo';
  if (ratio > 1.15) return 'alto';
  return 'ok';
}

export function NutricionSemanaCard({ nutricion }: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;
  const { perfil, objetivo } = usePerfilNutricional();

  const prom = nutricion.promedioDiario;

  const kcalObj = perfil?.caloriasDiariasObjetivo ?? 2000;
  const protObj = perfil?.proteinaDiariaObjetivo ?? 100;
  const carbObj = perfil?.carbosDiariosObjetivo ?? 250;
  const grasaObj = perfil?.grasaDiariaObjetivo ?? 65;
  const fibraObj = (perfil as any)?.fibraDiariaObjetivo ?? 25;

  const meta = OBJETIVOS[objetivo];
  const kcalCls = clasificar(prom.kcal, kcalObj);
  const diffKcal = prom.kcal - kcalObj;
  const kcalPct = kcalObj > 0 ? Math.min(1, prom.kcal / kcalObj) : 0;
  const sinDatos = prom.kcal === 0;

  const score = useMemo(() => {
    if (!efectivoPremium || prom.kcal === 0) return null;
    let s = 0;
    const ratioKcal = prom.kcal / kcalObj;
    if (ratioKcal >= 0.85 && ratioKcal <= 1.15) s += 40;
    else if (ratioKcal >= 0.7 && ratioKcal <= 1.3) s += 25;
    else if (ratioKcal >= 0.5 && ratioKcal <= 1.5) s += 12;

    const ratioProt = prom.prot / protObj;
    if (ratioProt >= 0.9) s += 30;
    else if (ratioProt >= 0.7) s += 20;
    else if (ratioProt >= 0.5) s += 10;

    if (prom.fibra >= 25) s += 20;
    else if (prom.fibra >= 15) s += 12;
    else if (prom.fibra >= 10) s += 6;

    const diasConDatos = DIAS.filter(d => (nutricion.dias[d]?.kcal ?? 0) > 0).length;
    s += Math.min(10, diasConDatos);
    return Math.min(100, Math.max(0, s));
  }, [efectivoPremium, prom, kcalObj, protObj, nutricion.dias]);

  const calidad = useMemo(() => {
    if (score === null) return null;
    if (score >= 85) return { label: 'Excelente', color: theme.success };
    if (score >= 70) return { label: 'Bueno', color: theme.success };
    if (score >= 50) return { label: 'Aceptable', color: theme.accent };
    return { label: 'Mejorable', color: theme.danger };
  }, [score, theme]);

  const maxKcal = useMemo(() => {
    const vals = DIAS.map(d => nutricion.dias[d]?.kcal ?? 0);
    return Math.max(kcalObj * 1.2, ...vals, 1);
  }, [nutricion.dias, kcalObj]);

  const diaPico = useMemo(() => {
    let maxDia = '';
    let maxVal = 0;
    for (const d of DIAS) {
      const k = nutricion.dias[d]?.kcal ?? 0;
      if (k > maxVal) {
        maxVal = k;
        maxDia = d;
      }
    }
    return maxVal > 0 ? { dia: maxDia, kcal: maxVal } : null;
  }, [nutricion.dias]);

  const diasConDatos = useMemo(
    () => DIAS.filter(d => (nutricion.dias[d]?.kcal ?? 0) > 0).length,
    [nutricion.dias],
  );

  const tips = useMemo(() => {
    if (!efectivoPremium || sinDatos) return [] as TipItem[];
    const arr: TipItem[] = [];

    if (prom.prot < protObj * 0.8) {
      arr.push({
        kind: 'warning',
        titulo: 'Proteína baja',
        texto: `${prom.prot}g vs ${protObj}g al día. Suma huevo, pollo o leguminosas.`,
        accion: 'Ver recetas altas en proteína',
        filtro: 'alta-proteina',
      });
    }
    if (prom.fibra < fibraObj * 0.6) {
      arr.push({
        kind: 'warning',
        titulo: 'Fibra baja',
        texto: `${prom.fibra}g vs ${fibraObj}g. Agrega más verduras y leguminosas.`,
        accion: 'Ver recetas con fibra',
        filtro: 'alta-fibra',
      });
    }
    if (prom.carb > carbObj * 1.2) {
      arr.push({
        kind: 'warning',
        titulo: 'Carbohidratos altos',
        texto: `${prom.carb}g vs ${carbObj}g. Modera tortillas, pan o arroz.`,
      });
    }
    if (prom.grasa > grasaObj * 1.2) {
      arr.push({
        kind: 'warning',
        titulo: 'Grasa alta',
        texto: `${prom.grasa}g vs ${grasaObj}g. Cuida frituras y aceites.`,
      });
    }
    if (prom.kcal < kcalObj * 0.7 && !sinDatos) {
      arr.push({
        kind: 'info',
        titulo: 'Comes muy por debajo de tu meta',
        texto: `Estás ${Math.round(kcalObj - prom.kcal)} kcal abajo. Sube un snack saludable.`,
      });
    }
    if (arr.length === 0 && score !== null && score >= 85) {
      arr.push({
        kind: 'success',
        titulo: '¡Semana balanceada!',
        texto: 'Cumples tus metas de calorías, proteína y fibra. Sigue así.',
      });
    }
    return arr.slice(0, 3);
  }, [efectivoPremium, sinDatos, prom, protObj, carbObj, grasaObj, fibraObj, kcalObj, score]);

  const barColor = (kcal: number): string => {
    if (kcal === 0) return theme.divider;
    const cls = clasificar(kcal, kcalObj);
    if (cls === 'ok') return theme.success;
    if (cls === 'alto') return theme.danger;
    return theme.accent;
  };

  const irAPremium = () => {
    const objLabel = OBJETIVOS[objetivo]?.label;
    Alert.alert('🥗 Nutrición real es Premium', PREMIUM_COPY.alertaNutricion(objLabel), [
      { text: 'Después', style: 'cancel' },
      { text: 'Ver Premium', onPress: () => router.push('/premium') },
    ]);
  };

  const irAExplorar = (filtro?: string) => {
    router.push({
      pathname: '/(tabs)/explore',
      params: filtro ? { filtro } : {},
    } as any);
  };

  const explainScore = () => {
    Alert.alert(
      '🎯 Score nutricional',
      'Mide qué tan cerca estás de tus metas diarias:\n\n• 40 pts — Calorías dentro de tu meta\n• 30 pts — Proteína suficiente\n• 20 pts — Fibra adecuada\n• 10 pts — Días con datos registrados\n\n85+ Excelente · 70+ Bueno · 50+ Aceptable · Menos: Mejorable',
      [{ text: 'Entendido' }],
    );
  };

  // ======================================================
  // RENDER
  // ======================================================
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={[styles.headerIcon, { backgroundColor: theme.accent + '22' }]}>
            <Sparkles size={16} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText style={[styles.title, { color: theme.text }]}>Nutrición de la semana</AppText>
            {efectivoPremium && perfil && (
              <AppText style={[styles.subtitle, { color: theme.textMuted }]}>
                {meta.emoji} {meta.label} · {diasConDatos}/7 días con datos
              </AppText>
            )}
          </View>
        </View>
        {!efectivoPremium && (
          <View style={[styles.premiumBadge, { backgroundColor: theme.accent }]}>
            <Lock size={10} color={theme.primaryText} strokeWidth={2.5} />
            <AppText style={[styles.premiumBadgeText, { color: theme.primaryText }]}>
              PREMIUM
            </AppText>
          </View>
        )}
      </View>

      {/* EMPTY STATE */}
      {sinDatos ? (
        <View style={styles.emptyBox}>
          <Info size={28} color={theme.textMuted} strokeWidth={1.8} />
          <AppText style={[styles.emptyTitle, { color: theme.text }]}>
            Aún no hay datos de esta semana
          </AppText>
          <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
            Agrega recetas a tu menú semanal para ver el análisis nutricional.
          </AppText>
          <Pressable
            onPress={() => irAExplorar()}
            style={({ pressed }) => [
              styles.emptyCta,
              { backgroundColor: theme.accent, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <AppText style={[styles.emptyCtaText, { color: theme.primaryText }]}>
              Explorar recetas
            </AppText>
            <ChevronRight size={14} color={theme.primaryText} strokeWidth={3} />
          </Pressable>
        </View>
      ) : (
        <>
          {/* INSIGHT LINE */}
          {efectivoPremium && (
            <View
              style={[
                styles.insightRow,
                {
                  backgroundColor:
                    (kcalCls === 'ok'
                      ? theme.success
                      : kcalCls === 'alto'
                      ? theme.danger
                      : theme.accent) + '14',
                  borderColor:
                    (kcalCls === 'ok'
                      ? theme.success
                      : kcalCls === 'alto'
                      ? theme.danger
                      : theme.accent) + '40',
                },
              ]}
            >
              {kcalCls === 'ok' ? (
                <CheckCircle2 size={14} color={theme.success} strokeWidth={2.5} />
              ) : kcalCls === 'alto' ? (
                <AlertTriangle size={14} color={theme.danger} strokeWidth={2.5} />
              ) : (
                <TrendingDown size={14} color={theme.accent} strokeWidth={2.5} />
              )}
              <AppText
                style={[
                  styles.insightText,
                  {
                    color:
                      kcalCls === 'ok'
                        ? theme.success
                        : kcalCls === 'alto'
                        ? theme.danger
                        : theme.accent,
                  },
                ]}
              >
                {kcalCls === 'ok'
                  ? `En meta · ${Math.round(prom.kcal)} kcal/día`
                  : kcalCls === 'alto'
                  ? `+${Math.abs(diffKcal)} kcal arriba de tu meta`
                  : `${Math.abs(diffKcal)} kcal abajo de tu meta`}
              </AppText>
            </View>
          )}

          {/* HERO KCAL */}
          <View style={styles.heroRow}>
            <View style={styles.heroLeft}>
              <AppText style={[styles.heroLabel, { color: theme.textMuted }]}>
                PROMEDIO DIARIO
              </AppText>
              <View style={styles.heroValueRow}>
                <AppText style={[styles.heroValue, { color: theme.text }]}>
                  {prom.kcal.toLocaleString('es-MX')}
                </AppText>
                <AppText style={[styles.heroUnit, { color: theme.textMuted }]}>
                  / {kcalObj.toLocaleString('es-MX')} kcal
                </AppText>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${kcalPct * 100}%`,
                      backgroundColor: barColor(prom.kcal),
                    },
                  ]}
                />
              </View>
              <View style={styles.heroTargetRow}>
                <Target size={12} color={theme.textMuted} strokeWidth={2.5} />
                <AppText style={[styles.heroTarget, { color: theme.textMuted }]}>
                  {Math.round(kcalPct * 100)}% de tu meta diaria
                </AppText>
                <View
                  style={[
                    styles.heroDiffBadge,
                    {
                      backgroundColor:
                        (kcalCls === 'ok'
                          ? theme.success
                          : kcalCls === 'alto'
                          ? theme.danger
                          : theme.accent) + '20',
                    },
                  ]}
                >
                  {diffKcal >= 0 ? (
                    <TrendingUp
                      size={10}
                      color={kcalCls === 'ok' ? theme.success : theme.danger}
                      strokeWidth={3}
                    />
                  ) : (
                    <TrendingDown
                      size={10}
                      color={kcalCls === 'ok' ? theme.success : theme.accent}
                      strokeWidth={3}
                    />
                  )}
                  <AppText
                    style={[
                      styles.heroDiffText,
                      {
                        color:
                          kcalCls === 'ok'
                            ? theme.success
                            : kcalCls === 'alto'
                            ? theme.danger
                            : theme.accent,
                      },
                    ]}
                  >
                    {diffKcal >= 0 ? '+' : ''}
                    {diffKcal}
                  </AppText>
                </View>
              </View>
            </View>

            {/* SCORE */}
            {efectivoPremium && score !== null && calidad ? (
              <Pressable onPress={explainScore} style={styles.scoreBox}>
                <View style={[styles.scoreRingOuter, { borderColor: calidad.color + '30' }]}>
                  <View
                    style={[
                      styles.scoreRing,
                      {
                        borderColor: calidad.color + '70',
                        backgroundColor: calidad.color + '15',
                      },
                    ]}
                  >
                    <AppText style={[styles.scoreValue, { color: calidad.color }]}>
                      {score}
                    </AppText>
                    <AppText style={[styles.scoreOf, { color: calidad.color }]}>/100</AppText>
                  </View>
                </View>
                <AppText style={[styles.scoreLabel, { color: calidad.color }]}>
                  {calidad.label}
                </AppText>
              </Pressable>
            ) : !efectivoPremium ? (
              <View style={[styles.scoreBox, { opacity: 0.5 }]}>
                <View style={[styles.scoreRingOuter, { borderColor: theme.divider }]}>
                  <View style={[styles.scoreRing, { borderColor: theme.divider }]}>
                    <Lock size={18} color={theme.textMuted} strokeWidth={2.5} />
                  </View>
                </View>
                <AppText style={[styles.scoreLabel, { color: theme.textMuted }]}>Score</AppText>
              </View>
            ) : null}
          </View>

          {/* MACROS */}
          <View style={styles.macrosBox}>
            <AppText style={[styles.sectionLabel, { color: theme.textMuted }]}>
              MACRONUTRIENTES
            </AppText>
            <MacroBar
              kind="prot"
              value={prom.prot}
              objetivo={protObj}
              locked={!efectivoPremium}
              theme={theme}
              styles={styles}
            />
            <MacroBar
              kind="carb"
              value={prom.carb}
              objetivo={carbObj}
              locked={!efectivoPremium}
              theme={theme}
              styles={styles}
            />
            <MacroBar
              kind="grasa"
              value={prom.grasa}
              objetivo={grasaObj}
              locked={!efectivoPremium}
              theme={theme}
              styles={styles}
            />
            <MacroBar
              kind="fibra"
              value={prom.fibra}
              objetivo={fibraObj}
              locked={!efectivoPremium}
              theme={theme}
              styles={styles}
            />
          </View>

          {/* DÍA POR DÍA */}
          {efectivoPremium && (
            <View style={styles.daysBox}>
              <View style={styles.daysHeader}>
                <AppText style={[styles.sectionLabel, { color: theme.textMuted }]}>
                  DÍA POR DÍA
                </AppText>
                {diaPico && (
                  <AppText style={[styles.daysPeak, { color: theme.textMuted }]}>
                    Pico: {diaPico.dia} · {diaPico.kcal} kcal
                  </AppText>
                )}
              </View>
              <View style={styles.chartWrap}>
                <View
                  style={[
                    styles.metaLine,
                    { bottom: 28 + (kcalObj / maxKcal) * 110 },
                  ]}
                >
                  <View style={[styles.metaLineDash, { backgroundColor: theme.accent + '80' }]} />
                </View>
                <View style={styles.barsRow}>
                  {DIAS.map((d, idx) => {
                    const kcal = nutricion.dias[d]?.kcal ?? 0;
                    const h = (kcal / maxKcal) * 110;
                    const esPico = diaPico?.dia === d;
                    return (
                      <View key={d} style={styles.barCol}>
                        <AppText
                          style={[
                            styles.barValue,
                            {
                              color: esPico ? theme.accent : theme.textMuted,
                              fontWeight: esPico ? '900' : '600',
                            },
                          ]}
                        >
                          {kcal > 0 ? kcal : ''}
                        </AppText>
                        <View
                          style={[
                            styles.bar,
                            {
                              height: Math.max(2, h),
                              backgroundColor: barColor(kcal),
                              opacity: kcal === 0 ? 0.25 : 1,
                            },
                          ]}
                        />
                        <AppText
                          style={[
                            styles.barLabel,
                            {
                              color: esPico ? theme.accent : theme.textMuted,
                              fontWeight: esPico ? '900' : '600',
                            },
                          ]}
                        >
                          {DIAS_SHORT[idx]}
                        </AppText>
                      </View>
                    );
                  })}
                </View>
              </View>
            </View>
          )}

          {/* TIPS */}
          {efectivoPremium && tips.length > 0 && (
            <View style={styles.tipsWrap}>
              <AppText style={[styles.sectionLabel, { color: theme.textMuted }]}>
                CHEF LUNA RECOMIENDA
              </AppText>
              {tips.map((t, i) => {
                const color =
                  t.kind === 'warning'
                    ? theme.accent
                    : t.kind === 'success'
                    ? theme.success
                    : theme.textMuted;
                const Icon =
                  t.kind === 'success'
                    ? CheckCircle2
                    : t.kind === 'warning'
                    ? AlertTriangle
                    : Info;
                return (
                  <View
                    key={i}
                    style={[
                      styles.tipCard,
                      { backgroundColor: color + '12', borderColor: color + '40' },
                    ]}
                  >
                    <View style={styles.tipHeader}>
                      <Icon size={14} color={color} strokeWidth={2.5} />
                      <AppText style={[styles.tipTitulo, { color }]}>{t.titulo}</AppText>
                    </View>
                    <AppText style={[styles.tipTexto, { color: theme.textMuted }]}>
                      {t.texto}
                    </AppText>
                    {t.accion && (
                      <Pressable
                        onPress={() => irAExplorar(t.filtro)}
                        style={({ pressed }) => [
                          styles.tipButton,
                          { backgroundColor: color, opacity: pressed ? 0.75 : 1 },
                        ]}
                      >
                        <AppText style={[styles.tipButtonText, { color: '#fff' }]}>
                          {t.accion}
                        </AppText>
                        <ChevronRight size={12} color="#fff" strokeWidth={3} />
                      </Pressable>
                    )}
                  </View>
                );
              })}
            </View>
          )}

          {/* CTA PREMIUM */}
          {!efectivoPremium && (
            <Pressable
              onPress={irAPremium}
              style={({ pressed }) => [
                styles.lockCta,
                { backgroundColor: theme.accent, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Lock size={14} color={theme.primaryText} strokeWidth={2.5} />
              <AppText style={[styles.lockCtaText, { color: theme.primaryText }]}>
                Desbloquear nutrición real
              </AppText>
              <ChevronRight size={14} color={theme.primaryText} strokeWidth={3} />
            </Pressable>
          )}
        </>
      )}
    </View>
  );
}

// ======================================================
// TIPOS
// ======================================================

type TipItem = {
  kind: 'warning' | 'success' | 'info';
  titulo: string;
  texto: string;
  accion?: string;
  filtro?: string;
};

// ======================================================
// MACRO BAR
// ======================================================

type MacroBarProps = {
  kind: MacroKind;
  value: number;
  objetivo: number;
  locked: boolean;
  theme: ThemeColors;
  styles: ReturnType<typeof createStyles>;
};

function MacroBar({ kind, value, objetivo, locked, theme, styles }: MacroBarProps) {
  const pct = objetivo > 0 ? Math.min(1, value / objetivo) : 0;
  const cls = clasificar(value, objetivo);
  const baseColor = MACRO_COLOR[kind];
  const statusColor =
    cls === 'ok' ? theme.success : cls === 'alto' ? theme.danger : theme.accent;
  const statusLabel = cls === 'ok' ? 'En meta' : cls === 'alto' ? 'Alto' : 'Bajo';
  const { full, short } = MACRO_LABEL[kind];

  return (
    <View style={styles.macroRow}>
      <View style={styles.macroHeader}>
        <View style={styles.macroLabelRow}>
          <View style={[styles.macroDot, { backgroundColor: baseColor }]}>
            <AppText style={styles.macroDotText}>{short}</AppText>
          </View>
          <AppText style={[styles.macroLabel, { color: theme.text }]}>{full}</AppText>
        </View>
        <View style={styles.macroRight}>
          <AppText
            style={[styles.macroValue, { color: locked ? theme.textMuted : statusColor }]}
          >
            {locked ? '—' : `${value}g`}
          </AppText>
          {!locked && (
            <AppText style={[styles.macroObj, { color: theme.textMuted }]}>
              / {objetivo}g
            </AppText>
          )}
        </View>
      </View>

      <View style={styles.macroTrack}>
        <View
          style={[
            styles.macroFill,
            {
              width: `${locked ? 0 : pct * 100}%`,
              backgroundColor: baseColor,
            },
          ]}
        />
      </View>

      {!locked && (
        <View style={styles.macroFooter}>
          <AppText style={[styles.macroPct, { color: theme.textMuted }]}>
            {Math.round(pct * 100)}% de tu meta
          </AppText>
          <View style={[styles.macroStatusPill, { backgroundColor: statusColor + '20' }]}>
            <AppText style={[styles.macroStatusText, { color: statusColor }]}>
              {statusLabel}
            </AppText>
          </View>
        </View>
      )}
    </View>
  );
}

// ======================================================
// ESTILOS
// ======================================================

function createStyles(theme: ThemeColors) {
  return StyleSheet.create({
    card: {
      borderRadius: 22,
      borderWidth: 1,
      padding: 18,
      marginVertical: 8,
    },

    // Header
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 14,
    },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
    headerIcon: {
      width: 34,
      height: 34,
      borderRadius: 17,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: { fontSize: 16, fontWeight: '800' },
    subtitle: { fontSize: 11, marginTop: 2, fontWeight: '600' },
    premiumBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    premiumBadgeText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },

    // Empty
    emptyBox: {
      alignItems: 'center',
      paddingVertical: 24,
      paddingHorizontal: 16,
      gap: 8,
    },
    emptyTitle: { fontSize: 15, fontWeight: '800', textAlign: 'center', marginTop: 4 },
    emptyText: { fontSize: 12, textAlign: 'center', lineHeight: 18 },
    emptyCta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 12,
      marginTop: 8,
    },
    emptyCtaText: { fontSize: 12, fontWeight: '800' },

    // Insight
    insightRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: 12,
      borderWidth: 1,
      marginBottom: 14,
    },
    insightText: { fontSize: 12, fontWeight: '700', flex: 1 },

    // Hero
    heroRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 18,
    },
    heroLeft: { flex: 1, marginRight: 12 },
    heroLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
    heroValueRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: 6,
      marginTop: 6,
    },
    heroValue: { fontSize: 38, fontWeight: '900', letterSpacing: -0.5 },
    heroUnit: { fontSize: 14, fontWeight: '700' },
    progressTrack: {
      height: 10,
      borderRadius: 5,
      backgroundColor: theme.divider,
      overflow: 'hidden',
      marginTop: 10,
    },
    progressFill: { height: '100%', borderRadius: 5 },
    heroTargetRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 8,
    },
    heroTarget: { fontSize: 11, fontWeight: '600', flex: 1 },
    heroDiffBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 8,
    },
    heroDiffText: { fontSize: 11, fontWeight: '800' },

    // Score
    scoreBox: { alignItems: 'center' },
    scoreRingOuter: {
      width: 76,
      height: 76,
      borderRadius: 38,
      borderWidth: 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    scoreRing: {
      width: 64,
      height: 64,
      borderRadius: 32,
      borderWidth: 3,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    scoreValue: { fontSize: 22, fontWeight: '900' },
    scoreOf: { fontSize: 10, fontWeight: '700' },
    scoreLabel: { fontSize: 11, fontWeight: '800', marginTop: 6 },

    // Section label (sin marginBottom, se maneja por contenedor)
    sectionLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },

    // Macros
    macrosBox: { marginBottom: 18, gap: 14 },
    macroRow: { gap: 6 },
    macroHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    macroLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    macroDot: {
      width: 20,
      height: 20,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    macroDotText: { fontSize: 10, fontWeight: '900', color: '#fff' },
    macroLabel: { fontSize: 13, fontWeight: '700' },
    macroRight: { flexDirection: 'row', alignItems: 'baseline', gap: 2 },
    macroValue: { fontSize: 14, fontWeight: '900' },
    macroObj: { fontSize: 11, fontWeight: '600' },
    macroTrack: {
      height: 8,
      borderRadius: 4,
      backgroundColor: theme.divider,
      overflow: 'hidden',
    },
    macroFill: { height: '100%', borderRadius: 4 },
    macroFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    macroPct: { fontSize: 10, fontWeight: '600' },
    macroStatusPill: { paddingHorizontal: 6, paddingVertical: 1, borderRadius: 6 },
    macroStatusText: { fontSize: 9, fontWeight: '800' },

    // Days chart
    daysBox: { marginBottom: 18 },
    daysHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 14,
    },
    daysPeak: { fontSize: 11, fontWeight: '700' },
    chartWrap: {
      height: 158,
      position: 'relative',
      justifyContent: 'flex-end',
    },
    metaLine: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    metaLineDash: { flex: 1, height: 1 },
    barsRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      height: 150,
      gap: 8,
    },
    barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
    barValue: { fontSize: 9, marginBottom: 3 },
    bar: { width: '75%', borderRadius: 4, minHeight: 2 },
    barLabel: { fontSize: 11, marginTop: 6 },

    // Tips
    tipsWrap: { gap: 10, marginBottom: 4 },
    tipCard: {
      padding: 12,
      borderRadius: 14,
      borderWidth: 1,
      gap: 6,
    },
    tipHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    tipTitulo: { fontSize: 13, fontWeight: '800' },
    tipTexto: { fontSize: 12, lineHeight: 17 },
    tipButton: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: 4,
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: 10,
      marginTop: 4,
    },
    tipButtonText: { fontSize: 11, fontWeight: '800' },

    // CTA premium
    lockCta: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingVertical: 12,
      borderRadius: 14,
      marginTop: 8,
    },
    lockCtaText: { fontSize: 13, fontWeight: '800' },
  });
}