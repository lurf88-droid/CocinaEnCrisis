import React, { useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';

import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useIngredientes } from '@/context/IngredientesContext';
import { useCiudad } from '@/hooks/use-ciudad';

import { PantryPreview } from '@/components/home/PantryPreview';
import { PantryStatusHero } from '@/components/home/PantryStatusHero';
import { ChefOpportunityCard } from '@/components/home/ChefOpportunityCard';
import { ChefRecommendationCard } from '@/components/chef/ChefRecommendationCard';

import { useUserPreferences } from '@/context/UserPreferencesContext';
import { AlternativeRecipeCard } from '@/components/home/AlternativeRecipeCard';

import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';

import { calcularEstadoDespensa } from '@/services/home/HomeDashboard';
import { ChefEngine } from '@/services/chef-engine';
import type { ChefMode } from '@/utils/chefMode';

import { KitchenColors, Radius, Spacing } from '@/constants/theme';
import { obtenerIngrediente } from '@/data/catalogo-ingredientes';

// 👇 NUEVOS IMPORTS
import { useWeeklyMenu } from '@/context/WeeklyMenuContext';
import { useTheme } from '@/context/ThemeContext';
import { RECETAS } from '@/data/recetas';

// ======================================================
// 🎛 MODOS DE CHEF LUNA
// ======================================================

type ModeOption = {
  id: ChefMode;
  icon: string;
  titulo: string;
  descripcion: string;
};

const MODOS: ModeOption[] = [
  { id: 'crisis', icon: '🔥', titulo: 'Crisis', descripcion: 'Decide por mí' },
  { id: 'ahorro', icon: '💰', titulo: 'Ahorro', descripcion: 'Gastar menos' },
  { id: 'rapido', icon: '⚡', titulo: 'Rápido', descripcion: 'Comer pronto' },
  { id: 'antojo', icon: '❤️', titulo: 'Antojo', descripcion: 'Algo especial' },
];

export default function HomeScreen() {
  const { buscarRecetas } = useCiudad();
  const { ingredientes, presupuesto: presupuestoNum, agregarIngrediente } = useIngredientes();
  const { preferences } = useUserPreferences();
  
  // 👇 TEMA GLOBAL Y MENÚ SEMANAL
  const { colors: theme } = useTheme();
  const { menu } = useWeeklyMenu();

  const [modo, setModo] = useState<ChefMode>('crisis');

  // ====================================================
  // 🔎 RESULTADOS Y DASHBOARD
  // ====================================================

  const resultados = useMemo(() => {
    if (ingredientes.length === 0) return [];

    let recetas = buscarRecetas(ingredientes, presupuestoNum);

    if (preferences.vegetariano || preferences.vegano) {
      recetas = recetas.filter(r => 
        r.tags?.includes('vegetariano') || r.tags?.includes('vegano') || r.tags?.includes('vegetariana')
      );
    }
    
    if (preferences.sinLacteos) {
      recetas = recetas.filter(r => 
        !r.ingredientes.some(i => 
          i.id.includes('leche') || i.id.includes('queso') || i.id.includes('crema') || i.id.includes('mantequilla') || i.id.includes('yogurt')
        )
      );
    }

    if (preferences.sinGluten) {
      recetas = recetas.filter(r => 
        !r.ingredientes.some(i => 
          i.id.includes('harina') || i.id.includes('pan') || i.id.includes('pasta') || i.id.includes('trigo')
        )
      );
    }

    return recetas;
  }, [ingredientes, presupuestoNum, buscarRecetas, preferences]);

  const dashboard = ChefEngine.dashboard({
    resultados,
    presupuesto: presupuestoNum,
    modo,
  });

  const {
    mejorReceta, recetasListas, razonesChef, desbloqueo,
    recomendacionPrincipal, personalidad, estadisticas, alternativas,
  } = dashboard;

  // ====================================================
  // 🧺 ESTADO DESPENSA Y CONFIANZA
  // ====================================================

  const estadoDespensa = calcularEstadoDespensa(
    ingredientes.length,
    recetasListas.length,
    presupuestoNum
  );

  const confianzaChef = mejorReceta ? Math.max(0, Math.min(100, mejorReceta.compatibilidad)) : 0;

  const mensajeChef = mejorReceta
    ? (personalidad ?? 'Chef Luna encontró una buena opción para hoy.')
    : ingredientes.length === 0
      ? 'Dime qué tienes en tu cocina y yo me encargo del resto.'
      : 'Estoy analizando tu despensa para encontrar la mejor salida.';

  // ====================================================
  // 🍽️ RECETA DE HOY (DEL MENÚ SEMANAL)
  // ====================================================
  const diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const hoyStr = diasSemana[new Date().getDay()];
  const recetaHoyId = menu[hoyStr as keyof typeof menu];
  const recetaHoy = recetaHoyId ? RECETAS.find(r => r.id === recetaHoyId) : null;

  // ====================================================
  // 🔓 RECETA OPORTUNIDAD Y COMPRA
  // ====================================================

  const recetaOportunidad = desbloqueo?.recetasNuevas?.length
    ? (resultados.find(receta => receta.titulo === desbloqueo.recetasNuevas[0]) ?? null)
    : null;

  const compraSugerida = desbloqueo ? {
    ingrediente: desbloqueo.ingrediente,
    cantidad: desbloqueo.recetasDesbloqueadas,
    recetasNuevas: desbloqueo.recetasNuevas ?? [],
    costo: desbloqueo.costo,
    razon: desbloqueo.razon,
  } : null;

  // ====================================================
  // 💬 TEXTOS DINÁMICOS DEL BOTÓN PRINCIPAL
  // ====================================================
  const textosBoton = {
    crisis: { eyebrow: 'CRISIS', title: 'Sálvame la comida', subtitle: 'Chef Luna decide qué cocinar por ti' },
    ahorro: { eyebrow: 'AHORRO', title: 'Cocinar sin gastar', subtitle: 'Aprovecha tu despensa y presupuesto' },
    rapido: { eyebrow: 'RÁPIDO', title: 'Comer en minutos', subtitle: 'Recetas veloces para hoy' },
    antojo: { eyebrow: 'ANTOJO', title: 'Darte un gusto', subtitle: 'Lo que más se te antoja hoy' },
  };

  const botonActual = textosBoton[modo] || textosBoton.crisis;

  // ====================================================
  // 🔥 SALVAME LA COMIDA
  // ====================================================

  const salvarComida = () => {
    if (ingredientes.length === 0) {
      router.push('/(tabs)/despensa');
      return;
    }

    const receta = mejorReceta;

    if (!receta) {
      Alert.alert(
        'Chef Luna necesita un poco más',
        'Todavía no encuentro una receta suficientemente buena con tu despensa y presupuesto.'
      );
      return;
    }

    router.push({
      pathname: '/receta/[id]',
      params: { id: receta.id },
    });
  };

  // ====================================================
  // 🎨 UI
  // ====================================================

  return (
    <Screen style={[styles.container, { backgroundColor: theme.background }]}>
      
      {/* HERO */}
      <View style={[styles.hero, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.heroTop}>
          <View style={[styles.chefBadge, { backgroundColor: theme.iconBg, borderColor: theme.accent }]}>
            <Image
              source={require('@/assets/images/icon.png')}
              style={styles.chefBadgeImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.heroIdentity}>
            <AppText style={styles.eyebrow}>CHEF LUNA</AppText>
            <AppText style={[styles.heroTitle, { color: theme.text }]}>¿Qué cocinamos hoy?</AppText>
          </View>
        </View>

        <AppText style={[styles.heroMessage, { color: theme.textMuted }]}>{mensajeChef}</AppText>

        <View style={[styles.heroStats, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
          <View style={styles.heroStat}>
            <AppText style={styles.heroStatValue}>{ingredientes.length}</AppText>
            <AppText style={styles.heroStatLabel}>ingredientes</AppText>
          </View>
          <View style={[styles.heroDivider, { backgroundColor: theme.divider }]} />
          <View style={styles.heroStat}>
            <AppText style={styles.heroStatValue}>{estadisticas.total}</AppText>
            {/* 👈 Cambiamos 'listas' por 'posibles' para que no asuste un 0 */}
            <AppText style={styles.heroStatLabel}>posibles</AppText>
          </View>
          <View style={[styles.heroDivider, { backgroundColor: theme.divider }]} />
          <View style={styles.heroStat}>
            <AppText style={styles.heroStatValue}>${Math.round(presupuestoNum)}</AppText>
            <AppText style={styles.heroStatLabel}>presupuesto</AppText>
          </View>
        </View>
      </View>

      {/* 🍽️ BANNER: HOY EN TU MENÚ (NUEVO) */}
      {recetaHoy && (
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.todayBanner}
          onPress={() => router.push({ pathname: '/receta/[id]', params: { id: recetaHoy.id } })}
        >
          <View style={styles.todayBannerLeft}>
            <View style={styles.todayIconWrap}>
              <MaterialCommunityIcons name="calendar-check" size={22} color="#1D1410" />
            </View>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <AppText style={styles.todayEyebrow}>HOY TOCA COCINAR</AppText>
              <AppText style={styles.todayTitle} numberOfLines={2}>{recetaHoy.titulo}</AppText>
            </View>
          </View>
          <MaterialCommunityIcons name="arrow-right" size={20} color="#1D1410" />
        </TouchableOpacity>
      )}

      {/* MODOS */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <AppText style={styles.sectionEyebrow}>¿QUÉ NECESITAS HOY?</AppText>
            <AppText style={[styles.sectionTitle, { color: theme.text }]}>Elige tu modo</AppText>
          </View>
        </View>

        <View style={styles.modeGrid}>
          {MODOS.map(opcion => {
            const activo = modo === opcion.id;
            return (
              <TouchableOpacity
                key={opcion.id}
                activeOpacity={0.85}
                style={[
                  styles.modeCard, 
                  { backgroundColor: theme.card, borderColor: theme.cardBorder },
                  activo && { backgroundColor: theme.iconBg, borderColor: theme.accent }
                ]}
                onPress={() => setModo(opcion.id)}
              >
                <View style={[styles.modeIconWrap, { backgroundColor: theme.inputBg }, activo && { backgroundColor: theme.accent + '30' }]}>
                  <AppText style={styles.modeIcon}>{opcion.icon}</AppText>
                </View>
                <View style={styles.modeContent}>
                  <AppText style={[styles.modeTitle, { color: theme.text }, activo && { color: theme.accent }]}>
                    {opcion.titulo}
                  </AppText>
                  <AppText style={[styles.modeDescription, { color: theme.textMuted }]}>{opcion.descripcion}</AppText>
                </View>
                {activo && <View style={[styles.activeDot, { backgroundColor: theme.accent }]} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* CTA PRINCIPAL CON TEXTOS DINÁMICOS */}
      <TouchableOpacity
        activeOpacity={0.88}
        style={[styles.crisisButton, { backgroundColor: theme.card }]}
        onPress={salvarComida}
      >
        <View style={[styles.crisisButtonIcon, { backgroundColor: theme.accent }]}>
          <AppText style={styles.crisisButtonEmoji}>
            {modo === 'crisis' ? '🔥' : modo === 'ahorro' ? '💰' : modo === 'rapido' ? '⚡' : '❤️'}
          </AppText>
        </View>

        <View style={styles.crisisButtonContent}>
          <AppText style={[styles.crisisButtonEyebrow, { color: theme.accent }]}>
            {ingredientes.length > 0 ? botonActual.eyebrow : 'PRIMER PASO'}
          </AppText>
          <AppText style={[styles.crisisButtonTitle, { color: theme.text }]}>
            {ingredientes.length > 0 ? botonActual.title : 'Llenar mi despensa'}
          </AppText>
        </View>

        <View style={[styles.crisisArrow, { backgroundColor: theme.accent + '25' }]}>
          <MaterialCommunityIcons name="arrow-right" size={20} color={theme.accent} />
        </View>
      </TouchableOpacity>

      {/* DESPENSA */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <AppText style={styles.sectionEyebrow}>TU COCINA</AppText>
            <AppText style={[styles.sectionTitle, { color: theme.text }]}>Despensa</AppText>
          </View>
          <View style={styles.sectionActions}>
            <TouchableOpacity activeOpacity={0.84} onPress={() => router.push('/(tabs)/scanner')}>
              <AppText style={[styles.scanAction, { color: theme.textMuted }]}>📷 Escanear</AppText>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.84} onPress={() => router.push('/(tabs)/despensa')}>
              <AppText style={[styles.sectionAction, { color: theme.accent }]}>Administrar →</AppText>
            </TouchableOpacity>
          </View>
        </View>

        <PantryPreview
          ingredientes={ingredientes}
          onAgregar={() => router.push('/(tabs)/despensa')}
        />

        <PantryStatusHero
          porcentaje={estadoDespensa.porcentaje}
          estado={estadoDespensa.estado}
        />
      </View>

      {/* ESTADO CHEF */}
      {ingredientes.length > 0 && (
        <View style={[styles.intelligenceStrip, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
          <View style={styles.intelligenceItem}>
            <AppText style={styles.intelligenceNumber}>{estadisticas.total}</AppText>
            <AppText style={styles.intelligenceLabel}>coincidencias</AppText>
          </View>
          <View style={[styles.intelligenceSeparator, { backgroundColor: theme.divider }]} />
          <View style={styles.intelligenceItem}>
            <AppText style={styles.intelligenceNumber}>{estadisticas.listas}</AppText>
            <AppText style={styles.intelligenceLabel}>para cocinar</AppText>
          </View>
          <View style={[styles.intelligenceSeparator, { backgroundColor: theme.divider }]} />
          <View style={styles.intelligenceItem}>
            <AppText style={styles.intelligenceNumber}>{estadisticas.casiListas}</AppText>
            <AppText style={styles.intelligenceLabel}>a 1 ingrediente</AppText>
          </View>
        </View>
      )}

      {/* RECOMENDACIÓN PRINCIPAL */}
      {mejorReceta && (
        <View style={styles.section}>
          <View style={styles.recommendationHeader}>
            <View style={[styles.recommendationBadge, { backgroundColor: theme.iconBg, borderColor: theme.accent }]}>
              <AppText style={[styles.recommendationBadgeText, { color: theme.accent }]}>
                {modo === 'crisis' ? '🔥 CHEF LUNA DECIDIÓ' : '🌙 RECOMENDACIÓN CHEF'}
              </AppText>
            </View>
            <AppText style={[styles.recommendationHeadline, { color: theme.text }]}>{recomendacionPrincipal.titulo}</AppText>
            <AppText style={[styles.recommendationSubtitle, { color: theme.textMuted }]}>{recomendacionPrincipal.subtitulo}</AppText>
          </View>

          <ChefRecommendationCard
            receta={mejorReceta}
            confianza={confianzaChef}
            razones={razonesChef}
            mensajeChef={mensajeChef}
            modo={modo}
            compraSugerida={compraSugerida}
            onCompraSugerida={() => {
              if (desbloqueo?.ingrediente) {
                agregarIngrediente(desbloqueo.ingrediente);
                Alert.alert(
                  '¡Agregado a despensa!',
                  `${obtenerIngrediente(desbloqueo.ingrediente)?.nombre ?? desbloqueo.ingrediente} ya está en tu cocina.`
                );
              }
            }}
            onPreparar={() => {
              router.push({
                pathname: '/receta/[id]',
                params: { id: mejorReceta.id },
              });
            }}
          />
        </View>
      )}

      {/* CARRUSEL ESTILO NETFLIX */}
      {alternativas && alternativas.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <AppText style={styles.sectionEyebrow}>MÁS OPCIONES</AppText>
              <AppText style={[styles.sectionTitle, { color: theme.text }]}>Otras recetas para ti</AppText>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContainer}
          >
            {alternativas.map((receta) => (
              <AlternativeRecipeCard
                key={receta.id}
                receta={receta}
                onPress={() => {
                  router.push({
                    pathname: '/receta/[id]',
                    params: { id: receta.id },
                  });
                }}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* OPORTUNIDAD */}
      {desbloqueo && recetaOportunidad && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <AppText style={styles.sectionEyebrow}>DESBLOQUEO INTELIGENTE</AppText>
              <AppText style={[styles.sectionTitle, { color: theme.text }]}>Una compra, más opciones</AppText>
            </View>
          </View>
          <ChefOpportunityCard
            receta={recetaOportunidad}
            razones={[
              `🔥 Con ${obtenerIngrediente(desbloqueo.ingrediente)?.nombre ?? desbloqueo.ingrediente} desbloqueas esta receta`,
              desbloqueo.razon,
            ]}
            onPress={() => {
              if (desbloqueo?.ingrediente) {
                agregarIngrediente(desbloqueo.ingrediente);
                Alert.alert(
                  '¡Agregado a despensa!',
                  `${obtenerIngrediente(desbloqueo.ingrediente)?.nombre ?? desbloqueo.ingrediente} ya está en tu cocina.`
                );
              }
            }}
          />
        </View>
      )}

      {/* EMPTY STATE */}
      {ingredientes.length === 0 && (
        <View style={[styles.emptyCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.emptyIcon, { backgroundColor: theme.iconBg }]}>
            <AppText style={styles.emptyEmoji}>🧺</AppText>
          </View>
          <AppText style={[styles.emptyTitle, { color: theme.text }]}>Tu despensa está esperando</AppText>
          <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
            Agrega lo que tienes en casa y Chef Luna comenzará a encontrar recetas para ti.
          </AppText>
          <TouchableOpacity
            activeOpacity={0.86}
            style={[styles.emptyButton, { backgroundColor: theme.accent }]}
            onPress={() => router.push('/(tabs)/despensa')}
          >
            <AppText style={[styles.emptyButtonText, { color: theme.primaryText }]}>Agregar ingredientes</AppText>
          </TouchableOpacity>
        </View>
      )}

    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.xl,
    paddingTop: 28,
    paddingBottom: 180,
  },
  
  // HEADER
  appHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, paddingHorizontal: 4, gap: 12 },
  appLogo: { width: 44, height: 44, borderRadius: 12 },
  appTitle: { fontSize: 20, fontWeight: '900', letterSpacing: -0.5 },
  appSubtitle: { fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 },

  // CARRUSEL Y HERO
  carouselContainer: { paddingRight: 20, paddingBottom: 10 },
  hero: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 22,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  heroTop: { flexDirection: 'row', alignItems: 'center' },
  
  chefBadge: {
    width: 54, 
    height: 54, 
    borderRadius: 18, 
    borderWidth: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginRight: 14,
    overflow: 'hidden',
  },
  chefBadgeImage: { width: '100%', height: '100%' },
  
  heroIdentity: { flex: 1 },
  eyebrow: { color: '#E89A2E', fontSize: 11, fontWeight: '900', letterSpacing: 2 },
  heroTitle: { fontSize: 29, fontWeight: '900', marginTop: 3, letterSpacing: -0.6 },
  heroMessage: { fontSize: 16, lineHeight: 24, marginTop: 20 },
  heroStats: {
    flexDirection: 'row', alignItems: 'center', marginTop: 22,
    borderRadius: 18, paddingVertical: 15, borderWidth: 1,
  },
  heroStat: { flex: 1, alignItems: 'center' },
  heroStatValue: { color: '#F2B35B', fontSize: 18, fontWeight: '900' },
  heroStatLabel: { color: '#9E8068', fontSize: 10, fontWeight: '800', marginTop: 3, textTransform: 'uppercase' },
  heroDivider: { width: 1, height: 28 },

  // 🍽️ BANNER HOY TOCA
  todayBanner: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#8FB276', // Verde oliva
    borderRadius: 16,
    padding: 14,
    shadowColor: '#8FB276',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  todayBannerLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  todayIconWrap: {
    width: 42, height: 42, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  todayEyebrow: { color: '#1D1410', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  todayTitle: { color: '#1D1410', fontSize: 16, fontWeight: '900', marginTop: 2 },

  // SECCIONES
  section: { marginTop: 30 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 },
  sectionEyebrow: { color: '#C17D48', fontSize: 10, fontWeight: '900', letterSpacing: 1.7 },
  sectionTitle: { fontSize: 23, fontWeight: '900', marginTop: 3 },
  sectionAction: { fontSize: 13, fontWeight: '900' },
  sectionActions: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  scanAction: { fontSize: 13, fontWeight: '900' },

  // MODOS
  modeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  modeCard: {
    width: '48%', minHeight: 78, flexDirection: 'row', alignItems: 'center',
    borderRadius: 18, borderWidth: 1, padding: 12, position: 'relative',
  },
  modeIconWrap: {
    width: 40, height: 40, borderRadius: 13,
    alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  modeIcon: { fontSize: 20 },
  modeContent: { flex: 1 },
  modeTitle: { fontSize: 14, fontWeight: '900' },
  modeDescription: { fontSize: 10, marginTop: 3, fontWeight: '700' },
  activeDot: { position: 'absolute', top: 8, right: 8, width: 7, height: 7, borderRadius: 99 },

  // CTA PRINCIPAL
  crisisButton: {
    marginTop: 22,
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E77924',
    paddingHorizontal: 16,
    shadowColor: '#E77924',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  crisisButtonIcon: {
    width: 44, height: 44, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  crisisButtonEmoji: { fontSize: 22 },
  crisisButtonContent: { flex: 1 },
  crisisButtonEyebrow: { fontSize: 8, fontWeight: '900', letterSpacing: 1.5 },
  crisisButtonTitle: { fontSize: 18, fontWeight: '900', marginTop: 2 },
  crisisArrow: {
    width: 32, height: 32, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center', marginLeft: 8,
  },

  // INTELIGENCIA
  intelligenceStrip: {
    marginTop: 24, flexDirection: 'row',
    borderRadius: Radius.xl, borderWidth: 1, paddingVertical: 15,
  },
  intelligenceItem: { flex: 1, alignItems: 'center' },
  intelligenceNumber: { color: '#F2B35B', fontWeight: '900', fontSize: 18 },
  intelligenceLabel: { marginTop: 3, color: '#9B7D68', fontSize: 9, fontWeight: '800', textTransform: 'uppercase', textAlign: 'center' },
  intelligenceSeparator: { width: 1 },

  // RECOMENDACIÓN
  recommendationHeader: { marginBottom: 14 },
  recommendationBadge: {
    alignSelf: 'flex-start', borderWidth: 1,
    borderRadius: 999, paddingHorizontal: 11, paddingVertical: 6,
  },
  recommendationBadgeText: { fontSize: 9, fontWeight: '900', letterSpacing: 1.4 },
  recommendationHeadline: { fontSize: 24, fontWeight: '900', marginTop: 11, lineHeight: 29 },
  recommendationSubtitle: { fontSize: 14, lineHeight: 21, marginTop: 5 },

  // EMPTY STATE
  emptyCard: {
    marginTop: 28, borderRadius: 24, borderWidth: 1, padding: 24, alignItems: 'center',
  },
  emptyIcon: {
    width: 64, height: 64, borderRadius: 21,
    alignItems: 'center', justifyContent: 'center', marginBottom: 15,
  },
  emptyEmoji: { fontSize: 30 },
  emptyTitle: { fontSize: 20, fontWeight: '900', textAlign: 'center' },
  emptyText: { marginTop: 8, lineHeight: 21, fontSize: 14, textAlign: 'center' },
  emptyButton: { marginTop: 20, paddingHorizontal: 22, paddingVertical: 13, borderRadius: 999 },
  emptyButtonText: { fontSize: 13, fontWeight: '900' },
});