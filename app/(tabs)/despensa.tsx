import { useMemo, useState, useEffect, useDeferredValue } from 'react';
import {
  Alert, StyleSheet, TouchableOpacity, View, SectionList, Pressable
} from 'react-native';
import { router } from 'expo-router';
import { 
  ShoppingBasket, Minus, Plus, ChefHat, ArrowRight, Sparkles, 
  BadgeCheck, Banknote, Refrigerator, Lightbulb, Package, Drumstick, 
  Beef, Milk, Carrot, Apple, FlaskConical, BottleWine, Flame, Croissant, 
  CakeSlice, GlassWater, Popcorn, Sprout, CookingPot, Soup, X 
} from 'lucide-react-native';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { ChefShoppingOpportunityCard } from '@/components/chef/ChefShoppingOpportunityCard';
import PantrySection from '@/components/home/PantrySection';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { IngredientIcon } from '@/components/ingredients/IngredientIcon';

import { useCiudad } from '@/hooks/use-ciudad';
import { useIngredientes } from '@/context/IngredientesContext';
import { useTheme } from '@/context/ThemeContext';
import { ChefEngine } from '@/services/chef-engine';
import { Radius, Spacing } from '@/constants/theme';
import { agruparDespensa } from '@/utils/agruparDespensa';
import { obtenerIngrediente } from '@/data/catalogo-ingredientes';

const INGREDIENTES_RAPIDOS = ['huevo', 'tortilla', 'jitomate', 'frijol', 'queso', 'arroz', 'papa', 'cebolla'];

// 👇 Movemos las categorías aquí para el SectionList
const CATEGORIAS = [
  { key: 'despensa', titulo: 'Fondo de despensa', descripcion: 'Lo básico que siempre ayuda', icon: Package },
  { key: 'proteinas', titulo: 'Proteínas', descripcion: 'Carnes, huevo y otras opciones', icon: Drumstick },
  { key: 'carnes', titulo: 'Carnes', descripcion: 'Res, cerdo y más', icon: Beef },
  { key: 'lacteos', titulo: 'Lácteos', descripcion: 'Leche, queso y derivados', icon: Milk },
  { key: 'verduras', titulo: 'Verduras', descripcion: 'Vegetales de tu cocina', icon: Carrot },
  { key: 'frutas', titulo: 'Frutas', descripcion: 'Frescas y versátiles', icon: Apple },
  { key: 'especias', titulo: 'Especias', descripcion: 'Sabor y aroma', icon: FlaskConical },
  { key: 'condimentos', titulo: 'Condimentos', descripcion: 'Para completar tus platillos', icon: BottleWine },
  { key: 'chiles', titulo: 'Chiles', descripcion: 'Frescos y secos', icon: Flame },
  { key: 'chiles_secos', titulo: 'Chiles secos', descripcion: 'Para salsas y guisos', icon: Flame },
  { key: 'panaderia', titulo: 'Panadería', descripcion: 'Pan, tortillas y similares', icon: Croissant },
  { key: 'reposteria', titulo: 'Repostería', descripcion: 'Ingredientes dulces', icon: CakeSlice },
  { key: 'bebidas', titulo: 'Bebidas', descripcion: 'Lo que tienes para tomar', icon: GlassWater },
  { key: 'refrigerador', titulo: 'Refrigerador', descripcion: 'Productos que mantienes fríos', icon: Refrigerator },
  { key: 'botanas', titulo: 'Botanas', descripcion: 'Snacks y acompañamientos', icon: Popcorn },
  { key: 'proteinas_vegetales', titulo: 'Proteínas vegetales', descripcion: 'Frijol, lenteja, etc.', icon: Sprout },
  { key: 'bases_culinarias', titulo: 'Bases culinarias', descripcion: 'Masa, caldos, etc.', icon: CookingPot },
  { key: 'salsas', titulo: 'Salsas', descripcion: 'Rojas, verdes y más', icon: Soup },
];

export default function DespensaScreen() {
  const { ingredientes, agregarIngrediente, eliminarIngrediente, presupuesto: presupuestoNum, setPresupuesto } = useIngredientes();
  const { buscarRecetas } = useCiudad();
  const { colors: theme } = useTheme();

  const [ingrediente, setIngrediente] = useState('');
  const ingredientesDeferred = useDeferredValue(ingredientes);
  const presupuestoDeferred = useDeferredValue(presupuestoNum);

  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const resultados = useMemo(() => {
    if (!isReady || ingredientesDeferred.length === 0) return [];
    return buscarRecetas(ingredientesDeferred, presupuestoDeferred);
  }, [ingredientesDeferred, presupuestoDeferred, buscarRecetas, isReady]);

  const dashboard = useMemo(() => {
    if (!isReady || resultados.length === 0) {
      return { mejorReceta: null, recetasListas: [], recetasParciales: [], desbloqueo: null, estadisticas: { casiListas: 0 } };
    }
    return ChefEngine.dashboard({ resultados, presupuesto: presupuestoDeferred, modo: 'crisis' });
  }, [resultados, presupuestoDeferred, isReady]);

  const { mejorReceta, recetasListas, recetasParciales, desbloqueo, estadisticas } = dashboard;

  // 👇 Agrupamos los datos para el SectionList
  const despensaAgrupada = useMemo(() => agruparDespensa(ingredientes), [ingredientes]);
  
  const sections = useMemo(() => {
    return CATEGORIAS.map(cat => ({
      title: cat.titulo,
      descripcion: cat.descripcion,
      icon: cat.icon,
      key: cat.key,
      data: despensaAgrupada[cat.key as keyof typeof despensaAgrupada] ?? []
    })).filter(section => section.data.length > 0);
  }, [despensaAgrupada]);

  const bajarPresupuesto = () => setPresupuesto(Math.max(0, presupuestoNum - 50));
  const subirPresupuesto = () => setPresupuesto(presupuestoNum + 50);

  const recetaOportunidad = desbloqueo?.recetasNuevas?.length
    ? (resultados.find(receta => receta.id === desbloqueo.recetasNuevas[0]) ?? null)
    : null;

  const porcentajePotencial = ingredientes.length === 0 ? 0 : Math.min(100, Math.round((recetasListas.length / Math.max(1, resultados.length)) * 100));

  const mensajeDespensa = ingredientes.length === 0
    ? 'Agrega lo que tienes en casa y Chef Luna empezará a encontrar posibilidades.'
    : recetasListas.length > 0
      ? `Ya puedes cocinar ${recetasListas.length} ${recetasListas.length === 1 ? 'receta' : 'recetas'} con tu despensa actual.`
      : estadisticas.casiListas > 0
        ? `Estás muy cerca: ${estadisticas.casiListas} ${estadisticas.casiListas === 1 ? 'receta está' : 'recetas están'} a solo un ingrediente.`
        : 'Chef Luna está buscando la mejor combinación con lo que tienes.';

  // Header (Hero + Potencial + PantrySection)
  const renderHeader = () => (
    <>
      <View style={[styles.hero, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.heroTop}>
          <View style={[styles.heroIcon, { backgroundColor: theme.iconBg, borderColor: theme.accent }]}>
            <ShoppingBasket size={28} color={theme.accent} strokeWidth={2} />
          </View>
          <View style={styles.heroTitleWrap}>
            <AppText style={[styles.eyebrow, { color: theme.accent }]}>TU COCINA</AppText>
            <AppText style={[styles.heroTitle, { color: theme.text }]}>Mi despensa</AppText>
          </View>
          <View style={[styles.budgetControl, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
            <AppText style={[styles.budgetLabel, { color: theme.textMuted }]}>PRESUPUESTO</AppText>
            <View style={styles.budgetRow}>
              <TouchableOpacity activeOpacity={0.8} style={[styles.budgetButton, { backgroundColor: theme.card, borderColor: theme.cardBorder }]} onPress={bajarPresupuesto} hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}>
                <Minus size={17} color={theme.accent} strokeWidth={2.5} />
              </TouchableOpacity>
              <View style={styles.budgetValueWrap}>
                <AppText style={[styles.budgetValue, { color: theme.accent }]}>${Math.round(presupuestoNum)}</AppText>
              </View>
              <TouchableOpacity activeOpacity={0.8} style={[styles.budgetButton, { backgroundColor: theme.card, borderColor: theme.cardBorder }]} onPress={subirPresupuesto}>
                <Plus size={17} color={theme.accent} strokeWidth={2.5} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <AppText style={[styles.heroDescription, { color: theme.textMuted }]}>{mensajeDespensa}</AppText>
        <View style={[styles.statsRow, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
          <View style={styles.statItem}>
            <AppText style={[styles.statValue, { color: theme.accent }]}>{ingredientes.length}</AppText>
            <AppText style={[styles.statLabel, { color: theme.textMuted }]}>ingredientes</AppText>
          </View>
          <View style={[styles.statDivider, { backgroundColor: theme.divider }]} />
          <View style={styles.statItem}>
            <AppText style={[styles.statValue, { color: theme.accent }]}>{recetasListas.length}</AppText>
            <AppText style={[styles.statLabel, { color: theme.textMuted }]}>listas</AppText>
          </View>
          <View style={[styles.statDivider, { backgroundColor: theme.divider }]} />
          <View style={styles.statItem}>
            <AppText style={[styles.statValue, { color: theme.accent }]}>{estadisticas.casiListas}</AppText>
            <AppText style={[styles.statLabel, { color: theme.textMuted }]}>casi listas</AppText>
          </View>
        </View>
      </View>

      {ingredientes.length > 0 && (
        <View style={[styles.potentialCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.potentialHeader}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <AppText style={[styles.sectionEyebrow, { color: theme.accent }]}>
                {porcentajePotencial > 0 ? 'POTENCIAL DE TU DESPENSA' : 'ESTADO DE TU DESPENSA'}
              </AppText>
              <AppText style={[styles.potentialTitle, { color: theme.text }]}>
                {recetasListas.length > 0 ? 'Ya tienes opciones reales' : estadisticas.casiListas > 0 ? 'Estás a un paso de cocinar' : 'Faltan combinar ingredientes'}
              </AppText>
            </View>
            {porcentajePotencial > 0 && (
              <View style={[styles.potentialPercentWrap, { backgroundColor: theme.iconBg, borderColor: theme.accent }]}>
                <AppText style={[styles.potentialPercent, { color: theme.accent }]}>{porcentajePotencial}%</AppText>
              </View>
            )}
          </View>
          {porcentajePotencial > 0 ? (
            <View style={[styles.progressTrack, { backgroundColor: theme.divider }]}>
              <View style={[styles.progressFill, { width: `${porcentajePotencial}%`, backgroundColor: theme.accent }]} />
            </View>
          ) : (
            <AppText style={{ color: theme.textMuted, fontSize: 12, marginTop: 8, lineHeight: 18 }}>
              {estadisticas.casiListas > 0 ? "Te falta muy poco. Revisa la sección de 'Compra estratégica' para ver qué ingrediente te desbloquea recetas." : "Tus ingredientes actuales no forman una receta completa. Prueba agregando más variedad a tu despensa."}
            </AppText>
          )}
        </View>
      )}

      <View style={styles.section}>
        <View style={[styles.pantryPanel, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
          <PantrySection
            ingredientesRapidos={INGREDIENTES_RAPIDOS}
            ingredientes={ingredientes}
            ingrediente={ingrediente}
            setIngrediente={setIngrediente}
            agregarIngrediente={agregarIngrediente}
          />
        </View>
      </View>

      {sections.length > 0 && (
        <View style={styles.inventoryDivider}>
          <View style={[styles.inventoryDividerLine, { backgroundColor: theme.divider }]} />
          <AppText style={[styles.inventoryDividerText, { color: theme.textMuted }]}>TU INVENTARIO</AppText>
          <View style={[styles.inventoryDividerLine, { backgroundColor: theme.divider }]} />
        </View>
      )}
    </>
  );

  // Footer (Salvame, Mejor Opción, Compra, etc)
  const renderFooter = () => (
    <>
      {ingredientes.length > 0 && (
        <TouchableOpacity
          activeOpacity={0.88}
          style={[styles.crisisButton, { backgroundColor: theme.card }]}
          onPress={() => {
            const receta = ChefEngine.salvameLaComida(resultados);
            if (!receta) { Alert.alert('Chef Luna necesita un poco más', 'Todavía no encuentro una receta suficientemente buena.'); return; }
            router.push({ pathname: '/receta/[id]', params: { id: receta.id } });
          }}
        >
          <View style={[styles.crisisIconWrap, { backgroundColor: theme.accent + '20' }]}>
            <ChefHat size={24} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.crisisContent}>
            <AppText style={[styles.crisisTitle, { color: theme.text }]}>Chef Luna, decide por mí</AppText>
          </View>
          <View style={[styles.crisisArrow, { backgroundColor: theme.accent + '20' }]}>
            <ArrowRight size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
        </TouchableOpacity>
      )}

      {mejorReceta && (
        <View style={[styles.quickDecisionCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.quickDecisionTop}>
            <View style={[styles.quickBadge, { backgroundColor: theme.iconBg }]}>
              <Sparkles size={14} color={theme.accent} strokeWidth={2.5} />
              <AppText style={[styles.quickBadgeText, { color: theme.accent }]}>MEJOR OPCIÓN AHORA</AppText>
            </View>
          </View>
          <AppText style={[styles.quickTitle, { color: theme.text }]}>{mejorReceta.titulo}</AppText>
          <View style={styles.quickMetaRow}>
            <View style={styles.quickMeta}>
              <BadgeCheck size={17} color="#8FB276" strokeWidth={2.5} />
              <AppText style={[styles.quickMetaText, { color: theme.textMuted }]}>{mejorReceta.compatibilidad}% compatible</AppText>
            </View>
            <View style={styles.quickMeta}>
              <Banknote size={17} color={theme.accent} strokeWidth={2.5} />
              <AppText style={[styles.quickMetaText, { color: theme.textMuted }]}>${Math.round(mejorReceta.costoTotal)}</AppText>
            </View>
          </View>
          <TouchableOpacity activeOpacity={0.84} style={[styles.quickButton, { backgroundColor: theme.primary }]} onPress={() => router.push({ pathname: '/receta/[id]', params: { id: mejorReceta.id } })}>
            <AppText style={[styles.quickButtonText, { color: theme.primaryText }]}>Ver receta</AppText>
            <ArrowRight size={19} color={theme.primaryText} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      )}

      {desbloqueo && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <AppText style={[styles.sectionEyebrow, { color: theme.accent }]}>CHEF LUNA SUGIERE</AppText>
              <AppText style={[styles.sectionTitle, { color: theme.text }]}>Compra estratégica</AppText>
            </View>
          </View>
          <ChefShoppingOpportunityCard
            compra={{ ingrediente: desbloqueo.ingrediente, cantidad: desbloqueo.cantidad, costo: desbloqueo.costo, razon: desbloqueo.razon }}
            onPress={() => {
              if (!recetaOportunidad) return;
              router.push({ pathname: '/receta/[id]', params: { id: recetaOportunidad.id, modo: 'oportunidad', ingrediente: desbloqueo.ingrediente } });
            }}
          />
        </View>
      )}

      {ingredientes.length === 0 && (
        <View style={[styles.emptyState, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.emptyIcon, { backgroundColor: theme.iconBg, borderColor: theme.accent }]}>
            <Refrigerator size={34} color={theme.accent} strokeWidth={2} />
          </View>
          <AppText style={[styles.emptyTitle, { color: theme.text }]}>Tu despensa empieza aquí</AppText>
          <AppText style={[styles.emptyText, { color: theme.textMuted }]}>Agrega ingredientes comunes de tu cocina.</AppText>
        </View>
      )}

      {ingredientes.length > 0 && (
        <View style={[styles.footerInsight, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
          <Lightbulb size={22} color={theme.accent} strokeWidth={2.5} />
          <View style={styles.footerInsightContent}>
            <AppText style={[styles.footerInsightTitle, { color: theme.text }]}>Tu despensa está trabajando</AppText>
            <AppText style={[styles.footerInsightText, { color: theme.textMuted }]}>
              Chef Luna encontró {resultados.length} coincidencias, {recetasListas.length} listas y {recetasParciales.length} oportunidades.
            </AppText>
          </View>
        </View>
      )}
      <View style={{ height: 120 }} />
    </>
  );

  if (!isReady || ingredientesDeferred.length === 0 && ingredientes.length > 0) {
    return (
      <Screen style={styles.container}>
        <SkeletonLoader width={100} height={20} borderRadius={4} />
      </Screen>
    );
  }

  return (
    <SectionList
      style={[styles.container, { backgroundColor: theme.background }]}
      sections={sections}
      keyExtractor={(item) => item}
      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      contentContainerStyle={{ paddingHorizontal: Spacing.xl, paddingTop: 60 }}
      showsVerticalScrollIndicator={false}
      
      // 👇 Renderizado de la cabecera de cada categoría
      renderSectionHeader={({ section }) => {
        const Icon = section.icon;
        return (
          <View style={[styles.categoryHeader, { marginTop: 20 }]}>
            <View style={[styles.categoryIcon, { backgroundColor: theme.iconBg, borderColor: theme.cardBorder }]}>
              <Icon size={18} color={theme.accent} strokeWidth={2.5} />
            </View>
            <View style={styles.categoryHeaderText}>
              <AppText style={[styles.categoryTitle, { color: theme.text }]}>{section.title}</AppText>
              <AppText style={[styles.categoryDescription, { color: theme.textMuted }]}>{section.descripcion}</AppText>
            </View>
            <View style={[styles.categoryCount, { backgroundColor: theme.iconBg }]}>
              <AppText style={[styles.categoryCountText, { color: theme.accent }]}>{section.data.length}</AppText>
            </View>
          </View>
        );
      }}

      // 👇 Renderizado de cada ingrediente
      renderItem={({ item: id }) => {
        const datos = obtenerIngrediente(id);
        return (
          <Pressable
            onPress={() => eliminarIngrediente(id)}
            style={({ pressed }) => [
              styles.ingredientCard,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
              pressed && styles.ingredientCardPressed,
            ]}
          >
            <View style={[styles.ingredientIconWrap, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
              <IngredientIcon id={id} size={38} />
            </View>
            <View style={styles.ingredientInfo}>
              <AppText numberOfLines={1} style={[styles.ingredientName, { color: theme.text }]}>
                {datos?.nombre ?? id}
              </AppText>
              <View style={styles.ingredientStatusRow}>
                <View style={styles.availableDot} />
                <AppText style={styles.availableText}>Disponible</AppText>
              </View>
            </View>
            <View style={[styles.removeButton, { backgroundColor: theme.iconBg }]}>
              <X size={14} color="#BE9072" strokeWidth={2.5} />
            </View>
          </Pressable>
        );
      }}
      
      // Performance
      initialNumToRender={12}
      maxToRenderPerBatch={12}
      windowSize={5}
      removeClippedSubviews={true}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { padding: 22, borderRadius: 28, borderWidth: 1, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, elevation: 9 },
  heroTop: { flexDirection: 'row', alignItems: 'center' },
  heroIcon: { width: 52, height: 52, borderRadius: 17, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginRight: 13 },
  heroTitleWrap: { flex: 1 },
  eyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
  heroTitle: { fontSize: 28, fontWeight: '900', marginTop: 3, letterSpacing: -0.5 },
  budgetControl: { borderWidth: 1, borderRadius: 15, paddingHorizontal: 9, paddingVertical: 8, alignItems: 'center' },
  budgetLabel: { fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
  budgetRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5, gap: 6 },
  budgetButton: { width: 28, height: 28, borderRadius: 9, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  budgetValueWrap: { minWidth: 52, alignItems: 'center' },
  budgetValue: { fontSize: 15, fontWeight: '900' },
  heroDescription: { fontSize: 15, lineHeight: 23, marginTop: 18 },
  statsRow: { flexDirection: 'row', marginTop: 20, paddingVertical: 14, borderWidth: 1, borderRadius: 17 },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '900' },
  statLabel: { fontSize: 9, fontWeight: '800', marginTop: 3, textTransform: 'uppercase' },
  statDivider: { width: 1 },
  potentialCard: { marginTop: 22, borderRadius: 22, borderWidth: 1, padding: 18 },
  potentialHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  potentialTitle: { fontSize: 17, fontWeight: '900', marginTop: 3 },
  potentialPercentWrap: { minWidth: 54, height: 40, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  potentialPercent: { fontWeight: '900', fontSize: 15 },
  progressTrack: { height: 8, borderRadius: 999, marginTop: 18, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 999 },
  section: { marginTop: 30 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 },
  sectionEyebrow: { fontSize: 9, fontWeight: '900', letterSpacing: 1.6 },
  sectionTitle: { fontSize: 23, fontWeight: '900', marginTop: 3 },
  pantryPanel: { borderRadius: 24, borderWidth: 1, padding: 14 },
  crisisButton: { marginTop: 24, minHeight: 76, borderRadius: 20, borderWidth: 1, borderColor: '#E77924', paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', elevation: 4 },
  crisisIconWrap: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  crisisContent: { flex: 1 },
  crisisTitle: { fontSize: 18, fontWeight: '900' },
  crisisArrow: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  quickDecisionCard: { marginTop: 24, borderRadius: 24, borderWidth: 1, padding: 20 },
  quickDecisionTop: { flexDirection: 'row', justifyContent: 'space-between' },
  quickBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  quickBadgeText: { fontSize: 8, fontWeight: '900', letterSpacing: 1.3 },
  quickTitle: { fontSize: 22, fontWeight: '900', lineHeight: 27, marginTop: 14 },
  quickMetaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 14 },
  quickMeta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  quickMetaText: { fontSize: 11, fontWeight: '700' },
  quickButton: { marginTop: 18, height: 46, borderRadius: 15, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  quickButtonText: { fontSize: 13, fontWeight: '900' },
  emptyState: { marginTop: 26, padding: 26, borderRadius: 24, borderWidth: 1, alignItems: 'center' },
  emptyIcon: { width: 66, height: 66, borderRadius: 21, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 20, fontWeight: '900', marginTop: 16, textAlign: 'center' },
  emptyText: { fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 8 },
  footerInsight: { marginTop: 30, flexDirection: 'row', alignItems: 'flex-start', gap: 12, borderRadius: Radius.xl, borderWidth: 1, padding: 17 },
  footerInsightContent: { flex: 1 },
  footerInsightTitle: { fontSize: 14, fontWeight: '900' },
  footerInsightText: { fontSize: 12, lineHeight: 18, marginTop: 4 },
  // 👇 Estilos de las categorías y los ingredientes (Traídos del PantrySection original)
  inventoryDivider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 26, marginBottom: 10 },
  inventoryDividerLine: { flex: 1, height: 1 },
  inventoryDividerText: { fontSize: 8, fontWeight: '900', letterSpacing: 1.6 },
  categoryHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 11 },
  categoryIcon: { width: 34, height: 34, borderRadius: 11, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  categoryHeaderText: { flex: 1 },
  categoryTitle: { fontSize: 14, fontWeight: '900' },
  categoryDescription: { fontSize: 9, marginTop: 1 },
  categoryCount: { minWidth: 28, height: 28, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
  categoryCountText: { fontSize: 10, fontWeight: '900' },
  ingredientCard: { width: '100%', minHeight: 64, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 16, padding: 10, marginBottom: 8 },
  ingredientCardPressed: { opacity: 0.72, transform: [{ scale: 0.98 }] },
  ingredientIconWrap: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  ingredientInfo: { flex: 1 },
  ingredientName: { fontSize: 14, fontWeight: '900' },
  ingredientStatusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  availableDot: { width: 6, height: 6, borderRadius: 99, backgroundColor: '#8FB276', marginRight: 5 },
  availableText: { color: '#8FB276', fontSize: 9, fontWeight: '800' },
  removeButton: { width: 28, height: 28, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
});