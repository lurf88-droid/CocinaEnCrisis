// app/(tabs)/index.tsx
// ======================================================
// 🏠 HOME · CHEF LUNA
// ======================================================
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
  type LucideIcon,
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
import { useTheme, type ThemeColors } from "@/context/ThemeContext";
import { RECETAS_POR_ID } from "@/data/recetas";
import { PresupuestoModal } from "@/components/PresupuestoModal";
import type { RecetaConCosto } from "@/types/receta";
import { useChefMode } from "@/context/ChefModeContext";

// ======================================================
// 🧬 TIPOS Y CONSTANTES DE MÓDULO
// ======================================================

type DiaSemana =
  | "Domingo"
  | "Lunes"
  | "Martes"
  | "Miércoles"
  | "Jueves"
  | "Viernes"
  | "Sábado";

const DIAS_SEMANA: readonly DiaSemana[] = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];

const TEXTOS_BOTON: Record<ChefMode, { eyebrow: string; title: string }> = {
  crisis: { eyebrow: "CRISIS", title: "Sálvame la comida" },
  ahorro: { eyebrow: "AHORRO", title: "Cocinar sin gastar" },
  rapido: { eyebrow: "RÁPIDO", title: "Comer en minutos" },
  antojo: { eyebrow: "ANTOJO", title: "Darte un gusto" },
};

const ICONO_POR_MODO: Record<ChefMode, LucideIcon> = {
  crisis: Flame,
  ahorro: Coins,
  rapido: Zap,
  antojo: Heart,
};

interface DesbloqueoData {
  ingrediente: string;
  recetasNuevas?: string[];
  costo?: number;
  razon?: string;
  recetasDesbloqueadas?: number;
  cantidad?: number;
}

// ======================================================
// 🛠 HELPERS
// ======================================================

const nombreBonitoIngrediente = (id: string): string => {
  const delCatalogo = obtenerIngrediente(id)?.nombre;
  if (delCatalogo) return delCatalogo;
  return id.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
};

const encontrarRecetaPorId = (
  id: string,
  resultados: RecetaConCosto[],
  catalogo: RecetaConCosto[],
): RecetaConCosto | null =>
  resultados.find((r) => r.id === id) ??
  catalogo.find((r) => r.id === id) ??
  null;

// ======================================================
// 🧩 SUBCOMPONENTES
// ======================================================

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  theme: ThemeColors;
  styles: ReturnType<typeof createStyles>;
  rightSlot?: React.ReactNode;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  theme,
  styles,
  rightSlot,
}) => (
  <View style={styles.sectionHeader}>
    <View style={{ flex: 1 }}>
      <AppText style={[styles.sectionEyebrow, { color: theme.accent }]}>
        {eyebrow}
      </AppText>
      <AppText style={[styles.sectionTitle, { color: theme.text }]}>
        {title}
      </AppText>
    </View>
    {rightSlot && <View style={styles.sectionActions}>{rightSlot}</View>}
  </View>
);

// ======================================================
// 🏠 PANTALLA PRINCIPAL
// ======================================================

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

  // 🆕 Modo compartido con Chef. En Home solo se lee (no se cambia).
  const { modo } = useChefMode();

  const [editandoPresupuesto, setEditandoPresupuesto] = useState(false);

  // ─── Resultados del motor ───
  const resultados = useMemo<RecetaConCosto[]>(() => {
    if (ingredientes.length === 0) return [];
    const recetas = buscarRecetas(ingredientes, presupuestoNum);
    return aplicarPreferenciasAlimenticias(recetas, preferences) as RecetaConCosto[];
  }, [ingredientes, presupuestoNum, buscarRecetas, preferences]);

  const dashboard = useMemo(() => {
    return ChefEngine.dashboard({
      resultados: resultados as any,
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

  // ─── Estado despensa ───
  const estadoDespensa = useMemo(
    () =>
      calcularEstadoDespensa(
        ingredientes.length,
        recetasListas.length,
        presupuestoNum,
      ),
    [ingredientes.length, recetasListas.length, presupuestoNum],
  );

  // ─── Confianza + mensaje Chef ───
  const confianzaChef = useMemo(
    () =>
      mejorReceta ? Math.max(0, Math.min(100, mejorReceta.compatibilidad)) : 0,
    [mejorReceta],
  );

  const mensajeChef = useMemo(() => {
    if (mejorReceta) {
      return personalidad ?? "Chef Luna encontró una buena opción para hoy.";
    }
    if (ingredientes.length === 0) {
      return "Dime qué tienes en tu cocina y yo me encargo del resto.";
    }
    return "Estoy analizando tu despensa para encontrar la mejor salida.";
  }, [mejorReceta, personalidad, ingredientes.length]);

  // ─── Receta de hoy ───
  const { recetaHoyId, recetaHoy, hoyCompletada, hoyStr } = useMemo(() => {
    const dia = DIAS_SEMANA[new Date().getDay()];
    const id = (menu as Record<string, string | undefined>)[dia];
    const receta = id ? RECETAS_POR_ID.get(id) ?? null : null;
    const completada = Boolean(
      id && (diasCompletados as Record<string, boolean | undefined>)[dia],
    );
    return { recetaHoyId: id, recetaHoy: receta, hoyCompletada: completada, hoyStr: dia };
  }, [menu, diasCompletados]);

  // ─── Oportunidad (desbloqueo) ───
  const desbloqueoData = desbloqueo as Partial<DesbloqueoData> | null;

  const cantidadDesbloqueada = useMemo(() => {
    if (!desbloqueoData) return 0;
    return desbloqueoData.recetasDesbloqueadas ?? desbloqueoData.cantidad ?? 0;
  }, [desbloqueoData]);

  const recetaOportunidad = useMemo<RecetaConCosto | null>(() => {
    const idObjetivo = desbloqueoData?.recetasNuevas?.[0];
    if (!idObjetivo) return null;
    return encontrarRecetaPorId(idObjetivo, resultados, recetasConCosto);
  }, [desbloqueoData, resultados, recetasConCosto]);

  const compraSugerida = useMemo(() => {
    if (!desbloqueoData?.ingrediente) return null;
    return {
      ingrediente: desbloqueoData.ingrediente,
      cantidad: cantidadDesbloqueada,
      recetasNuevas: desbloqueoData.recetasNuevas ?? [],
      costo: desbloqueoData.costo ?? 0,
      razon: desbloqueoData.razon ?? '',
    };
  }, [desbloqueoData, cantidadDesbloqueada]);

  // ─── Callbacks ───
  const irAOportunidad = useCallback(() => {
    if (!desbloqueoData?.ingrediente) {
      Alert.alert(
        "Sin oportunidad",
        "No hay una compra sugerida en este momento.",
        [
          { text: "Cerrar", style: "cancel" },
          {
            text: "Ver recetas",
            onPress: () => router.push("/(tabs)/explore"),
          },
        ],
      );
      return;
    }

    agregarIngrediente(desbloqueoData.ingrediente);

    if (recetaOportunidad) {
      router.push({
        pathname: "/receta/[id]",
        params: { id: String(recetaOportunidad.id) },
      });
      return;
    }

    Alert.alert(
      "Ingrediente agregado",
      `Se agregó ${nombreBonitoIngrediente(
        desbloqueoData.ingrediente,
      )} a tu despensa. Busca la receta en "Recetas" para cocinarla.`,
      [
        { text: "OK" },
        {
          text: "Ver recetas",
          onPress: () => router.push("/(tabs)/explore"),
        },
      ],
    );
  }, [desbloqueoData, recetaOportunidad, agregarIngrediente]);

  const salvarComida = useCallback(() => {
    if (ingredientes.length === 0) {
      router.push("/(tabs)/despensa");
      return;
    }
    if (!mejorReceta) {
      Alert.alert(
        "Chef Luna necesita un poco más",
        "Todavía no encuentro una receta suficientemente buena con tu despensa y presupuesto.",
      );
      return;
    }
    router.push({
      pathname: "/receta/[id]",
      params: { id: String(mejorReceta.id) },
    });
  }, [ingredientes.length, mejorReceta]);

  const abrirPresupuesto = useCallback(
    () => setEditandoPresupuesto(true),
    [],
  );
  const cerrarPresupuesto = useCallback(
    () => setEditandoPresupuesto(false),
    [],
  );

  // ─── Derivados de UI ───
  const botonActual = TEXTOS_BOTON[modo] ?? TEXTOS_BOTON.crisis;
  const IconoBoton = ICONO_POR_MODO[modo] ?? Flame;

  return (
    <Screen style={styles.container}>
      {/* ─── HERO ─── */}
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

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={abrirPresupuesto}
            style={styles.heroStat}
            accessibilityRole="button"
            accessibilityLabel={`Presupuesto actual ${Math.round(
              presupuestoNum,
            )} pesos. Toca para editar`}
            accessibilityHint="Abre el modal para ajustar tu presupuesto semanal"
          >
            <AppText style={styles.heroStatValue}>
              ${Math.round(presupuestoNum)}
            </AppText>
            <View style={styles.inlineRow}>
              <AppText style={styles.heroStatLabel}>presupuesto</AppText>
              <Pencil size={10} color={theme.textMuted} strokeWidth={2.5} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* ─── BANNER HOY ─── */}
      {recetaHoy && (
        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.todayBanner, hoyCompletada && { opacity: 0.65 }]}
          onPress={() =>
            router.push({
              pathname: "/receta/[id]",
              params: { id: String(recetaHoy.id) },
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
            <View style={styles.todayTextWrap}>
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

      {/* ─── CTA PRINCIPAL ─── */}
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
          <AppText style={[styles.crisisButtonEyebrow, { color: theme.accent }]}>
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

      {/* ─── DESPENSA ─── */}
      <View style={styles.section}>
        <SectionHeader
          eyebrow="TU COCINA"
          title="Despensa"
          theme={theme}
          styles={styles}
          rightSlot={
            <TouchableOpacity
              activeOpacity={0.84}
              onPress={() => router.navigate("/scanner")}
              style={styles.scanButton}
              accessibilityRole="button"
              accessibilityLabel="Escanear productos con la cámara"
              accessibilityHint="Abre la cámara para agregar productos por código de barras"
            >
              <Camera size={16} color={theme.textMuted} strokeWidth={2.5} />
              <AppText style={[styles.scanAction, { color: theme.textMuted }]}>
                Escanear
              </AppText>
            </TouchableOpacity>
          }
        />

        <PantryPreview
          ingredientes={ingredientes}
          onAgregar={() => router.push("/(tabs)/despensa")}
        />
        <PantryStatusHero
          porcentaje={estadoDespensa.porcentaje}
          estado={estadoDespensa.estado}
        />
      </View>

      {/* ─── ESTADO CHEF ─── */}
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

      {/* ─── RECOMENDACIÓN PRINCIPAL ─── */}
      {mejorReceta && (
        <View style={styles.section}>
          <View style={styles.recommendationHeader}>
            <View
              style={[
                styles.recommendationBadge,
                { backgroundColor: theme.iconBg, borderColor: theme.accent },
              ]}
            >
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
            onPreparar={() =>
              router.push({
                pathname: "/receta/[id]",
                params: { id: String(mejorReceta.id) },
              })
            }
          />
        </View>
      )}

      {/* ─── CARRUSEL ALTERNATIVAS ─── */}
      {alternativas && alternativas.length > 0 && (
        <View style={styles.section}>
          <SectionHeader
            eyebrow="MÁS OPCIONES"
            title="Otras recetas para ti"
            theme={theme}
            styles={styles}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContainer}
          >
            {alternativas.map((receta) => (
              <AlternativeRecipeCard
                key={receta.id}
                receta={receta}
                onPress={() =>
                  router.push({
                    pathname: "/receta/[id]",
                    params: { id: String(receta.id) },
                  })
                }
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* ─── OPORTUNIDAD ─── */}
      {desbloqueoData?.ingrediente &&
        recetaOportunidad &&
        (() => {
          const nombreIng = nombreBonitoIngrediente(
            desbloqueoData.ingrediente,
          );
          const nombreCorto = nombreIng.split(" ")[0].toLowerCase();
          const nDesbloqueo = cantidadDesbloqueada;

          const label =
            nDesbloqueo >= 2
              ? `🛒 Agregar ${nombreCorto} y desbloquear ${nDesbloqueo} →`
              : `🛒 Agregar ${nombreCorto} y cocinar →`;

          return (
            <View style={styles.section}>
              <SectionHeader
                eyebrow="DESBLOQUEO INTELIGENTE"
                title="Una compra, más opciones"
                theme={theme}
                styles={styles}
              />
              <ChefOpportunityCard
                receta={recetaOportunidad}
                razones={[
                  `Con ${nombreIng} desbloqueas esta receta`,
                  desbloqueoData.razon ?? "",
                ].filter(Boolean)}
                labelBoton={label}
                onPress={irAOportunidad}
              />
            </View>
          );
        })()}

      {/* ─── EMPTY STATE ─── */}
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
        onClose={cerrarPresupuesto}
        onSave={setPresupuesto}
      />
    </Screen>
  );
}

// ======================================================
// 🎨 ESTILOS
// ======================================================

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: Spacing.xl,
      paddingTop: 16,
    },

    inlineRow: { flexDirection: "row", alignItems: "center", gap: 3 },
    todayTextWrap: { flex: 1, paddingRight: 10 },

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
    scanButton: { flexDirection: "row", alignItems: "center", gap: 4 },
    scanAction: { fontSize: 13, fontWeight: "900" },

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