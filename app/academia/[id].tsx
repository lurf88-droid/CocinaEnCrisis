// app/academia/[id].tsx
import { useMemo, useCallback } from 'react';
import {
  ScrollView,
  TouchableOpacity,
  View,
  StyleSheet,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';
import { Spacing } from '@/constants/theme';
import { useTecnicasUsuario } from '@/hooks/use-tecnicas-usuario';

import {
  obtenerLeccion,
  obtenerTrack,
  esLeccionPremium,
  calcularEstadoLeccion,
  calcularSiguienteLeccion,
  type Leccion,
} from '@/data/academia';

export default function LeccionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors: theme } = useTheme();
  const { isPremium } = usePremium();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const {
    tecnicasUsuario,
    marcarDominada,
    incrementarPractica,
  } = useTecnicasUsuario();

  const aprendidas = tecnicasUsuario?.aprendidas ?? [];
  const enProgreso = tecnicasUsuario?.enProgreso ?? {};

  const leccion = useMemo(() => obtenerLeccion(String(id)), [id]);
  const track = useMemo(
    () => (leccion ? obtenerTrack(leccion.track) : undefined),
    [leccion],
  );

  const estado = useMemo(
    () =>
      leccion
        ? calcularEstadoLeccion(leccion.id, aprendidas, enProgreso, isPremium)
        : 'bloqueada',
    [leccion, aprendidas, enProgreso, isPremium],
  );

  const siguiente = useMemo(
    () =>
      leccion
        ? calcularSiguienteLeccion(aprendidas, enProgreso, isPremium)
        : null,
    [leccion, aprendidas, enProgreso, isPremium],
  );

  const practicas = enProgreso[String(id)] ?? 0;

  const handleMarcarDominada = useCallback(() => {
    if (!leccion) return;
    marcarDominada(leccion.id);
    router.back();
  }, [leccion, marcarDominada]);

  const handlePracticar = useCallback(() => {
    if (!leccion) return;
    incrementarPractica(leccion.id);
    if (practicas + 1 >= 2) {
      marcarDominada(leccion.id);
      router.back();
    }
  }, [leccion, incrementarPractica, marcarDominada, practicas]);

  const abrirReceta = useCallback((recetaId: string) => {
    router.push({ pathname: '/receta/[id]', params: { id: recetaId } });
  }, []);

  const abrirPremium = useCallback(() => router.push('/premium'), []);

  if (!leccion) {
    return (
      <Screen style={styles.container}>
        <View style={styles.notFound}>
          <MaterialCommunityIcons
            name="alert-circle-outline"
            size={48}
            color={theme.textMuted}
          />
          <AppText style={styles.notFoundText}>Lección no encontrada</AppText>
          <TouchableOpacity
            style={styles.notFoundBtn}
            onPress={() => router.back()}
          >
            <AppText style={styles.notFoundBtnText}>Volver</AppText>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }

  // ============ GATE PREMIUM ============
  if (esLeccionPremium(leccion) && !isPremium) {
    return (
      <Screen style={styles.container}>
        <View style={styles.premiumGate}>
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

          <View style={styles.premiumGateBadge}>
            <MaterialCommunityIcons
              name="crown"
              size={14}
              color={theme.accent}
            />
            <AppText style={styles.premiumGateBadgeText}>PREMIUM</AppText>
          </View>

          <AppText style={styles.premiumGateTitle}>{leccion.nombre}</AppText>
          <AppText style={styles.premiumGateDesc}>{leccion.descripcion}</AppText>

          <View style={styles.premiumGateFeatures}>
            {[
              'Acceso a esta y 20+ lecciones premium',
              'Salsas Madre, Cocina del Mundo y Chef Avanzado',
              'Técnicas de nivel profesional',
              'Sin anuncios · sin límites',
            ].map((f, i) => (
              <View key={i} style={styles.featureRow}>
                <MaterialCommunityIcons
                  name="check-circle"
                  size={16}
                  color={theme.success}
                />
                <AppText style={styles.featureText}>{f}</AppText>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.premiumGateBtn}
            onPress={abrirPremium}
            activeOpacity={0.86}
          >
            <MaterialCommunityIcons
              name="crown"
              size={18}
              color={theme.primaryText}
            />
            <AppText style={styles.premiumGateBtnText}>
              Ver planes Premium
            </AppText>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }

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

  const esLectura = !!leccion.contenido;
  const dominada = estado === 'dominada';
  const enCurso = estado === 'en-progreso';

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
            <AppText style={styles.headerTrack}>
              {track?.icono} {track?.nombre}
            </AppText>
          </View>
          {dominada && (
            <View style={styles.doneBadge}>
              <MaterialCommunityIcons
                name="check"
                size={12}
                color={theme.primaryText}
              />
              <AppText style={styles.doneBadgeText}>DOMINADA</AppText>
            </View>
          )}
        </View>

        {/* BADGES */}
        <View style={styles.badgesRow}>
          <View
            style={[
              styles.typeBadge,
              { backgroundColor: track?.color ?? theme.accent },
            ]}
          >
            <AppText style={styles.typeBadgeText}>
              {labelTipo(leccion.tipo)}
            </AppText>
          </View>
          <View style={styles.levelBadge}>
            <AppText style={styles.levelBadgeText}>
              Nivel {leccion.nivelChef}
            </AppText>
          </View>
          {leccion.tiempoLecturaMin && (
            <View style={styles.levelBadge}>
              <MaterialCommunityIcons
                name="clock-outline"
                size={10}
                color={theme.textMuted}
              />
              <AppText style={styles.levelBadgeText}>
                {leccion.tiempoLecturaMin} min
              </AppText>
            </View>
          )}
        </View>

        {/* TÍTULO */}
        <View style={styles.titleBlock}>
          <AppText style={styles.title}>{leccion.nombre}</AppText>
          <AppText style={styles.description}>{leccion.descripcion}</AppText>
        </View>

        {/* CONTENIDO DE LECTURA */}
        {leccion.contenido && (
          <View style={styles.contentBlock}>
            <AppText style={styles.intro}>
              {leccion.contenido.introduccion}
            </AppText>

            {leccion.contenido.bloques.map((bloque, idx) => (
              <View key={idx} style={styles.bloqueCard}>
                <View style={styles.bloqueNumber}>
                  <AppText style={styles.bloqueNumberText}>{idx + 1}</AppText>
                </View>
                <View style={{ flex: 1 }}>
                  <AppText style={styles.bloqueTitle}>{bloque.titulo}</AppText>
                  <AppText style={styles.bloqueText}>{bloque.texto}</AppText>
                </View>
              </View>
            ))}

            <AppText style={styles.cierre}>{leccion.contenido.cierre}</AppText>

            {leccion.contenido.datoCurioso && (
              <View style={styles.datoCard}>
                <MaterialCommunityIcons
                  name="lightbulb-on-outline"
                  size={20}
                  color={theme.accent}
                />
                <View style={{ flex: 1 }}>
                  <AppText style={styles.datoLabel}>DATO CURIOSO</AppText>
                  <AppText style={styles.datoText}>
                    {leccion.contenido.datoCurioso}
                  </AppText>
                </View>
              </View>
            )}
          </View>
        )}

        {/* SECCIÓN PRÁCTICA */}
        {!esLectura && (
          <View style={styles.practiceBlock}>
            {leccion.senalCorrecta && (
              <View style={styles.signalCard}>
                <View style={styles.signalHeader}>
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={16}
                    color={theme.success}
                  />
                  <AppText style={styles.signalTitle}>SEÑAL DE ÉXITO</AppText>
                </View>
                <AppText style={styles.signalText}>
                  {leccion.senalCorrecta}
                </AppText>
              </View>
            )}

            {leccion.erroresComunes && leccion.erroresComunes.length > 0 && (
              <View style={styles.errorsCard}>
                <View style={styles.signalHeader}>
                  <MaterialCommunityIcons
                    name="alert-circle"
                    size={16}
                    color={theme.danger}
                  />
                  <AppText style={styles.errorsTitle}>ERRORES COMUNES</AppText>
                </View>
                {leccion.erroresComunes.map((err, i) => (
                  <View key={i} style={styles.errorRow}>
                    <AppText style={styles.errorBullet}>✗</AppText>
                    <AppText style={styles.errorText}>{err}</AppText>
                  </View>
                ))}
              </View>
            )}

            {leccion.recetasSugeridas && leccion.recetasSugeridas.length > 0 && (
              <View style={styles.recipesCard}>
                <AppText style={styles.recipesLabel}>
                  RECETAS PARA PRACTICAR
                </AppText>
                {leccion.recetasSugeridas.map((rid, i) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.recipeRow}
                    onPress={() => abrirReceta(rid)}
                    activeOpacity={0.7}
                  >
                    <MaterialCommunityIcons
                      name="silverware-fork-knife"
                      size={16}
                      color={theme.accent}
                    />
                    <AppText style={styles.recipeName}>Receta {i + 1}</AppText>
                    <MaterialCommunityIcons
                      name="arrow-right"
                      size={16}
                      color={theme.textMuted}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {!dominada && (
              <View style={styles.practiceProgress}>
                <View style={styles.practiceProgressHeader}>
                  <AppText style={styles.practiceProgressLabel}>
                    PROGRESO DE PRÁCTICA
                  </AppText>
                  <AppText style={styles.practiceProgressCount}>
                    {practicas}/2 recetas
                  </AppText>
                </View>
                <View style={styles.practiceProgressBg}>
                  <View
                    style={[
                      styles.practiceProgressFill,
                      { width: `${(practicas / 2) * 100}%` },
                    ]}
                  />
                </View>
                <AppText style={styles.practiceProgressHint}>
                  {practicas === 0
                    ? 'Cocina 2 recetas con esta técnica para dominarla.'
                    : `Te falta ${2 - practicas} receta${2 - practicas > 1 ? 's' : ''} para dominarla.`}
                </AppText>
              </View>
            )}
          </View>
        )}

        {/* BOTONES DE ACCIÓN */}
        {!dominada && (
          <View style={styles.actionBlock}>
            {esLectura ? (
              <TouchableOpacity
                style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
                onPress={handleMarcarDominada}
                activeOpacity={0.86}
              >
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={18}
                  color={theme.primaryText}
                />
                <AppText style={styles.primaryBtnText}>
                  He leído esta lección
                </AppText>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity
                  style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
                  onPress={handlePracticar}
                  activeOpacity={0.86}
                >
                  <MaterialCommunityIcons
                    name="silverware-fork-knife"
                    size={18}
                    color={theme.primaryText}
                  />
                  <AppText style={styles.primaryBtnText}>
                    He practicado esta receta
                  </AppText>
                </TouchableOpacity>

                {!enCurso && (
                  <TouchableOpacity
                    style={styles.secondaryBtn}
                    onPress={handleMarcarDominada}
                    activeOpacity={0.86}
                  >
                    <AppText style={styles.secondaryBtnText}>
                      Ya la domino, saltar
                    </AppText>
                  </TouchableOpacity>
                )}
              </>
            )}
          </View>
        )}

        {dominada && (
          <View style={styles.doneBlock}>
            <MaterialCommunityIcons
              name="check-circle"
              size={28}
              color={theme.success}
            />
            <AppText style={styles.doneTitle}>Lección dominada</AppText>
            <AppText style={styles.doneText}>
              Ya forma parte de tu formación como chef.
            </AppText>
          </View>
        )}

        {/* SIGUIENTE LECCIÓN */}
        {siguiente && siguiente.id !== leccion.id && (
          <View style={styles.nextBlock}>
            <AppText style={styles.nextLabel}>SIGUIENTE LECCIÓN</AppText>
            <TouchableOpacity
              style={styles.nextCard}
              onPress={() =>
                router.replace({
                  pathname: '/academia/[id]',
                  params: { id: siguiente.id },
                })
              }
              activeOpacity={0.86}
            >
              <View style={{ flex: 1 }}>
                <AppText style={styles.nextName}>{siguiente.nombre}</AppText>
                <AppText style={styles.nextDesc} numberOfLines={2}>
                  {siguiente.descripcion}
                </AppText>
              </View>
              <MaterialCommunityIcons
                name="arrow-right"
                size={20}
                color={theme.accent}
              />
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { flex: 1 },

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: Spacing.xl,
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
      paddingBottom: 12,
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
    headerTrack: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '800',
    },
    doneBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: theme.success,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 7,
    },
    doneBadgeText: {
      color: theme.primaryText,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.5,
    },

    badgesRow: {
      flexDirection: 'row',
      paddingHorizontal: Spacing.xl,
      gap: 8,
      marginBottom: 14,
      flexWrap: 'wrap',
    },
    typeBadge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 7,
    },
    typeBadgeText: {
      color: theme.primaryText,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.8,
    },
    levelBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 7,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    levelBadgeText: {
      color: theme.textMuted,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.5,
    },

    titleBlock: {
      paddingHorizontal: Spacing.xl,
      marginBottom: 22,
    },
    title: {
      color: theme.text,
      fontSize: 28,
      fontWeight: '900',
      lineHeight: 34,
    },
    description: {
      color: theme.textMuted,
      fontSize: 14,
      fontWeight: '700',
      lineHeight: 21,
      marginTop: 8,
    },

    contentBlock: {
      paddingHorizontal: Spacing.xl,
    },
    intro: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '700',
      lineHeight: 23,
      marginBottom: 18,
    },
    bloqueCard: {
      flexDirection: 'row',
      gap: 12,
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
      marginBottom: 10,
    },
    bloqueNumber: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    bloqueNumberText: {
      color: theme.primaryText,
      fontSize: 13,
      fontWeight: '900',
    },
    bloqueTitle: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '900',
      marginBottom: 6,
    },
    bloqueText: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '600',
      lineHeight: 20,
    },
    cierre: {
      color: theme.text,
      fontSize: 14,
      fontWeight: '800',
      lineHeight: 22,
      marginTop: 14,
      paddingLeft: 12,
      borderLeftWidth: 3,
      borderLeftColor: theme.accent,
    },
    datoCard: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 18,
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.accent,
      backgroundColor: theme.iconBg,
    },
    datoLabel: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1,
    },
    datoText: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 20,
      marginTop: 4,
    },

    practiceBlock: {
      paddingHorizontal: Spacing.xl,
      gap: 12,
    },
    signalCard: {
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.success + '40',
      backgroundColor: theme.success + '12',
    },
    errorsCard: {
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.danger + '40',
      backgroundColor: theme.danger + '12',
    },
    signalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginBottom: 8,
    },
    signalTitle: {
      color: theme.success,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1,
    },
    errorsTitle: {
      color: theme.danger,
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1,
    },
    signalText: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '700',
      lineHeight: 20,
    },
    errorRow: {
      flexDirection: 'row',
      gap: 8,
      alignItems: 'flex-start',
    },
    errorBullet: {
      color: theme.danger,
      fontSize: 12,
      fontWeight: '900',
      marginTop: 1,
    },
    errorText: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '600',
      flex: 1,
      lineHeight: 20,
    },

    recipesCard: {
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    recipesLabel: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1,
      marginBottom: 10,
    },
    recipeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 10,
    },
    recipeName: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '800',
      flex: 1,
    },

    practiceProgress: {
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    practiceProgressHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
    },
    practiceProgressLabel: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1,
    },
    practiceProgressCount: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '900',
    },
    practiceProgressBg: {
      height: 8,
      backgroundColor: theme.inputBg,
      borderRadius: 999,
      overflow: 'hidden',
    },
    practiceProgressFill: {
      height: 8,
      backgroundColor: theme.accent,
      borderRadius: 999,
    },
    practiceProgressHint: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      lineHeight: 18,
      marginTop: 10,
    },

    actionBlock: {
      paddingHorizontal: Spacing.xl,
      marginTop: 20,
      gap: 10,
    },
    primaryBtn: {
      minHeight: 54,
      borderRadius: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    primaryBtnText: {
      color: theme.primaryText,
      fontSize: 15,
      fontWeight: '900',
      letterSpacing: 0.3,
    },
    secondaryBtn: {
      minHeight: 46,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    secondaryBtnText: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '800',
    },

    doneBlock: {
      paddingHorizontal: Spacing.xl,
      marginTop: 20,
      padding: 24,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.success,
      backgroundColor: theme.success + '12',
      alignItems: 'center',
    },
    doneTitle: {
      color: theme.success,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 8,
    },
    doneText: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'center',
      marginTop: 4,
    },

    nextBlock: {
      paddingHorizontal: Spacing.xl,
      marginTop: 24,
    },
    nextLabel: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.2,
      marginBottom: 10,
    },
    nextCard: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
      gap: 12,
    },
    nextName: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '900',
    },
    nextDesc: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 3,
      lineHeight: 18,
    },

    // ===== PREMIUM GATE =====
    premiumGate: {
      flex: 1,
      paddingHorizontal: Spacing.xl,
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
      paddingBottom: 60,
      justifyContent: 'center',
    },
    premiumGateBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      alignSelf: 'flex-start',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.accent,
      backgroundColor: theme.iconBg,
      marginTop: 30,
    },
    premiumGateBadgeText: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1,
    },
    premiumGateTitle: {
      color: theme.text,
      fontSize: 28,
      fontWeight: '900',
      lineHeight: 34,
      marginTop: 16,
    },
    premiumGateDesc: {
      color: theme.textMuted,
      fontSize: 15,
      fontWeight: '700',
      lineHeight: 22,
      marginTop: 10,
    },
    premiumGateFeatures: {
      marginTop: 28,
      gap: 12,
    },
    featureRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    featureText: {
      color: theme.text,
      fontSize: 14,
      fontWeight: '700',
      flex: 1,
    },
    premiumGateBtn: {
      marginTop: 32,
      minHeight: 54,
      borderRadius: 16,
      backgroundColor: theme.accent,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    premiumGateBtnText: {
      color: theme.primaryText,
      fontSize: 15,
      fontWeight: '900',
    },

    notFound: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: Spacing.xl,
      gap: 16,
    },
    notFoundText: {
      color: theme.textMuted,
      fontSize: 15,
      fontWeight: '800',
    },
    notFoundBtn: {
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 14,
      backgroundColor: theme.accent,
    },
    notFoundBtnText: {
      color: theme.primaryText,
      fontSize: 14,
      fontWeight: '900',
    },
  });