// app/(tabs)/chef.tsx
import { useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';

import { ChefDashboard } from '@/components/chef/ChefDashboard';
import { ChefRecommendationCard } from '@/components/chef/ChefRecommendationCard';
import { ChefWelcomeCard } from '@/components/chef/ChefWelcomeCard';
import { MiAcademiaSection } from '@/components/chef/MiAcademiaSection';
import { AlternativeRecipeCard } from '@/components/home/AlternativeRecipeCard';

import { obtenerMensajeRecetaChef } from '@/utils/chefRecipeMessages';
import { obtenerMensajeMemoriaChef } from '@/utils/chefMemory';
import { aplicarPreferenciasAlimenticias } from '@/utils/preferenciasAlimenticias';

import {
  obtenerTecnica,
  calcularEstadoTecnica,
  type EstadoTecnica,
} from '@/data/tecnicas';

import {
  RECETAS,
  RECETAS_POR_ID,
  normalizarIngrediente,
} from '@/data/recetas';

import { useIngredientes } from '@/context/IngredientesContext';
import { useUserPreferences } from '@/context/UserPreferencesContext';
import { useTheme } from '@/context/ThemeContext';
import { useCiudad } from '@/hooks/use-ciudad';
import { useChefMode } from '@/context/ChefModeContext';

import { ChefEngine } from '@/services/chef-engine';
import type { ChefMode } from '@/utils/chefMode';

const ROUTES = {
  despensa: '/(tabs)/despensa',
  explore: '/(tabs)/explore',
  scanner: '/scanner',
  receta: '/receta/[id]',
  cooking: '/cooking/[id]',
} as const;

const MODOS_COMPACTOS: {
  id: ChefMode;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}[] = [
  { id: 'crisis', label: 'Crisis', icon: 'fire' },
  { id: 'ahorro', label: 'Ahorro', icon: 'piggy-bank-outline' },
  { id: 'rapido', label: 'Rápido', icon: 'clock-fast' },
  { id: 'antojo', label: 'Antojo', icon: 'heart-outline' },
];

function estadoVisual(estado: EstadoTecnica, theme: any) {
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
}

function getModeIcon(
  modo: ChefMode,
): keyof typeof MaterialCommunityIcons.glyphMap {
  switch (modo) {
    case 'crisis':
      return 'fire';
    case 'ahorro':
      return 'piggy-bank-outline';
    case 'rapido':
      return 'clock-fast';
    case 'antojo':
      return 'heart-outline';
    default: {
      if (typeof __DEV__ !== 'undefined' && __DEV__) {
        console.warn(`[Chef] Modo sin icono definido: ${String(modo)}`);
      }
      return 'heart-outline';
    }
  }
}

function hasLearningContent(receta: {
  aprendizajes?: string[];
  tecnicas?: string[];
  tip?: string;
  trucoChef?: string;
  nivelChef?: number;
}): boolean {
  return Boolean(
    (receta.aprendizajes?.length ?? 0) > 0 ||
      (receta.tecnicas?.length ?? 0) > 0 ||
      receta.tip ||
      receta.trucoChef ||
      receta.nivelChef,
  );
}

export default function ChefScreen() {
  
  const {
    ingredientes,
    presupuesto,
    historial,
    tecnicasUsuario,
    agregarIngrediente,
  } = useIngredientes();
  const { buscarRecetas, cargando: cargandoPrecios } = useCiudad();
  const { colors: theme } = useTheme();
  const {
    preferences,
    isLoaded: preferencesLoaded,
  } = useUserPreferences();
  const styles = useMemo(() => createStyles(theme), [theme]);

  // 🆕 Modo compartido con Home
  const { modo, setModo } = useChefMode();

  const nombreUsuario = (preferences.nombreUsuario ?? '').trim() || 'Chef';
  const tieneIngredientes = ingredientes.length > 0;

  const resultados = useMemo(() => {
    if (!preferencesLoaded || cargandoPrecios) return [];
    if (!tieneIngredientes) return [];
    const recetas = buscarRecetas(ingredientes, presupuesto);
    return aplicarPreferenciasAlimenticias(recetas, preferences);
  }, [
    preferencesLoaded,
    cargandoPrecios,
    tieneIngredientes,
    ingredientes,
    presupuesto,
    buscarRecetas,
    preferences,
  ]);
const ultimaRecetaId = historial[0];

const resultadosFiltrados = useMemo(() => {
  if (!ultimaRecetaId) return resultados;
  const filtrados = resultados.filter(r => r.id !== ultimaRecetaId);
  return filtrados.length > 0 ? filtrados : resultados;
}, [resultados, ultimaRecetaId]);

const dashboard = useMemo(() => {
  const d = ChefEngine.dashboard({
    resultados: resultadosFiltrados, 
    presupuesto,
    modo,
  });
  
  return d;
}, [resultadosFiltrados, presupuesto, modo]); 

const recomendacion = dashboard.recomendacionPrincipal;
  const recetaRecomendada = recomendacion?.receta ?? dashboard.mejorReceta;

  const alternativas = dashboard.alternativas ?? [];
  const desbloqueo = dashboard.desbloqueo ?? null;
  const razonesChef = dashboard.razonesChef ?? [];

  const compraSugerida = useMemo(() => {
    if (!desbloqueo) return null;
    const cantidad = desbloqueo.recetasDesbloqueadas ?? desbloqueo.cantidad ?? 0;
    return {
      ingrediente: desbloqueo.ingrediente,
      cantidad,
      recetasNuevas: desbloqueo.recetasNuevas,
      costo: desbloqueo.costo,
      razon: desbloqueo.razon,
      mensajeChef: desbloqueo.mensajeChef,
    };
  }, [desbloqueo]);

  const mensajeReceta = useMemo(
    () =>
      recetaRecomendada ? obtenerMensajeRecetaChef(recetaRecomendada) : '',
    [recetaRecomendada],
  );

  const tieneAprendizaje = useMemo(
    () => (recetaRecomendada ? hasLearningContent(recetaRecomendada) : false),
    [recetaRecomendada],
  );

  const mensajeMemoria = useMemo(
    () => obtenerMensajeMemoriaChef(historial),
    [historial],
  );

  const recetasListas = dashboard.recetasListas?.length ?? 0;
  const recetasCrisis = dashboard.recetasCrisis?.length ?? 0;

  const confianza = Math.max(
    0,
    Math.min(100, recetaRecomendada?.compatibilidad ?? 0),
  );

  const irADespensa = useCallback(() => {
    router.push(ROUTES.despensa);
  }, []);

  const irAScanner = useCallback(() => {
    router.push(ROUTES.scanner);
  }, []);

  const abrirReceta = useCallback((id: string) => {
    router.push({ pathname: ROUTES.receta, params: { id } });
  }, []);

  const prepararReceta = useCallback(() => {
    if (!recetaRecomendada) return;
    const params: { id: string; costo?: string } = {
      id: recetaRecomendada.id,
    };
    if (typeof recetaRecomendada.costoTotal === 'number') {
      params.costo = String(recetaRecomendada.costoTotal);
    }
    router.push({ pathname: ROUTES.cooking, params });
  }, [recetaRecomendada]);

  const abrirOportunidad = useCallback(() => {
    if (!desbloqueo?.ingrediente) {
      Alert.alert(
        'Sin oportunidad',
        'No hay una compra sugerida en este momento.',
      );
      return;
    }

    agregarIngrediente(desbloqueo.ingrediente);

    const idObjetivo = desbloqueo.recetasNuevas?.[0];

    if (!idObjetivo) {
      Alert.alert(
        'Ingrediente agregado',
        `Se agregó ${desbloqueo.ingrediente} a tu despensa, pero no hay receta desbloqueada asociada.`,
      );
      return;
    }

    let recetaOportunidad =
      RECETAS_POR_ID.get(idObjetivo) ??
      resultados.find((r) => r.id === idObjetivo) ??
      null;

    if (!recetaOportunidad) {
      const norm = normalizarIngrediente(idObjetivo);
      recetaOportunidad =
        resultados.find(
          (r) => r?.titulo && normalizarIngrediente(r.titulo) === norm,
        ) ??
        RECETAS.find((r) => normalizarIngrediente(r.titulo) === norm) ??
        null;
    }

    if (!recetaOportunidad) {
      Alert.alert(
        'Receta no disponible',
        `Se agregó ${desbloqueo.ingrediente} a tu despensa, pero no pude abrir la receta desbloqueada.`,
      );
      return;
    }

    router.push({
      pathname: ROUTES.receta,
      params: {
        id: recetaOportunidad.id,
        modo: 'oportunidad',
        ingrediente: desbloqueo.ingrediente,
      },
    });
  }, [desbloqueo, resultados, agregarIngrediente]);

  // ⏳ Esperar a que carguen preferencias + precios
  if (!preferencesLoaded || cargandoPrecios) {
    return (
      <Screen style={styles.screen}>
        <View style={styles.loaderWrap}>
          <ActivityIndicator size="large" color={theme.accent} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* HERO */}
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={styles.heroAvatarWrap}>
              <Image
                source={require('@/assets/images/chef-avatar.png')}
                style={styles.heroAvatar}
              />
            </View>

            <View style={styles.heroIdentity}>
              <AppText style={styles.heroEyebrow}>
                CHEF LUNA · ACADEMIA
              </AppText>
              <AppText style={styles.heroTitle}>
                Tu cocina, mi decisión
              </AppText>
            </View>

            <View style={styles.heroStatus}>
              <View style={styles.statusDot} />
              <AppText style={styles.statusText}>ACTIVA</AppText>
            </View>
          </View>

          <AppText style={styles.heroDescription}>
            Decido qué cocinas y te enseño una técnica nueva en cada receta.
          </AppText>

          <View style={styles.heroStats}>
            <HeroStat
              value={`${ingredientes.length}`}
              label="INGREDIENTES"
              styles={styles}
            />
            <View style={styles.heroDivider} />
            <HeroStat
              value={`${recetasListas}`}
              label="LISTAS"
              styles={styles}
            />
            <View style={styles.heroDivider} />
            <HeroStat
              value={`${tecnicasUsuario.aprendidas.length}`}
              label="TÉCNICAS"
              styles={styles}
            />
          </View>
        </View>

        {/* ⭐ ESCANEAR COMPRA */}
        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.scanButton}
          onPress={irAScanner}
          accessibilityRole="button"
          accessibilityLabel="Escanear compra con la cámara"
        >
          <View style={styles.scanIconWrap}>
            <MaterialCommunityIcons
              name="barcode-scan"
              size={20}
              color={theme.accent}
            />
          </View>
          <View style={styles.scanTextWrap}>
            <AppText style={styles.scanTitle}>Escanear compra</AppText>
            <AppText style={styles.scanSubtitle}>
              Barcode o ticket · actualiza tu despensa
            </AppText>
          </View>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color={theme.accent}
          />
        </TouchableOpacity>

        {/* SALUDO */}
        <View style={styles.sectionSpacing}>
          <ChefWelcomeCard nombre={nombreUsuario} mensaje={mensajeMemoria} />
        </View>

        {/* MODO PILLS */}
        {tieneIngredientes && (
          <View style={styles.modeSection}>
            <View style={styles.modeHeader}>
              <AppText style={styles.modeEyebrow}>
                CÓMO QUIERES QUE DECIDA
              </AppText>
              <View style={styles.modeBadge}>
                <MaterialCommunityIcons
                  name={getModeIcon(modo)}
                  size={14}
                  color={theme.accent}
                />
                <AppText style={styles.modeBadgeText}>
                  {modo.toUpperCase()}
                </AppText>
              </View>
            </View>

            <View style={styles.modePills}>
              {MODOS_COMPACTOS.map((m) => {
                const activo = modo === m.id;
                return (
                  <TouchableOpacity
                    key={m.id}
                    activeOpacity={0.8}
                    onPress={() => setModo(m.id)}
                    style={[
                      styles.modePill,
                      {
                        backgroundColor: activo ? theme.accent : theme.card,
                        borderColor: activo ? theme.accent : theme.cardBorder,
                      },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={`Modo ${m.label}`}
                    accessibilityState={{ selected: activo }}
                  >
                    <MaterialCommunityIcons
                      name={m.icon}
                      size={14}
                      color={activo ? theme.primaryText : theme.accent}
                    />
                    <AppText
                      style={[
                        styles.modePillText,
                        { color: activo ? theme.primaryText : theme.text },
                      ]}
                    >
                      {m.label}
                    </AppText>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* EMPTY */}
        {!tieneIngredientes && (
          <View style={styles.emptyPantry}>
            <View style={styles.emptyPantryIcon}>
              <MaterialCommunityIcons
                name="basket-outline"
                size={35}
                color={theme.accent}
              />
            </View>
            <AppText style={styles.emptyEyebrow}>
              NECESITO CONOCER TU COCINA
            </AppText>
            <AppText style={styles.emptyTitle}>
              Tu despensa está vacía
            </AppText>
            <AppText style={styles.emptyText}>
              Agrega algunos ingredientes para que Chef Luna pueda decidir qué
              puedes cocinar.
            </AppText>
            <TouchableOpacity
              activeOpacity={0.86}
              style={styles.emptyButton}
              onPress={irADespensa}
              accessibilityRole="button"
              accessibilityLabel="Llenar mi despensa"
            >
              <MaterialCommunityIcons
                name="basket-plus-outline"
                size={18}
                color={theme.primaryText}
              />
              <AppText style={styles.emptyButtonText}>
                Llenar mi despensa
              </AppText>
            </TouchableOpacity>
          </View>
        )}

        {/* RESULTADOS */}
        {tieneIngredientes && (
          <>
            {recetaRecomendada ? (
              <>
                <View style={styles.recommendationSection}>
                  <View style={styles.recommendationHeader}>
                    <View style={styles.flexOne}>
                      <AppText style={styles.sectionEyebrow}>
                        MI ELECCIÓN
                      </AppText>
                      <AppText style={styles.recommendationTitle}>
                        {recomendacion?.titulo ??
                          (modo === 'crisis'
                            ? 'Chef Luna decidió por ti'
                            : 'Mi mejor recomendación')}
                      </AppText>
                    </View>
                    <View
                      style={styles.confidenceBadge}
                      accessibilityLabel={`Confianza ${Math.round(confianza)} por ciento`}
                    >
                      <MaterialCommunityIcons
                        name="check-decagram-outline"
                        size={15}
                        color={theme.accent}
                      />
                      <AppText style={styles.confidenceText}>
                        {Math.round(confianza)}%
                      </AppText>
                    </View>
                  </View>

                  {!!recomendacion?.subtitulo && (
                    <AppText style={styles.recommendationSubtitle}>
                      {recomendacion.subtitulo}
                    </AppText>
                  )}

                  <ChefRecommendationCard
                    receta={recetaRecomendada}
                    confianza={confianza}
                    razones={razonesChef}
                    mensajeChef={mensajeReceta}
                    modo={modo}
                    compraSugerida={compraSugerida}
                    onCompraSugerida={abrirOportunidad}
                    onPreparar={prepararReceta}
                  />

                  <TouchableOpacity
                    activeOpacity={0.82}
                    style={styles.viewRecipeButton}
                    onPress={() => abrirReceta(recetaRecomendada.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`Ver receta completa de ${recetaRecomendada.titulo}`}
                  >
                    <MaterialCommunityIcons
                      name="book-open-page-variant-outline"
                      size={18}
                      color={theme.accent}
                    />
                    <AppText style={styles.viewRecipeText}>
                      Ver receta completa
                    </AppText>
                    <MaterialCommunityIcons
                      name="arrow-right"
                      size={17}
                      color={theme.accent}
                    />
                  </TouchableOpacity>
                </View>

                {tieneAprendizaje && (
                  <View style={styles.learningSection}>
                    <View style={styles.sectionHeader}>
                      <View style={styles.flexOne}>
                        <AppText style={styles.sectionEyebrow}>
                          MODO APRENDIZAJE
                        </AppText>
                        <AppText style={styles.sectionTitle}>
                          Lo que aprenderás hoy
                        </AppText>
                      </View>
                      {recetaRecomendada.nivelChef && (
                        <View style={styles.levelPill}>
                          <AppText style={styles.levelPillText}>
                            Nivel {recetaRecomendada.nivelChef}/5
                          </AppText>
                        </View>
                      )}
                    </View>

                    <View style={styles.learningCard}>
                      {recetaRecomendada.tecnicas &&
                      recetaRecomendada.tecnicas.length > 0 ? (
                        recetaRecomendada.tecnicas.map((tecId) => {
                          const tecnica = obtenerTecnica(tecId);
                          if (!tecnica) return null;
                          const estado = calcularEstadoTecnica(
                            tecId,
                            tecnicasUsuario.aprendidas,
                            tecnicasUsuario.enProgreso,
                          );
                          const visual = estadoVisual(estado, theme);
                          const count =
                            tecnicasUsuario.enProgreso[tecId] ?? 0;
                          const prereqNombres = tecnica.prerequisitos
                            .map((p) => obtenerTecnica(p)?.nombre)
                            .filter(Boolean)
                            .join(', ');

                          return (
                            <View key={tecId} style={styles.techniqueRow}>
                              <MaterialCommunityIcons
                                name={visual.icon}
                                size={18}
                                color={visual.color}
                              />
                              <View style={styles.techniqueTextWrap}>
                                <AppText
                                  style={[
                                    styles.techniqueName,
                                    estado === 'bloqueada' &&
                                      styles.techniqueNameBlocked,
                                  ]}
                                >
                                  {tecnica.nombre}
                                </AppText>
                                {estado === 'dominada' && (
                                  <AppText style={styles.techniqueStatusDone}>
                                    Dominada
                                  </AppText>
                                )}
                                {estado === 'en-progreso' && (
                                  <AppText
                                    style={styles.techniqueStatusProgress}
                                  >
                                    {count}/2 recetas para dominarla
                                  </AppText>
                                )}
                                {estado === 'nueva' && (
                                  <AppText style={styles.techniqueStatusNew}>
                                    Nueva para ti
                                  </AppText>
                                )}
                                {estado === 'bloqueada' && (
                                  <AppText
                                    style={styles.techniqueStatusBlocked}
                                  >
                                    Requiere:{' '}
                                    {prereqNombres || 'técnicas previas'}
                                  </AppText>
                                )}
                              </View>
                            </View>
                          );
                        })
                      ) : (
                        recetaRecomendada.aprendizajes?.map((item, index) => (
                          <View
                            key={`aprendizaje-${index}-${item}`}
                            style={styles.learningRow}
                          >
                            <MaterialCommunityIcons
                              name="check-circle-outline"
                              size={18}
                              color={theme.accent}
                            />
                            <AppText style={styles.learningText}>
                              {item}
                            </AppText>
                          </View>
                        ))
                      )}

                      {(recetaRecomendada.tip ||
                        recetaRecomendada.trucoChef) && (
                        <View style={styles.learningTip}>
                          <MaterialCommunityIcons
                            name="lightbulb-outline"
                            size={18}
                            color={theme.accent}
                          />
                          <AppText style={styles.learningTipText}>
                            {recetaRecomendada.tip ??
                              recetaRecomendada.trucoChef}
                          </AppText>
                        </View>
                      )}
                    </View>
                  </View>
                )}

                <MiAcademiaSection tecnicasUsuario={tecnicasUsuario} />

                {alternativas.length > 0 && (
                  <View style={styles.alternativesSection}>
                    <View style={styles.sectionHeader}>
                      <View style={styles.flexOne}>
                        <AppText style={styles.sectionEyebrow}>
                          OTRAS OPCIONES
                        </AppText>
                        <AppText style={styles.sectionTitle}>
                          Chef Luna también consideró
                        </AppText>
                      </View>
                    </View>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.alternativesRow}
                    >
                      {alternativas.map((receta) => (
                        <AlternativeRecipeCard
                          key={receta.id}
                          receta={receta}
                          onPress={() => abrirReceta(receta.id)}
                        />
                      ))}
                    </ScrollView>

                    <TouchableOpacity
                      activeOpacity={0.82}
                      style={styles.viewRecipeButton}
                      onPress={() => router.push(ROUTES.explore)}
                      accessibilityRole="button"
                      accessibilityLabel={`Ver todas las recetas, ${resultados.length} disponibles`}
                    >
                      <MaterialCommunityIcons
                        name="silverware-fork-knife"
                        size={18}
                        color={theme.accent}
                      />
                      <AppText style={styles.viewRecipeText}>
                        Ver todas las recetas ({resultados.length})
                      </AppText>
                      <MaterialCommunityIcons
                        name="arrow-right"
                        size={17}
                        color={theme.accent}
                      />
                    </TouchableOpacity>
                  </View>
                )}
              </>
            ) : (
              <View style={styles.noResultsCard}>
                <View style={styles.noResultsIcon}>
                  <MaterialCommunityIcons
                    name="chef-hat"
                    size={31}
                    color={theme.accent}
                  />
                </View>
                <AppText style={styles.emptyEyebrow}>
                  CHEF LUNA SIGUE BUSCANDO
                </AppText>
                <AppText style={styles.noResultsTitle}>
                  Todavía no encuentro una buena opción
                </AppText>
                <AppText style={styles.emptyText}>
                  Prueba agregando uno o dos ingredientes más a tu despensa.
                </AppText>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={irADespensa}
                  accessibilityRole="button"
                  accessibilityLabel="Revisar mi despensa"
                >
                  <MaterialCommunityIcons
                    name="basket-outline"
                    size={17}
                    color={theme.accent}
                  />
                  <AppText style={styles.secondaryButtonText}>
                    Revisar despensa
                  </AppText>
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.dashboardSection}>
              <View style={styles.sectionHeader}>
                <View style={styles.flexOne}>
                  <AppText style={styles.sectionEyebrow}>
                    ANÁLISIS CHEF LUNA
                  </AppText>
                  <AppText style={styles.sectionTitle}>
                    Lo que veo en tu cocina
                  </AppText>
                </View>
                <View
                  style={styles.analysisBadge}
                  accessibilityLabel={`${resultados.length} opciones encontradas`}
                >
                  <AppText style={styles.analysisValue}>
                    {resultados.length}
                  </AppText>
                  <AppText style={styles.analysisLabel}>OPCIONES</AppText>
                </View>
              </View>
              <ChefDashboard mensaje={dashboard.consejo} />
            </View>

            {modo === 'crisis' && recetasCrisis > 0 && (
              <View style={styles.crisisFooter}>
                <MaterialCommunityIcons
                  name="fire"
                  size={22}
                  color={theme.accent}
                />
                <View style={styles.flexOne}>
                  <AppText style={styles.crisisFooterTitle}>
                    Crisis culinaria resuelta
                  </AppText>
                  <AppText style={styles.crisisFooterText}>
                    Encontré {recetasCrisis}{' '}
                    {recetasCrisis === 1
                      ? 'opción viable'
                      : 'opciones viables'}
                    , pero te mostré la que considero mejor para hoy.
                  </AppText>
                </View>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

function HeroStat({
  value,
  label,
  styles,
}: {
  value: string;
  label: string;
  styles: ReturnType<typeof createStyles>;
}) {
  return (
    <View
      style={styles.heroStat}
      accessible
      accessibilityLabel={`${label}: ${value}`}
    >
      <AppText style={styles.heroStatValue}>{value}</AppText>
      <AppText style={styles.heroStatLabel}>{label}</AppText>
    </View>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    screen: { backgroundColor: theme.background },
    container: { padding: 20, paddingBottom: 140 },
    flexOne: { flex: 1 },
    loaderWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },

    hero: {
      backgroundColor: theme.card,
      borderRadius: 27,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 19,
    },
    heroTop: { flexDirection: 'row', alignItems: 'center' },
    heroAvatarWrap: {
      width: 54,
      height: 54,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 3,
      marginRight: 11,
    },
    heroAvatar: { width: '100%', height: '100%', borderRadius: 14 },
    heroIdentity: { flex: 1 },
    heroEyebrow: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.5,
    },
    heroTitle: {
      color: theme.text,
      fontSize: 19,
      fontWeight: '900',
      marginTop: 2,
    },
    heroStatus: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: theme.inputBg,
      borderRadius: 999,
      paddingHorizontal: 8,
      paddingVertical: 6,
    },
    statusDot: {
      width: 6,
      height: 6,
      borderRadius: 99,
      backgroundColor: theme.success,
    },
    statusText: {
      color: theme.success,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1,
    },
    heroDescription: {
      color: theme.textMuted,
      fontSize: 13,
      lineHeight: 20,
      marginTop: 15,
    },
    heroStats: {
      flexDirection: 'row',
      marginTop: 17,
      backgroundColor: theme.inputBg,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      paddingVertical: 12,
    },
    heroStat: { flex: 1, alignItems: 'center' },
    heroStatValue: { color: theme.accent, fontSize: 15, fontWeight: '900' },
    heroStatLabel: {
      color: theme.textMuted,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.8,
      marginTop: 2,
    },
    heroDivider: { width: 1, backgroundColor: theme.cardBorder },

    scanButton: {
      marginTop: 14,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 14,
      borderRadius: 16,
      borderWidth: 1.5,
      borderColor: theme.accent,
      backgroundColor: theme.card,
    },
    scanIconWrap: {
      width: 42,
      height: 42,
      borderRadius: 13,
      backgroundColor: theme.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    scanTextWrap: { flex: 1 },
    scanTitle: { color: theme.text, fontSize: 14, fontWeight: '900' },
    scanSubtitle: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 2,
    },

    sectionSpacing: { marginTop: 14 },
    modeSection: { marginTop: 18 },
    modeHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    modeEyebrow: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.5,
    },
    modeBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 999,
      paddingHorizontal: 9,
      paddingVertical: 5,
    },
    modeBadgeText: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.8,
    },

    modePills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    modePill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 9,
      borderRadius: 999,
      borderWidth: 1,
    },
    modePillText: { fontSize: 12, fontWeight: '900' },

    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 13,
    },
    sectionEyebrow: {
      color: theme.accent,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.5,
    },
    sectionTitle: {
      color: theme.text,
      fontSize: 21,
      fontWeight: '900',
      marginTop: 3,
    },
    dashboardSection: { marginTop: 26 },
    analysisBadge: {
      minWidth: 48,
      height: 42,
      borderRadius: 13,
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    analysisValue: { color: theme.accent, fontSize: 14, fontWeight: '900' },
    analysisLabel: {
      color: theme.textMuted,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 0.8,
    },

    recommendationSection: { marginTop: 22 },
    recommendationHeader: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 13,
    },
    recommendationTitle: {
      color: theme.text,
      fontSize: 22,
      lineHeight: 27,
      fontWeight: '900',
      marginTop: 3,
    },
    recommendationSubtitle: {
      color: theme.textMuted,
      fontSize: 12,
      lineHeight: 18,
      marginTop: -8,
      marginBottom: 14,
    },
    confidenceBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: theme.inputBg,
      borderRadius: 999,
      paddingHorizontal: 9,
      paddingVertical: 7,
    },
    confidenceText: { color: theme.accent, fontSize: 11, fontWeight: '900' },
    viewRecipeButton: {
      marginTop: 10,
      minHeight: 46,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
    },
    viewRecipeText: { color: theme.accent, fontSize: 11, fontWeight: '900' },

    learningSection: { marginTop: 27 },
    levelPill: {
      backgroundColor: theme.inputBg,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 6,
    },
    levelPillText: { color: theme.accent, fontSize: 10, fontWeight: '900' },
    learningCard: {
      backgroundColor: theme.card,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 16,
      gap: 10,
    },
    learningRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
    learningText: {
      flex: 1,
      color: theme.text,
      fontSize: 13,
      lineHeight: 19,
      fontWeight: '700',
    },
    learningTip: {
      marginTop: 6,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      backgroundColor: theme.inputBg,
      borderRadius: 14,
      padding: 12,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    learningTipText: {
      flex: 1,
      color: theme.textMuted,
      fontSize: 12,
      lineHeight: 18,
      fontWeight: '700',
    },

    techniqueRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 10,
      paddingVertical: 4,
    },
    techniqueTextWrap: { flex: 1 },
    techniqueName: { color: theme.text, fontSize: 14, fontWeight: '800' },
    techniqueNameBlocked: { color: theme.textMuted },
    techniqueStatusDone: {
      color: theme.success,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 2,
    },
    techniqueStatusProgress: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 2,
    },
    techniqueStatusNew: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '800',
      marginTop: 2,
    },
    techniqueStatusBlocked: {
      color: theme.textMuted,
      fontSize: 11,
      fontWeight: '600',
      marginTop: 2,
    },

    alternativesSection: { marginTop: 27 },
    alternativesRow: { gap: 12, paddingRight: 20, paddingBottom: 10 },

    emptyPantry: {
      marginTop: 22,
      backgroundColor: theme.card,
      borderRadius: 25,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 25,
      alignItems: 'center',
    },
    emptyPantryIcon: {
      width: 70,
      height: 70,
      borderRadius: 23,
      backgroundColor: theme.inputBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emptyEyebrow: {
      color: theme.accent,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1.4,
      marginTop: 16,
    },
    emptyTitle: {
      color: theme.text,
      fontSize: 21,
      fontWeight: '900',
      textAlign: 'center',
      marginTop: 5,
    },
    emptyText: {
      color: theme.textMuted,
      fontSize: 12,
      lineHeight: 19,
      textAlign: 'center',
      marginTop: 8,
    },
    emptyButton: {
      marginTop: 18,
      minHeight: 47,
      paddingHorizontal: 17,
      borderRadius: 15,
      backgroundColor: theme.accent,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
    },
    emptyButtonText: {
      color: theme.primaryText,
      fontSize: 10,
      fontWeight: '900',
    },
    noResultsCard: {
      marginTop: 22,
      backgroundColor: theme.card,
      borderRadius: 25,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 25,
      alignItems: 'center',
    },
    noResultsIcon: {
      width: 62,
      height: 62,
      borderRadius: 20,
      backgroundColor: theme.inputBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    noResultsTitle: {
      color: theme.text,
      fontSize: 19,
      lineHeight: 24,
      fontWeight: '900',
      textAlign: 'center',
      marginTop: 5,
    },
    secondaryButton: {
      marginTop: 17,
      minHeight: 44,
      paddingHorizontal: 15,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.inputBg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
    },
    secondaryButtonText: { color: theme.accent, fontSize: 10, fontWeight: '900' },

    crisisFooter: {
      marginTop: 20,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 10,
      backgroundColor: theme.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 15,
    },
    crisisFooterTitle: { color: theme.text, fontSize: 12, fontWeight: '900' },
    crisisFooterText: {
      color: theme.textMuted,
      fontSize: 10,
      lineHeight: 16,
      marginTop: 3,
    },
  });