// app/(tabs)/index.tsx
import React, { useCallback, useMemo, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
} from "react-native";

import { router } from "expo-router";
import {
  Flame,
  Coins,
  Zap,
  Heart,
  Camera,
  ShoppingBasket,
  ArrowRight,
  Pencil,
  Check,
} from "lucide-react-native";
import { aplicarPreferenciasAlimenticias } from "@/utils/preferenciasAlimenticias";
import { useIngredientes } from "@/context/IngredientesContext";
import { useCiudad } from "@/hooks/use-ciudad";
import { PantryPreview } from "@/components/home/PantryPreview";
import { PantryStatusHero } from "@/components/home/PantryStatusHero";
import { ChefOpportunityCard } from "@/components/home/ChefOpportunityCard";
import { ChefRecommendationCard } from "@/components/chef/ChefRecommendationCard";
import { useUserPreferences } from "@/context/UserPreferencesContext";
import { AlternativeRecipeCard } from "@/components/home/AlternativeRecipeCard";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { calcularEstadoDespensa } from "@/services/home/HomeDashboard";
import { ChefEngine } from "@/services/chef-engine";
import type { ChefMode } from "@/utils/chefMode";
import { Radius, Spacing } from "@/constants/theme";
import { obtenerIngrediente } from "@/data/catalogo-ingredientes";
import { useWeeklyMenu } from "@/context/WeeklyMenuContext";
import { useTheme } from "@/context/ThemeContext";
import { RECETAS_POR_ID } from "@/data/recetas";
import { PresupuestoModal } from "@/components/PresupuestoModal";
import type { RecetaConCosto } from "@/types/receta";

type ModeOption = {
  id: ChefMode;
  icon: any;
  titulo: string;
  descripcion: string;
};

const MODOS: ModeOption[] = [
  { id: "crisis", icon: Flame, titulo: "Crisis", descripcion: "Decide por mí" },
  { id: "ahorro", icon: Coins, titulo: "Ahorro", descripcion: "Gastar menos" },
  { id: "rapido", icon: Zap, titulo: "Rápido", descripcion: "Comer pronto" },
  { id: "antojo", icon: Heart, titulo: "Antojo", descripcion: "Algo especial" },
];

function nombreBonitoIngrediente(id: string): string {
  const delCatalogo = obtenerIngrediente(id)?.nombre;
  if (delCatalogo) return delCatalogo;
  return id.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function HomeScreen() {
  const { buscarRecetas, recetasConCosto } = useCiudad();
  const {
    ingredientes,
    presupuesto: presupuestoNum,
    agregarIngrediente,
    setPresupuesto,
  } = useIngredientes();
  const { preferences } = useUserPreferences();
  const { colors: theme } = useTheme();
  const { menu, diasCompletados } = useWeeklyMenu();

  const styles = useMemo(() => createStyles(theme), [theme]);

  const [modo, setModo] = useState<ChefMode>("crisis");
  const [editandoPresupuesto, setEditandoPresupuesto] = useState(false);

  const resultados = useMemo(() => {
    if (ingredientes.length === 0) return [];
    const recetas = buscarRecetas(ingredientes, presupuestoNum);
    return aplicarPreferenciasAlimenticias(recetas, preferences);
  }, [ingredientes, presupuestoNum, buscarRecetas, preferences]);

  const dashboard = useMemo(() => {
    return ChefEngine.dashboard({
      resultados,
      presupuesto: presupuestoNum,
      modo,
    });
  }, [resultados, presupuestoNum, modo]);

  const {
    mejorReceta,
    recetasListas,
    razonesChef,
    desbloqueo,
    recomendacionPrincipal,
    personalidad,
    estadisticas,
    alternativas,
  } = dashboard;

  const estadoDespensa = calcularEstadoDespensa(
    ingredientes.length,
    recetasListas.length,
    presupuestoNum
  );
  const confianzaChef = mejorReceta
    ? Math.max(0, Math.min(100, mejorReceta.compatibilidad))
    : 0;
  const mensajeChef = mejorReceta
    ? personalidad ?? "Chef Luna encontró una buena opción para hoy."
    : ingredientes.length === 0
      ? "Dime qué tienes en tu cocina y yo me encargo del resto."
      : "Estoy analizando tu despensa para encontrar la mejor salida.";

  const diasSemana = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
  ];
  const hoyStr = diasSemana[new Date().getDay()];
  const recetaHoyId = menu[hoyStr as keyof typeof menu];
  const recetaHoy = recetaHoyId ? RECETAS_POR_ID.get(recetaHoyId) || null : null;
  const hoyCompletada = Boolean(
    recetaHoyId && diasCompletados?.[hoyStr as keyof typeof diasCompletados]
  );

  const recetaOportunidad: RecetaConCosto | null = useMemo(() => {
    const idObjetivo = desbloqueo?.recetasNuevas?.[0];
    if (!idObjetivo) return null;

    const enResultados = resultados.find((r) => r.id === idObjetivo);
    if (enResultados) return enResultados;

    const enConCosto = recetasConCosto.find((r) => r.id === idObjetivo);
    if (enConCosto) return enConCosto;

    return null;
  }, [desbloqueo, resultados, recetasConCosto]);

  const cantidadDesbloqueada = useMemo(() => {
    if (!desbloqueo) return 0;
    const d = desbloqueo as {
      recetasDesbloqueadas?: number;
      cantidad?: number;
    };
    return d.recetasDesbloqueadas ?? d.cantidad ?? 0;
  }, [desbloqueo]);

  const compraSugerida = desbloqueo
    ? {
        ingrediente: desbloqueo.ingrediente,
        cantidad: cantidadDesbloqueada,
        recetasNuevas: desbloqueo.recetasNuevas ?? [],
        costo: desbloqueo.costo,
        razon: desbloqueo.razon,
      }
    : null;

  const irAOportunidad = useCallback(() => {
    if (!desbloqueo?.ingrediente) {
      Alert.alert(
        "Sin oportunidad",
        "No hay una compra sugerida en este momento."
      );
      return;
    }

    agregarIngrediente(desbloqueo.ingrediente);

    if (recetaOportunidad) {
      router.push({
        pathname: "/receta/[id]",
        params: { id: recetaOportunidad.id },
      });
    } else {
      // ✅ FIX 3: mensaje menos técnico + CTA útil
      Alert.alert(
        "Ingrediente agregado",
        `Se agregó ${nombreBonitoIngrediente(
          desbloqueo.ingrediente
        )} a tu despensa. Busca la receta en "Recetas" para cocinarla.`,
        [
          { text: "OK" },
          {
            text: "Ver recetas",
            onPress: () => router.push("/(tabs)/explore"),
          },
        ]
      );
    }
  }, [desbloqueo, recetaOportunidad, agregarIngrediente]);

  const textosBoton = {
    crisis: { eyebrow: "CRISIS", title: "Sálvame la comida" },
    ahorro: { eyebrow: "AHORRO", title: "Cocinar sin gastar" },
    rapido: { eyebrow: "RÁPIDO", title: "Comer en minutos" },
    antojo: { eyebrow: "ANTOJO", title: "Darte un gusto" },
  };
  const botonActual = textosBoton[modo] || textosBoton.crisis;

  const salvarComida = () => {
    if (ingredientes.length === 0) {
      router.push("/(tabs)/despensa");
      return;
    }
    const receta = mejorReceta;
    if (!receta) {
      Alert.alert(
        "Chef Luna necesita un poco más",
        "Todavía no encuentro una receta suficientemente buena con tu despensa y presupuesto."
      );
      return;
    }
    router.push({ pathname: "/receta/[id]", params: { id: receta.id } });
  };

  const IconoBoton = MODOS.find((m) => m.id === modo)?.icon || Flame;

  return (
    <Screen style={styles.container}>
      {/* HERO */}
      <View
        style={[
          styles.hero,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <View style={styles.heroTop}>
          <View
            style={[
              styles.chefBadge,
              { backgroundColor: theme.iconBg, borderColor: theme.accent },
            ]}
          >
            <Image
              source={require("@/assets/images/icon.png")}
              style={styles.chefBadgeImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.heroIdentity}>
            <AppText style={styles.eyebrow}>CHEF LUNA</AppText>
            <AppText style={[styles.heroTitle, { color: theme.text }]}>
              ¿Qué cocinamos hoy?
            </AppText>
          </View>
        </View>
        <AppText style={[styles.heroMessage, { color: theme.textMuted }]}>
          {mensajeChef}
        </AppText>
        <View
          style={[
            styles.heroStats,
            { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
          ]}
        >
          <View
            style={styles.heroStat}
            accessible
            accessibilityLabel={`${ingredientes.length} ingredientes en tu despensa`}
          >
            <AppText style={styles.heroStatValue}>
              {ingredientes.length}
            </AppText>
            <AppText style={styles.heroStatLabel}>ingredientes</AppText>
          </View>
          <View
            style={[styles.heroDivider, { backgroundColor: theme.divider }]}
          />
          <View
            style={styles.heroStat}
            accessible
            accessibilityLabel={`${estadisticas.total} recetas posibles`}
          >
            <AppText style={styles.heroStatValue}>{estadisticas.total}</AppText>
            <AppText style={styles.heroStatLabel}>posibles</AppText>
          </View>
          <View
            style={[styles.heroDivider, { backgroundColor: theme.divider }]}
          />
          {/* ✅ FIX 2: accessibility en botón presupuesto */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setEditandoPresupuesto(true)}
            style={styles.heroStat}
            accessibilityRole="button"
            accessibilityLabel={`Presupuesto actual ${Math.round(
              presupuestoNum
            )} pesos. Toca para editar`}
          >
            <AppText style={styles.heroStatValue}>
              ${Math.round(presupuestoNum)}
            </AppText>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 3 }}
            >
              <AppText style={styles.heroStatLabel}>presupuesto</AppText>
              <Pencil size={10} color={theme.textMuted} strokeWidth={2.5} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* BANNER HOY */}
      {recetaHoy && (
        // ✅ FIX 2: accessibility en banner HOY
        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.todayBanner, hoyCompletada && { opacity: 0.65 }]}
          onPress={() =>
            router.push({
              pathname: "/receta/[id]",
              params: { id: recetaHoy.id },
            })
          }
          accessibilityRole="button"
          accessibilityLabel={
            hoyCompletada
              ? `Receta de hoy ya cocinada: ${recetaHoy.titulo}`
              : `Receta de hoy: ${recetaHoy.titulo}. Toca para ver`
          }
        >
          <View style={styles.todayBannerLeft}>
            <View style={styles.todayIconWrap}>
              {hoyCompletada ? (
                <Check size={22} color={theme.primaryText} strokeWidth={3} />
              ) : (
                <ShoppingBasket
                  size={22}
                  color={theme.primaryText}
                  strokeWidth={2.5}
                />
              )}
            </View>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <AppText style={styles.todayEyebrow}>
                {hoyCompletada ? "✓ COCINADA HOY" : "HOY TOCA COCINAR"}
              </AppText>
              <AppText style={styles.todayTitle} numberOfLines={2}>
                {recetaHoy.titulo}
              </AppText>
            </View>
          </View>
          <ArrowRight size={20} color={theme.primaryText} strokeWidth={2.5} />
        </TouchableOpacity>
      )}

      {/* MODOS */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <AppText style={styles.sectionEyebrow}>¿QUÉ NECESITAS HOY?</AppText>
            <AppText style={[styles.sectionTitle, { color: theme.text }]}>
              Elige tu modo
            </AppText>
          </View>
        </View>
        <View style={styles.modeGrid}>
          {MODOS.map((opcion) => {
            const activo = modo === opcion.id;
            const Icon = opcion.icon;
            return (
              <TouchableOpacity
                key={opcion.id}
                activeOpacity={0.85}
                style={[
                  styles.modeCard,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.cardBorder,
                  },
                  activo && {
                    backgroundColor: theme.iconBg,
                    borderColor: theme.accent,
                  },
                ]}
                onPress={() => setModo(opcion.id)}
                // ✅ FIX 2: accessibility en cada modo
                accessibilityRole="button"
                accessibilityLabel={`Modo ${opcion.titulo}: ${opcion.descripcion}`}
                accessibilityState={{ selected: activo }}
              >
                <View
                  style={[
                    styles.modeIconWrap,
                    { backgroundColor: theme.inputBg },
                    activo && { backgroundColor: theme.accent + "30" },
                  ]}
                >
                  <Icon
                    size={20}
                    color={activo ? theme.accent : theme.textMuted}
                    strokeWidth={2.5}
                  />
                </View>
                <View style={styles.modeContent}>
                  <AppText
                    style={[
                      styles.modeTitle,
                      { color: theme.text },
                      activo && { color: theme.accent },
                    ]}
                  >
                    {opcion.titulo}
                  </AppText>
                  <AppText
                    style={[styles.modeDescription, { color: theme.textMuted }]}
                  >
                    {opcion.descripcion}
                  </AppText>
                </View>
                {activo && (
                  <View
                    style={[styles.activeDot, { backgroundColor: theme.accent }]}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* CTA PRINCIPAL */}
      {/* ✅ FIX 2: accessibility en CTA principal */}
      <TouchableOpacity
        activeOpacity={0.88}
        style={[styles.crisisButton, { backgroundColor: theme.card }]}
        onPress={salvarComida}
        accessibilityRole="button"
        accessibilityLabel={
          ingredientes.length > 0
            ? `${botonActual.eyebrow}: ${botonActual.title}`
            : "Llenar mi despensa"
        }
      >
        <View
          style={[styles.crisisButtonIcon, { backgroundColor: theme.accent }]}
        >
          <IconoBoton size={22} color={theme.primaryText} strokeWidth={2.5} />
        </View>
        <View style={styles.crisisButtonContent}>
          {/* ✅ FIX 1: fontSize 8 → 10 */}
          <AppText
            style={[styles.crisisButtonEyebrow, { color: theme.accent }]}
          >
            {ingredientes.length > 0 ? botonActual.eyebrow : "PRIMER PASO"}
          </AppText>
          <AppText style={[styles.crisisButtonTitle, { color: theme.text }]}>
            {ingredientes.length > 0 ? botonActual.title : "Llenar mi despensa"}
          </AppText>
        </View>
        <View
          style={[styles.crisisArrow, { backgroundColor: theme.accent + "25" }]}
        >
          <ArrowRight size={20} color={theme.accent} strokeWidth={2.5} />
        </View>
      </TouchableOpacity>

      {/* DESPENSA */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <AppText style={styles.sectionEyebrow}>TU COCINA</AppText>
            <AppText style={[styles.sectionTitle, { color: theme.text }]}>
              Despensa
            </AppText>
          </View>

          <View style={styles.sectionActions}>
            {/* ✅ FIX 2: accessibility en botón Escanear */}
            <TouchableOpacity
              activeOpacity={0.84}
              onPress={() => router.navigate("/scanner")}
              style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
              accessibilityRole="button"
              accessibilityLabel="Escanear productos con la cámara"
            >
              <Camera size={16} color={theme.textMuted} strokeWidth={2.5} />
              <AppText style={[styles.scanAction, { color: theme.textMuted }]}>
                Escanear
              </AppText>
            </TouchableOpacity>
          </View>
        </View>

        <PantryPreview
          ingredientes={ingredientes}
          onAgregar={() => router.push("/(tabs)/despensa")}
        />
        <PantryStatusHero
          porcentaje={estadoDespensa.porcentaje}
          estado={estadoDespensa.estado}
        />
      </View>

      {/* ESTADO CHEF */}
      {ingredientes.length > 0 && (
        <View
          style={[
            styles.intelligenceStrip,
            { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
          ]}
        >
          <View
            style={styles.intelligenceItem}
            accessible
            accessibilityLabel={`${estadisticas.total} coincidencias`}
          >
            <AppText style={styles.intelligenceNumber}>
              {estadisticas.total}
            </AppText>
            {/* ✅ FIX 1: fontSize 9 → 10 */}
            <AppText style={styles.intelligenceLabel}>coincidencias</AppText>
          </View>
          <View
            style={[
              styles.intelligenceSeparator,
              { backgroundColor: theme.divider },
            ]}
          />
          <View
            style={styles.intelligenceItem}
            accessible
            accessibilityLabel={`${estadisticas.listas} recetas listas para cocinar`}
          >
            <AppText style={styles.intelligenceNumber}>
              {estadisticas.listas}
            </AppText>
            <AppText style={styles.intelligenceLabel}>para cocinar</AppText>
          </View>
          <View
            style={[
              styles.intelligenceSeparator,
              { backgroundColor: theme.divider },
            ]}
          />
          <View
            style={styles.intelligenceItem}
            accessible
            accessibilityLabel={`${estadisticas.casiListas} recetas a un ingrediente de estar listas`}
          >
            <AppText style={styles.intelligenceNumber}>
              {estadisticas.casiListas}
            </AppText>
            <AppText style={styles.intelligenceLabel}>a 1 ingrediente</AppText>
          </View>
        </View>
      )}

      {/* RECOMENDACIÓN PRINCIPAL */}
      {mejorReceta && (
        <View style={styles.section}>
          <View style={styles.recommendationHeader}>
            <View
              style={[
                styles.recommendationBadge,
                { backgroundColor: theme.iconBg, borderColor: theme.accent },
              ]}
            >
              {/* ✅ FIX 1: fontSize 9 → 10 */}
              <AppText
                style={[
                  styles.recommendationBadgeText,
                  { color: theme.accent },
                ]}
              >
                {modo === "crisis"
                  ? "🔥 CHEF LUNA DECIDIÓ"
                  : "🌙 RECOMENDACIÓN CHEF"}
              </AppText>
            </View>
            <AppText
              style={[styles.recommendationHeadline, { color: theme.text }]}
            >
              {recomendacionPrincipal.titulo}
            </AppText>
            <AppText
              style={[styles.recommendationSubtitle, { color: theme.textMuted }]}
            >
              {recomendacionPrincipal.subtitulo}
            </AppText>
          </View>
          <ChefRecommendationCard
            receta={mejorReceta}
            confianza={confianzaChef}
            razones={razonesChef}
            mensajeChef={mensajeChef}
            modo={modo}
            compraSugerida={compraSugerida}
            onCompraSugerida={irAOportunidad}
            onPreparar={() => {
              router.push({
                pathname: "/receta/[id]",
                params: { id: mejorReceta.id },
              });
            }}
          />
        </View>
      )}

      {/* CARRUSEL */}
      {alternativas && alternativas.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <AppText style={styles.sectionEyebrow}>MÁS OPCIONES</AppText>
              <AppText style={[styles.sectionTitle, { color: theme.text }]}>
                Otras recetas para ti
              </AppText>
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
                    pathname: "/receta/[id]",
                    params: { id: receta.id },
                  });
                }}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* OPORTUNIDAD */}
      {desbloqueo &&
        recetaOportunidad &&
        (() => {
          const nombreIng = nombreBonitoIngrediente(desbloqueo.ingrediente);
          const nombreCorto = nombreIng.split(" ")[0].toLowerCase();
          const nDesbloqueo = cantidadDesbloqueada;

          const label =
            nDesbloqueo >= 2
              ? `🛒 Agregar ${nombreCorto} y desbloquear ${nDesbloqueo} →`
              : `🛒 Agregar ${nombreCorto} y cocinar →`;

          return (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View>
                  <AppText style={styles.sectionEyebrow}>
                    DESBLOQUEO INTELIGENTE
                  </AppText>
                  <AppText style={[styles.sectionTitle, { color: theme.text }]}>
                    Una compra, más opciones
                  </AppText>
                </View>
              </View>
              <ChefOpportunityCard
                receta={recetaOportunidad}
                razones={[
                  `Con ${nombreIng} desbloqueas esta receta`,
                  desbloqueo.razon,
                ]}
                labelBoton={label}
                onPress={irAOportunidad}
              />
            </View>
          );
        })()}

      {/* EMPTY STATE */}
      {ingredientes.length === 0 && (
        <View
          style={[
            styles.emptyCard,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <View style={[styles.emptyIcon, { backgroundColor: theme.iconBg }]}>
            <ShoppingBasket size={30} color={theme.accent} strokeWidth={2} />
          </View>
          <AppText style={[styles.emptyTitle, { color: theme.text }]}>
            Tu despensa está esperando
          </AppText>
          <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
            Agrega lo que tienes en casa y Chef Luna comenzará a encontrar
            recetas para ti.
          </AppText>
          {/* ✅ FIX 2: accessibility en botón Agregar ingredientes */}
          <TouchableOpacity
            activeOpacity={0.86}
            style={[styles.emptyButton, { backgroundColor: theme.accent }]}
            onPress={() => router.push("/(tabs)/despensa")}
            accessibilityRole="button"
            accessibilityLabel="Agregar ingredientes a mi despensa"
          >
            <AppText
              style={[styles.emptyButtonText, { color: theme.primaryText }]}
            >
              Agregar ingredientes
            </AppText>
          </TouchableOpacity>
        </View>
      )}

      <PresupuestoModal
        visible={editandoPresupuesto}
        presupuesto={presupuestoNum}
        onClose={() => setEditandoPresupuesto(false)}
        onSave={setPresupuesto}
      />
    </Screen>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: Spacing.xl,
      paddingTop: 16,
    },
    carouselContainer: { paddingRight: 20, paddingBottom: 10 },
    hero: {
      borderRadius: 28,
      borderWidth: 1,
      padding: 22,
      shadowColor: "#000",
      shadowOpacity: 0.15,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 8 },
      elevation: 6,
    },
    heroTop: { flexDirection: "row", alignItems: "center" },
    chefBadge: {
      width: 54,
      height: 54,
      borderRadius: 18,
      borderWidth: 1,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 14,
      overflow: "hidden",
    },
    chefBadgeImage: { width: "100%", height: "100%" },
    heroIdentity: { flex: 1 },
    eyebrow: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: "900",
      letterSpacing: 2,
    },
    heroTitle: {
      fontSize: 29,
      fontWeight: "900",
      marginTop: 3,
      letterSpacing: -0.6,
    },
    heroMessage: { fontSize: 16, lineHeight: 24, marginTop: 20 },
    heroStats: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 22,
      borderRadius: 18,
      paddingVertical: 15,
      borderWidth: 1,
    },
    heroStat: { flex: 1, alignItems: "center" },
    heroStatValue: { color: theme.accent, fontSize: 18, fontWeight: "900" },
    heroStatLabel: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: "800",
      marginTop: 3,
      textTransform: "uppercase",
    },
    heroDivider: { width: 1, height: 28 },
    todayBanner: {
      marginTop: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: theme.accent,
      borderRadius: 16,
      padding: 14,
      shadowColor: theme.accent,
      shadowOpacity: 0.3,
      shadowRadius: 10,
      elevation: 4,
    },
    todayBannerLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
    todayIconWrap: {
      width: 42,
      height: 42,
      borderRadius: 12,
      backgroundColor: theme.primaryText + "22",
      justifyContent: "center",
      alignItems: "center",
      marginRight: 12,
    },
    todayEyebrow: {
      color: theme.primaryText,
      fontSize: 9,
      fontWeight: "900",
      letterSpacing: 1,
    },
    todayTitle: {
      color: theme.primaryText,
      fontSize: 16,
      fontWeight: "900",
      marginTop: 2,
    },
    section: { marginTop: 30 },
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginBottom: 14,
    },
    sectionEyebrow: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: "900",
      letterSpacing: 1.7,
    },
    sectionTitle: { fontSize: 23, fontWeight: "900", marginTop: 3 },
    sectionActions: { flexDirection: "row", alignItems: "center", gap: 14 },
    scanAction: { fontSize: 13, fontWeight: "900" },
    modeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
    modeCard: {
      width: "48%",
      minHeight: 78,
      flexDirection: "row",
      alignItems: "center",
      borderRadius: 18,
      borderWidth: 1,
      padding: 12,
      position: "relative",
    },
    modeIconWrap: {
      width: 40,
      height: 40,
      borderRadius: 13,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 10,
    },
    modeContent: { flex: 1 },
    modeTitle: { fontSize: 14, fontWeight: "900" },
    modeDescription: { fontSize: 10, marginTop: 3, fontWeight: "700" },
    activeDot: {
      position: "absolute",
      top: 8,
      right: 8,
      width: 7,
      height: 7,
      borderRadius: 99,
    },
    crisisButton: {
      marginTop: 22,
      minHeight: 76,
      flexDirection: "row",
      alignItems: "center",
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.accent,
      paddingHorizontal: 16,
      shadowColor: theme.accent,
      shadowOpacity: 0.15,
      shadowRadius: 10,
      elevation: 4,
    },
    crisisButtonIcon: {
      width: 44,
      height: 44,
      borderRadius: 14,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 14,
    },
    crisisButtonContent: { flex: 1 },
    // ✅ FIX 1: fontSize 8 → 10
    crisisButtonEyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.5 },
    crisisButtonTitle: { fontSize: 18, fontWeight: "900", marginTop: 2 },
    crisisArrow: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: 8,
    },
    intelligenceStrip: {
      marginTop: 24,
      flexDirection: "row",
      borderRadius: Radius.xl,
      borderWidth: 1,
      paddingVertical: 15,
    },
    intelligenceItem: { flex: 1, alignItems: "center" },
    intelligenceNumber: { color: theme.accent, fontWeight: "900", fontSize: 18 },
    // ✅ FIX 1: fontSize 9 → 10
    intelligenceLabel: {
      marginTop: 3,
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: "800",
      textTransform: "uppercase",
      textAlign: "center",
    },
    intelligenceSeparator: { width: 1 },
    recommendationHeader: { marginBottom: 14 },
    recommendationBadge: {
      alignSelf: "flex-start",
      borderWidth: 1,
      borderRadius: 999,
      paddingHorizontal: 11,
      paddingVertical: 6,
    },
    // ✅ FIX 1: fontSize 9 → 10
    recommendationBadgeText: {
      fontSize: 10,
      fontWeight: "900",
      letterSpacing: 1.4,
    },
    recommendationHeadline: {
      fontSize: 24,
      fontWeight: "900",
      marginTop: 11,
      lineHeight: 29,
    },
    recommendationSubtitle: { fontSize: 14, lineHeight: 21, marginTop: 5 },
    emptyCard: {
      marginTop: 28,
      borderRadius: 24,
      borderWidth: 1,
      padding: 24,
      alignItems: "center",
    },
    emptyIcon: {
      width: 64,
      height: 64,
      borderRadius: 21,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 15,
    },
    emptyTitle: { fontSize: 20, fontWeight: "900", textAlign: "center" },
    emptyText: {
      marginTop: 8,
      lineHeight: 21,
      fontSize: 14,
      textAlign: "center",
    },
    emptyButton: {
      marginTop: 20,
      paddingHorizontal: 22,
      paddingVertical: 13,
      borderRadius: 999,
    },
    emptyButtonText: { fontSize: 13, fontWeight: "900" },
  });