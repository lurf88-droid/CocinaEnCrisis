// app/academia/index.tsx
import { useMemo, useState } from 'react';
import {
  ScrollView,
  TouchableOpacity,
  View,
  StyleSheet,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useIngredientes } from '@/context/IngredientesContext';
import { usePremium } from '@/context/PremiumContext';

import { TRACKS_GRATIS, LECCIONES_GRATIS_EXTRA } from '@/constants/premium';

import {
  TRACKS,
  LECCIONES,
  leccionesPorTrack,
  calcularProgresoTrack,
  calcularEstadoLeccion,
  obtenerLeccion,
  type Leccion,
  type TrackId,
} from '@/data/academia';

const ORDEN_ESTADO: Record<string, number> = {
  nueva: 0,
  'en-progreso': 1,
  dominada: 2,
  bloqueada: 3,
};

export default function AcademiaHome() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { tecnicasUsuario } = useIngredientes();
  const { isPremium } = usePremium();

  const [trackAbierto, setTrackAbierto] = useState<TrackId | null>('fundamentos');

  const aprendidas = tecnicasUsuario?.aprendidas ?? [];
  const enProgreso = tecnicasUsuario?.enProgreso ?? {};

  const total = LECCIONES.length;
  const dominadas = LECCIONES.filter((l) => aprendidas.includes(l.id)).length;
  const porcentaje = total > 0 ? Math.round((dominadas / total) * 100) : 0;

  const trackEsGratis = (trackId: TrackId) =>
    (TRACKS_GRATIS as readonly string[]).includes(trackId);

  const puedeAccederLeccion = (leccion: Leccion) => {
    if (isPremium) return true;
    if ((TRACKS_GRATIS as readonly string[]).includes(leccion.track)) {
      return true;
    }
    if ((LECCIONES_GRATIS_EXTRA as readonly string[]).includes(leccion.id)) {
      return true;
    }
    return false;
  };

  const abrirLeccion = (leccion: Leccion) => {
    if (!puedeAccederLeccion(leccion)) {
      Alert.alert(
        'Contenido Premium',
        'Esta lección es parte de Chef Luna Premium. Hazte premium para desbloquear toda la Academia.',
      );
      return;
    }
    router.push({
      pathname: '/academia/[id]',
      params: { id: leccion.id },
    });
  };

  const estadoVisual = (estado: ReturnType<typeof calcularEstadoLeccion>) => {
    switch (estado) {
      case 'dominada':
        return { icon: 'check-circle' as const, color: theme.success };
      case 'en-progreso':
        return { icon: 'progress-clock' as const, color: theme.accent };
      case 'nueva':
        return { icon: 'creation' as const, color: theme.accent };
      case 'bloqueada':
        return { icon: 'lock-outline' as const, color: theme.textMuted };
    }
  };

  return (
    <Screen style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backRow}>
          <MaterialCommunityIcons name="arrow-left" size={20} color={theme.text} />
          <AppText style={styles.backText}>Volver</AppText>
        </TouchableOpacity>

        <AppText style={styles.eyebrow}>ACADEMIA CHEF LUNA</AppText>
        <AppText style={styles.title}>Tu escuela de cocina</AppText>
        <AppText style={styles.subtitle}>
          Técnicas, historia y cultura culinaria. Aprende cocinando.
        </AppText>

        {/* Progreso general */}
        <View style={styles.progressCard}>
          <AppText style={styles.progressLabel}>LECCIONES DOMINADAS</AppText>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${porcentaje}%` }]} />
          </View>
          <View style={styles.progressRow}>
            <AppText style={styles.progressCount}>{dominadas} de {total}</AppText>
            <AppText style={styles.progressPercent}>{porcentaje}%</AppText>
          </View>
        </View>

        {/* Tracks */}
        {TRACKS.map((track) => {
          const { dominadas: d, total: t } = calcularProgresoTrack(track.id, aprendidas);
          const pct = t > 0 ? Math.round((d / t) * 100) : 0;
          const abierto = trackAbierto === track.id;
          const lecciones = leccionesPorTrack(track.id);
          const trackBloqueado = !isPremium && !trackEsGratis(track.id);

          const leccionesOrdenadas = [...lecciones].sort((a, b) => {
            const ea = calcularEstadoLeccion(a.id, aprendidas, enProgreso);
            const eb = calcularEstadoLeccion(b.id, aprendidas, enProgreso);
            return (ORDEN_ESTADO[ea] ?? 9) - (ORDEN_ESTADO[eb] ?? 9);
          });

          return (
            <View key={track.id} style={styles.trackCard}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.trackHeader}
                onPress={() => setTrackAbierto(abierto ? null : track.id)}
              >
                <View style={[styles.trackIconWrap, { backgroundColor: track.color + '22' }]}>
                  <AppText style={styles.trackIcon}>{track.icono}</AppText>
                </View>
                <View style={styles.trackInfo}>
                  <View style={styles.trackNameRow}>
                    {dominadas === 0 && track.id === 'fundamentos' && (
                      <View style={styles.startBadge}>
                        <AppText style={styles.startBadgeText}>EMPIEZA AQUÍ</AppText>
                      </View>
                    )}
                    <AppText style={styles.trackName}>{track.nombre}</AppText>
                    {trackBloqueado && (
                      <View style={styles.premiumBadge}>
                        <MaterialCommunityIcons name="lock" size={10} color={theme.primaryText} />
                        <AppText style={styles.premiumBadgeText}>PREMIUM</AppText>
                      </View>
                    )}
                  </View>
                  <AppText style={styles.trackDescription}>{track.descripcion}</AppText>
                  <View style={styles.trackProgressBar}>
                    <View
                      style={[
                        styles.trackProgressFill,
                        { width: `${pct}%`, backgroundColor: track.color },
                      ]}
                    />
                  </View>
                  <AppText style={styles.trackCount}>{d} de {t} dominadas</AppText>
                </View>
                <MaterialCommunityIcons
                  name={abierto ? 'chevron-up' : 'chevron-down'}
                  size={22}
                  color={theme.textMuted}
                />
              </TouchableOpacity>

              {abierto && (
                <View style={styles.lessonsList}>
                  {leccionesOrdenadas.map((leccion) => {
                    const estado = calcularEstadoLeccion(leccion.id, aprendidas, enProgreso);
                    const visual = estadoVisual(estado);
                    const accesible = puedeAccederLeccion(leccion);

                    const prereqNombres = leccion.prerequisitos
                      .map((p) => obtenerLeccion(p)?.nombre ?? p)
                      .join(', ');

                    return (
                      <TouchableOpacity
                        key={leccion.id}
                        activeOpacity={0.82}
                        style={styles.lessonRow}
                        onPress={() => abrirLeccion(leccion)}
                      >
                        <MaterialCommunityIcons
                          name={accesible ? visual.icon : 'lock'}
                          size={20}
                          color={accesible ? visual.color : theme.textMuted}
                        />
                        <View style={styles.lessonInfo}>
                          <AppText
                            style={[
                              styles.lessonName,
                              (!accesible || estado === 'bloqueada') && styles.lessonBlocked,
                            ]}
                          >
                            {leccion.nombre}
                          </AppText>
                          <AppText style={styles.lessonMeta}>
                            {leccion.tipo.toUpperCase()} · Nivel {leccion.nivelChef}
                          </AppText>
                          {estado === 'bloqueada' && prereqNombres.length > 0 && (
                            <AppText style={styles.lessonPrereq}>
                              Requiere: {prereqNombres}
                            </AppText>
                          )}
                        </View>
                        <MaterialCommunityIcons
                          name={accesible ? 'chevron-right' : 'lock'}
                          size={20}
                          color={theme.textMuted}
                        />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    screen: { backgroundColor: theme.background },
    container: { padding: 20, paddingBottom: 100 },

    backRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 16,
    },
    backText: { color: theme.text, fontSize: 14, fontWeight: '700' },

    eyebrow: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.5,
    },
    title: {
      color: theme.text,
      fontSize: 26,
      fontWeight: '900',
      marginTop: 4,
    },
    subtitle: {
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 19,
      marginTop: 8,
      marginBottom: 20,
    },

    progressCard: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
      marginBottom: 20,
    },
    progressLabel: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    progressTrack: {
      height: 10,
      backgroundColor: theme.inputBg,
      borderRadius: 999,
      marginTop: 10,
      overflow: 'hidden',
    },
    progressFill: {
      height: 10,
      backgroundColor: theme.accent,
      borderRadius: 999,
    },
    progressRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10,
    },
    progressCount: { color: theme.text, fontSize: 13, fontWeight: '800' },
    progressPercent: { color: theme.accent, fontSize: 14, fontWeight: '900' },

    trackCard: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      marginBottom: 12,
      overflow: 'hidden',
    },
    trackHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      gap: 12,
    },
    trackIconWrap: {
      width: 48,
      height: 48,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    trackIcon: { fontSize: 24 },
    trackInfo: { flex: 1 },
    trackNameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap',
    },
    startBadge: {
      backgroundColor: theme.accent,
      borderRadius: 6,
      paddingHorizontal: 6,
      paddingVertical: 2,
    },
    startBadgeText: {
      color: theme.primaryText,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.6,
    },
    trackName: { color: theme.text, fontSize: 15, fontWeight: '900' },
    premiumBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 3,
      backgroundColor: theme.accent,
      borderRadius: 6,
      paddingHorizontal: 5,
      paddingVertical: 2,
    },
    premiumBadgeText: {
      color: theme.primaryText,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    trackDescription: {
      color: theme.textMuted,
      fontSize: 11,
      marginTop: 2,
      lineHeight: 16,
    },
    trackProgressBar: {
      height: 5,
      backgroundColor: theme.inputBg,
      borderRadius: 999,
      marginTop: 8,
      overflow: 'hidden',
    },
    trackProgressFill: { height: 5, borderRadius: 999 },
    trackCount: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
      marginTop: 4,
    },

    lessonsList: {
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
      paddingVertical: 8,
      paddingHorizontal: 16,
    },
    lessonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      gap: 12,
    },
    lessonInfo: { flex: 1 },
    lessonName: { color: theme.text, fontSize: 14, fontWeight: '800' },
    lessonBlocked: { color: theme.textMuted },
    lessonMeta: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
      marginTop: 2,
      letterSpacing: 0.5,
    },
    lessonPrereq: {
      color: theme.textMuted,
      fontSize: 9,
      fontWeight: '600',
      marginTop: 2,
      fontStyle: 'italic',
    },
  });