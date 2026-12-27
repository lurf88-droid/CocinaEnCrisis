// components/chef/MiAcademiaSection.tsx
import { useMemo } from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { useTheme } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';

import {
  TRACKS,
  esTrackPremium,
  esLeccionPremium,
  calcularProgresoTrack,
  calcularProgresoGlobal,
  calcularSiguienteLeccion,
  getUpsellPremium,
  type Leccion,
} from '@/data/academia';

type TecnicasUsuario = {
  aprendidas: string[];
  enProgreso: Record<string, number>;
};

type Props = {
  tecnicasUsuario: TecnicasUsuario;
};

export function MiAcademiaSection({ tecnicasUsuario }: Props) {
  const { colors: theme } = useTheme();
  const { isPremium } = usePremium();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const aprendidas = tecnicasUsuario?.aprendidas ?? [];
  const enProgreso = tecnicasUsuario?.enProgreso ?? {};

  const progreso = useMemo(
    () => calcularProgresoGlobal(aprendidas, isPremium),
    [aprendidas, isPremium],
  );

  const siguiente = useMemo(
    () => calcularSiguienteLeccion(aprendidas, enProgreso, isPremium),
    [aprendidas, enProgreso, isPremium],
  );

  const upsellPremium = useMemo(
    () => getUpsellPremium(aprendidas),
    [aprendidas],
  );

  const mostrarUpsell =
    !isPremium && siguiente === null && upsellPremium.length > 0;

  const abrirLeccion = (leccion: Leccion) => {
    if (esLeccionPremium(leccion) && !isPremium) {
      router.push('/premium');
      return;
    }
    if (leccion.recetasSugeridas && leccion.recetasSugeridas.length > 0) {
      router.push({
        pathname: '/receta/[id]',
        params: { id: leccion.recetasSugeridas[0] },
      });
    } else {
      router.push({
        pathname: '/academia/[id]',
        params: { id: leccion.id },
      });
    }
  };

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

  return (
    <View style={styles.section}>
      {/* HEADER */}
      <View style={styles.headerRow}>
        <View style={styles.flexOne}>
          <AppText style={styles.eyebrow}>MI ACADEMIA</AppText>
          <AppText style={styles.title}>Tu escuela de cocina</AppText>
        </View>
        <View style={styles.badge}>
          <AppText style={styles.badgeText}>
            {progreso.dominadas}/{progreso.total}
          </AppText>
        </View>
      </View>

      {/* PROGRESO GLOBAL */}
      <View style={styles.progressCard}>
        <AppText style={styles.progressLabel}>
          {isPremium ? 'FORMACIÓN COMPLETA' : 'FORMACIÓN GRATUITA'}
        </AppText>
        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${progreso.porcentaje}%` }]}
          />
        </View>
        <AppText style={styles.progressHint}>
          {progreso.porcentaje >= 100
            ? 'Academia completada. Ahora a cocinar.'
            : isPremium
              ? `Llevas ${progreso.porcentaje}% de tu formación completa.`
              : `Llevas ${progreso.porcentaje}% de la formación gratuita.`}
        </AppText>

        {!isPremium && progreso.premiumBloqueadas > 0 && (
          <View style={styles.premiumTeaser}>
            <MaterialCommunityIcons
              name="lock-outline"
              size={14}
              color={theme.accent}
            />
            <AppText style={styles.premiumTeaserText}>
              +{progreso.premiumBloqueadas} lecciones premium por desbloquear
            </AppText>
          </View>
        )}
      </View>

      {/* TRACKS */}
      <View style={styles.tracks}>
        {TRACKS.map((track) => {
          const {
            dominadas: d,
            total: t,
            porcentaje: pct,
          } = calcularProgresoTrack(track.id, aprendidas);
          const locked = esTrackPremium(track.id) && !isPremium;

          return (
            <View key={track.id} style={styles.trackRow}>
              <AppText style={styles.trackIcon}>{track.icono}</AppText>
              <View style={styles.trackInfo}>
                <View style={styles.trackNameRow}>
                  <AppText style={styles.trackName}>{track.nombre}</AppText>
                  {locked && (
                    <MaterialCommunityIcons
                      name="lock"
                      size={12}
                      color={theme.accent}
                    />
                  )}
                </View>
                {locked ? (
                  <AppText style={styles.trackLockedHint}>
                    Desbloquea con Premium
                  </AppText>
                ) : (
                  <View style={styles.trackProgress}>
                    <View
                      style={[
                        styles.trackFill,
                        { width: `${pct}%`, backgroundColor: track.color },
                      ]}
                    />
                  </View>
                )}
              </View>
              <AppText
                style={[styles.trackCount, locked && { color: theme.accent }]}
              >
                {locked ? `🔒 ${t}` : `${d}/${t}`}
              </AppText>
            </View>
          );
        })}
      </View>

      {/* SIGUIENTE LECCIÓN */}
      {siguiente && (
        <View style={styles.nextCard}>
          <View style={styles.nextBadge}>
            <AppText style={styles.nextBadgeText}>
              {labelTipo(siguiente.tipo)}
            </AppText>
          </View>
          <AppText style={styles.nextName}>{siguiente.nombre}</AppText>
          <AppText style={styles.nextDescription}>{siguiente.descripcion}</AppText>

          {(() => {
            const count = enProgreso[siguiente.id] ?? 0;
            if (count > 0) {
              return (
                <View style={styles.nextProgressRow}>
                  <MaterialCommunityIcons
                    name="progress-clock"
                    size={14}
                    color={theme.accent}
                  />
                  <AppText style={styles.nextProgressText}>
                    {count}/2 recetas — te falta {2 - count} para dominarla
                  </AppText>
                </View>
              );
            }
            return null;
          })()}

          <TouchableOpacity
            activeOpacity={0.86}
            style={styles.nextButton}
            onPress={() => abrirLeccion(siguiente)}
          >
            <MaterialCommunityIcons
              name="book-open-page-variant-outline"
              size={16}
              color={theme.accent}
            />
            <AppText style={styles.nextButtonText}>
              {siguiente.recetasSugeridas && siguiente.recetasSugeridas.length > 0
                ? 'Practicar con una receta'
                : 'Abrir lección'}
            </AppText>
            <MaterialCommunityIcons
              name="arrow-right"
              size={15}
              color={theme.accent}
            />
          </TouchableOpacity>
        </View>
      )}

      {/* UPSELL PREMIUM */}
      {mostrarUpsell && (
        <View style={styles.upsellCard}>
          <View style={styles.upsellHeader}>
            <MaterialCommunityIcons
              name="crown-outline"
              size={20}
              color={theme.accent}
            />
            <AppText style={styles.upsellTitle}>Completaste lo gratis</AppText>
          </View>
          <AppText style={styles.upsellSubtitle}>
            Desbloquea la formación completa como chef profesional:
          </AppText>

          <View style={styles.upsellList}>
            {upsellPremium.map((l) => (
              <View key={l.id} style={styles.upsellRow}>
                <MaterialCommunityIcons
                  name="lock-outline"
                  size={13}
                  color={theme.accent}
                />
                <AppText style={styles.upsellRowText} numberOfLines={1}>
                  {l.nombre}
                </AppText>
              </View>
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.86}
            style={styles.upsellButton}
            onPress={() => router.push('/premium')}
          >
            <MaterialCommunityIcons
              name="crown"
              size={16}
              color={theme.primaryText}
            />
            <AppText style={styles.upsellButtonText}>Ver Premium</AppText>
          </TouchableOpacity>
        </View>
      )}

      {/* BOTÓN VER TODA LA ACADEMIA */}
      <TouchableOpacity
        activeOpacity={0.82}
        style={styles.allButton}
        onPress={() => router.push('/academia')}
      >
        <MaterialCommunityIcons
          name="school-outline"
          size={18}
          color={theme.accent}
        />
        <AppText style={styles.allButtonText}>
          {progreso.total - progreso.dominadas > 0
            ? `Ver las ${progreso.total - progreso.dominadas} lecciones restantes`
            : 'Ver toda la Academia'}
        </AppText>
        <MaterialCommunityIcons
          name="arrow-right"
          size={16}
          color={theme.accent}
        />
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    section: { marginTop: 27 },
    flexOne: { flex: 1 },

    headerRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 13,
    },
    eyebrow: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.5,
    },
    title: {
      color: theme.text,
      fontSize: 21,
      fontWeight: '900',
      marginTop: 3,
    },
    badge: {
      minWidth: 48,
      height: 42,
      borderRadius: 13,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 8,
    },
    badgeText: { color: theme.accent, fontSize: 12, fontWeight: '900' },

    progressCard: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 16,
      marginBottom: 14,
    },
    progressLabel: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    progressTrack: {
      height: 8,
      backgroundColor: theme.inputBg,
      borderRadius: 999,
      marginTop: 10,
      overflow: 'hidden',
    },
    progressFill: {
      height: 8,
      backgroundColor: theme.accent,
      borderRadius: 999,
    },
    progressHint: {
      color: theme.textMuted,
      fontSize: 12,
      lineHeight: 18,
      marginTop: 10,
      fontWeight: '700',
    },
    premiumTeaser: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 10,
      paddingTop: 10,
      borderTopWidth: 1,
      borderTopColor: theme.cardBorder,
    },
    premiumTeaserText: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '800',
    },

    tracks: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 14,
      marginBottom: 14,
      gap: 10,
    },
    trackRow: { flexDirection: 'row', alignItems: 'center' },
    trackIcon: { fontSize: 20, width: 30 },
    trackInfo: { flex: 1, marginRight: 10 },
    trackNameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    trackName: { color: theme.text, fontSize: 13, fontWeight: '800' },
    trackLockedHint: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '800',
      marginTop: 5,
    },
    trackProgress: {
      height: 5,
      backgroundColor: theme.inputBg,
      borderRadius: 999,
      marginTop: 5,
      overflow: 'hidden',
    },
    trackFill: { height: 5, borderRadius: 999 },
    trackCount: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '900',
      width: 52,
      textAlign: 'right',
    },

    nextCard: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 18,
    },
    nextBadge: {
      alignSelf: 'flex-start',
      backgroundColor: theme.accent,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 7,
      marginBottom: 10,
    },
    nextBadgeText: {
      color: theme.primaryText,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.8,
    },
    nextName: {
      color: theme.text,
      fontSize: 17,
      fontWeight: '900',
      marginBottom: 4,
    },
    nextDescription: {
      color: theme.textMuted,
      fontSize: 12,
      lineHeight: 18,
    },
    nextProgressRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 10,
    },
    nextProgressText: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '800',
    },
    nextButton: {
      marginTop: 14,
      minHeight: 44,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.inputBg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
    },
    nextButtonText: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '900',
    },

    upsellCard: {
      marginTop: 14,
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.accent,
      padding: 18,
    },
    upsellHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8,
    },
    upsellTitle: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '900',
    },
    upsellSubtitle: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      lineHeight: 18,
    },
    upsellList: { marginTop: 12, gap: 8 },
    upsellRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    upsellRowText: {
      color: theme.text,
      fontSize: 12,
      fontWeight: '700',
      flex: 1,
    },
    upsellButton: {
      marginTop: 14,
      minHeight: 46,
      borderRadius: 14,
      backgroundColor: theme.accent,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    upsellButtonText: {
      color: theme.primaryText,
      fontSize: 13,
      fontWeight: '900',
    },

    allButton: {
      marginTop: 14,
      minHeight: 44,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.inputBg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
    },
    allButtonText: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '900',
    },
  });