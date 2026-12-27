// app/academia/index.tsx
import { useMemo, useState, useCallback } from 'react';
import {
  ScrollView,
  TouchableOpacity,
  View,
  StyleSheet,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';
import { Spacing } from '@/constants/theme';
import { useTecnicasUsuario } from '@/hooks/use-tecnicas-usuario';

import {
  TRACKS,
  esTrackPremium,
  esLeccionPremium,
  leccionesPorTrackOrdenadas,
  calcularProgresoTrack,
  calcularProgresoGlobal,
  calcularEstadoLeccion,
  getUpsellPremium,
  type Track,
  type Leccion,
} from '@/data/academia';

type Filtro = 'todos' | 'gratis' | 'premium';

export default function AcademiaScreen() {
  const { colors: theme } = useTheme();
  const { isPremium } = usePremium();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { tecnicasUsuario } = useTecnicasUsuario();
  const aprendidas = tecnicasUsuario?.aprendidas ?? [];
  const enProgreso = tecnicasUsuario?.enProgreso ?? {};

  const [filtro, setFiltro] = useState<Filtro>('todos');

  const progreso = useMemo(
    () => calcularProgresoGlobal(aprendidas, isPremium),
    [aprendidas, isPremium],
  );

  const upsellPremium = useMemo(
    () => getUpsellPremium(aprendidas),
    [aprendidas],
  );

  const tracksFiltrados = useMemo(() => {
    if (filtro === 'todos') return TRACKS;
    if (filtro === 'gratis') return TRACKS.filter((t) => !esTrackPremium(t.id));
    return TRACKS.filter((t) => esTrackPremium(t.id));
  }, [filtro]);

  const abrirLeccion = useCallback(
    (leccion: Leccion) => {
      if (esLeccionPremium(leccion) && !isPremium) {
        router.push('/premium');
        return;
      }
      router.push({ pathname: '/academia/[id]', params: { id: leccion.id } });
    },
    [isPremium],
  );

  const irAPremium = useCallback(() => router.push('/premium'), []);

  const labelTipo = (tipo: Leccion['tipo']) => {
    switch (tipo) {
      case 'corte':
        return 'CORTE';
      case 'historia':
        return 'HISTORIA';
      case 'teoria':
        return 'TEORÍA';
      case 'mundo':
        return 'MUNDO';
      default:
        return 'TÉCNICA';
    }
  };

  const getEstadoIcon = (estado: ReturnType<typeof calcularEstadoLeccion>) => {
    switch (estado) {
      case 'dominada':
        return { name: 'check-circle' as const, color: theme.success };
      case 'en-progreso':
        return { name: 'progress-clock' as const, color: theme.accent };
      case 'nueva':
        return { name: 'play-circle-outline' as const, color: theme.accent };
      case 'premium':
        return { name: 'lock' as const, color: theme.accent };
      default:
        return { name: 'lock-outline' as const, color: theme.textMuted };
    }
  };

  return (
    <Screen style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={22}
              color={theme.text}
            />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <AppText style={styles.eyebrow}>ACADEMIA</AppText>
            <AppText style={styles.title}>Tu formación como chef</AppText>
          </View>
          {isPremium && (
            <View style={styles.premiumBadge}>
              <MaterialCommunityIcons
                name="crown"
                size={12}
                color={theme.accent}
              />
              <AppText style={styles.premiumBadgeText}>PREMIUM</AppText>
            </View>
          )}
        </View>

        {/* PROGRESO GLOBAL */}
        <View style={styles.globalCard}>
          <View style={styles.globalHeader}>
            <View>
              <AppText style={styles.globalLabel}>
                {isPremium ? 'FORMACIÓN COMPLETA' : 'FORMACIÓN GRATUITA'}
              </AppText>
              <AppText style={styles.globalCount}>
                {progreso.dominadas} / {progreso.total} lecciones
              </AppText>
            </View>
            <AppText style={styles.globalPct}>{progreso.porcentaje}%</AppText>
          </View>
          <View style={styles.globalTrack}>
            <View
              style={[
                styles.globalFill,
                { width: `${progreso.porcentaje}%` },
              ]}
            />
          </View>
          {!isPremium && progreso.premiumBloqueadas > 0 && (
            <TouchableOpacity
              style={styles.unlockCta}
              onPress={irAPremium}
              activeOpacity={0.86}
            >
              <MaterialCommunityIcons
                name="lock-open-outline"
                size={14}
                color={theme.accent}
              />
              <AppText style={styles.unlockCtaText}>
                Desbloquea {progreso.premiumBloqueadas} lecciones premium
              </AppText>
              <MaterialCommunityIcons
                name="arrow-right"
                size={14}
                color={theme.accent}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* FILTRO */}
        <View style={styles.filterRow}>
          {(['todos', 'gratis', 'premium'] as Filtro[]).map((f) => {
            const active = filtro === f;
            return (
              <TouchableOpacity
                key={f}
                style={[
                  styles.filterPill,
                  {
                    borderColor: theme.cardBorder,
                    backgroundColor: theme.card,
                  },
                  active && {
                    borderColor: theme.accent,
                    backgroundColor: theme.iconBg,
                  },
                ]}
                onPress={() => setFiltro(f)}
                activeOpacity={0.8}
              >
                <AppText
                  style={[
                    styles.filterPillText,
                    { color: active ? theme.accent : theme.textMuted },
                  ]}
                >
                  {f === 'todos' ? 'Todos' : f === 'gratis' ? 'Gratis' : 'Premium'}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* TRACKS */}
        {tracksFiltrados.map((track) => (
          <TrackSection
            key={track.id}
            track={track}
            aprendidas={aprendidas}
            enProgreso={enProgreso}
            isPremium={isPremium}
            theme={theme}
            styles={styles}
            abrirLeccion={abrirLeccion}
            irAPremium={irAPremium}
            labelTipo={labelTipo}
            getEstadoIcon={getEstadoIcon}
          />
        ))}

        {/* UPSELL FINAL */}
        {!isPremium && upsellPremium.length > 0 && (
          <View style={styles.finalUpsell}>
            <MaterialCommunityIcons
              name="crown-outline"
              size={28}
              color={theme.accent}
            />
            <AppText style={styles.finalUpsellTitle}>Sé un chef de verdad</AppText>
            <AppText style={styles.finalUpsellSub}>
              Acceso completo a Salsas Madre, Cocina del Mundo y Chef Avanzado.
              Formación profesional sin límites.
            </AppText>
            <TouchableOpacity
              style={styles.finalUpsellBtn}
              onPress={irAPremium}
              activeOpacity={0.86}
            >
              <MaterialCommunityIcons
                name="crown"
                size={16}
                color={theme.primaryText}
              />
              <AppText style={styles.finalUpsellBtnText}>
                Ver planes Premium
              </AppText>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

// ============ TRACK SECTION ============

interface TrackSectionProps {
  track: Track;
  aprendidas: string[];
  enProgreso: Record<string, number>;
  isPremium: boolean;
  theme: ThemeColors;
  styles: ReturnType<typeof createStyles>;
  abrirLeccion: (l: Leccion) => void;
  irAPremium: () => void;
  labelTipo: (t: Leccion['tipo']) => string;
  getEstadoIcon: (e: ReturnType<typeof calcularEstadoLeccion>) => {
    name: any;
    color: string;
  };
}

function TrackSection({
  track,
  aprendidas,
  enProgreso,
  isPremium,
  theme,
  styles,
  abrirLeccion,
  irAPremium,
  labelTipo,
  getEstadoIcon,
}: TrackSectionProps) {
  const lecciones = useMemo(
    () => leccionesPorTrackOrdenadas(track.id),
    [track.id],
  );
  const progreso = useMemo(
    () => calcularProgresoTrack(track.id, aprendidas),
    [track.id, aprendidas],
  );
  const trackPremium = esTrackPremium(track.id);
  const locked = trackPremium && !isPremium;

  return (
    <View style={styles.trackSection}>
      {/* HEADER TRACK */}
      <View style={styles.trackHeader}>
        <View style={styles.trackHeaderLeft}>
          <AppText style={styles.trackIcon}>{track.icono}</AppText>
          <View style={{ flex: 1 }}>
            <View style={styles.trackTitleRow}>
              <AppText style={styles.trackName}>{track.nombre}</AppText>
              {trackPremium && (
                <View style={styles.premiumTag}>
                  <MaterialCommunityIcons
                    name="crown"
                    size={10}
                    color={theme.accent}
                  />
                  <AppText style={styles.premiumTagText}>PREMIUM</AppText>
                </View>
              )}
            </View>
            <AppText style={styles.trackDesc}>{track.descripcion}</AppText>
          </View>
        </View>
        {!locked && (
          <AppText style={styles.trackCount}>
            {progreso.dominadas}/{progreso.total}
          </AppText>
        )}
      </View>

      {/* PROGRESS BAR */}
      {!locked && (
        <View style={styles.trackBarBg}>
          <View
            style={[
              styles.trackBarFill,
              { width: `${progreso.porcentaje}%`, backgroundColor: track.color },
            ]}
          />
        </View>
      )}

      {/* LECCIONES */}
      <View style={styles.lessonList}>
        {lecciones.map((leccion) => {
          const estado = calcularEstadoLeccion(
            leccion.id,
            aprendidas,
            enProgreso,
            isPremium,
          );
          const icon = getEstadoIcon(estado);
          const isLocked = estado === 'premium' || estado === 'bloqueada';
          const count = enProgreso[leccion.id] ?? 0;

          return (
            <TouchableOpacity
              key={leccion.id}
              style={[
                styles.lessonRow,
                { borderBottomColor: theme.divider },
                isLocked && { opacity: 0.7 },
              ]}
              onPress={() => abrirLeccion(leccion)}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name={icon.name}
                size={20}
                color={icon.color}
              />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <AppText
                  style={[
                    styles.lessonName,
                    { color: isLocked ? theme.textMuted : theme.text },
                  ]}
                  numberOfLines={1}
                >
                  {leccion.nombre}
                </AppText>
                <View style={styles.lessonMeta}>
                  <AppText style={styles.lessonType}>
                    {labelTipo(leccion.tipo)}
                  </AppText>
                  {estado === 'en-progreso' && (
                    <AppText style={styles.lessonProgress}>
                      · {count}/2 recetas
                    </AppText>
                  )}
                  {estado === 'premium' && (
                    <AppText style={styles.lessonLockedHint}>
                      · Desbloquea con Premium
                    </AppText>
                  )}
                  {estado === 'bloqueada' &&
                    leccion.prerequisitos.length > 0 && (
                      <AppText style={styles.lessonLockedHint}>
                        · Primero domina {leccion.prerequisitos.length} técnica
                        {leccion.prerequisitos.length > 1 ? 's' : ''}
                      </AppText>
                    )}
                </View>
              </View>
              {leccion.tiempoLecturaMin && !isLocked && (
                <AppText style={styles.lessonTime}>
                  {leccion.tiempoLecturaMin} min
                </AppText>
              )}
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={theme.textMuted}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* CTA upsell si el track está locked */}
      {locked && (
        <TouchableOpacity
          style={styles.trackLockedCta}
          onPress={irAPremium}
          activeOpacity={0.86}
        >
          <MaterialCommunityIcons
            name="lock-open-outline"
            size={16}
            color={theme.accent}
          />
          <AppText style={styles.trackLockedCtaText}>
            Desbloquear {lecciones.length} lecciones de {track.nombre}
          </AppText>
          <MaterialCommunityIcons
            name="arrow-right"
            size={16}
            color={theme.accent}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { flex: 1 },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: Spacing.xl,
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
      gap: 12,
    },
    backBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    eyebrow: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.8,
    },
    title: {
      color: theme.text,
      fontSize: 24,
      fontWeight: '900',
      marginTop: 3,
    },
    premiumBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.accent,
      backgroundColor: theme.iconBg,
    },
    premiumBadgeText: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.8,
    },

    globalCard: {
      marginHorizontal: Spacing.xl,
      marginBottom: 16,
      padding: 18,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    globalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    globalLabel: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    globalCount: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '900',
      marginTop: 4,
    },
    globalPct: {
      color: theme.accent,
      fontSize: 26,
      fontWeight: '900',
    },
    globalTrack: {
      height: 10,
      backgroundColor: theme.inputBg,
      borderRadius: 999,
      marginTop: 12,
      overflow: 'hidden',
    },
    globalFill: {
      height: 10,
      backgroundColor: theme.accent,
      borderRadius: 999,
    },
    unlockCta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
    },
    unlockCtaText: {
      color: theme.accent,
      fontSize: 12,
      fontWeight: '900',
      flex: 1,
    },

    filterRow: {
      flexDirection: 'row',
      paddingHorizontal: Spacing.xl,
      gap: 8,
      marginBottom: 18,
    },
    filterPill: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 999,
      borderWidth: 1,
    },
    filterPillText: {
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 0.3,
    },

    trackSection: {
      marginHorizontal: Spacing.xl,
      marginBottom: 16,
      padding: 16,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    trackHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    trackHeaderLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      gap: 12,
    },
    trackIcon: { fontSize: 26 },
    trackTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
    },
    trackName: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '900',
    },
    trackDesc: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 3,
    },
    premiumTag: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: theme.accent,
    },
    premiumTagText: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    trackCount: {
      color: theme.accent,
      fontSize: 13,
      fontWeight: '900',
    },
    trackBarBg: {
      height: 6,
      backgroundColor: theme.inputBg,
      borderRadius: 999,
      overflow: 'hidden',
      marginBottom: 12,
    },
    trackBarFill: { height: 6, borderRadius: 999 },

    lessonList: { gap: 0 },
    lessonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 14,
      borderBottomWidth: StyleSheet.hairlineWidth,
    },
    lessonName: {
      fontSize: 14,
      fontWeight: '800',
    },
    lessonMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginTop: 3,
      flexWrap: 'wrap',
    },
    lessonType: {
      color: theme.textMuted,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    lessonProgress: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '800',
    },
    lessonLockedHint: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
    },
    lessonTime: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
      marginRight: 6,
    },

    trackLockedCta: {
      marginTop: 14,
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.accent,
      backgroundColor: theme.iconBg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
    },
    trackLockedCtaText: {
      color: theme.accent,
      fontSize: 12,
      fontWeight: '900',
    },

    finalUpsell: {
      marginHorizontal: Spacing.xl,
      marginTop: 8,
      marginBottom: 20,
      padding: 24,
      borderRadius: 24,
      borderWidth: 2,
      borderColor: theme.accent,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
    },
    finalUpsellTitle: {
      color: theme.text,
      fontSize: 20,
      fontWeight: '900',
      marginTop: 12,
      textAlign: 'center',
    },
    finalUpsellSub: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 20,
      textAlign: 'center',
      marginTop: 8,
    },
    finalUpsellBtn: {
      marginTop: 18,
      paddingVertical: 14,
      paddingHorizontal: 28,
      borderRadius: 16,
      backgroundColor: theme.accent,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    finalUpsellBtnText: {
      color: theme.primaryText,
      fontSize: 14,
      fontWeight: '900',
    },
  });