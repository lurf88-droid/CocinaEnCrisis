// app/(tabs)/despensa.tsx
import {
  useMemo,
  useState,
  useEffect,
  useDeferredValue,
  useCallback,
} from 'react';
import {
  Alert,
  StyleSheet,
  TouchableOpacity,
  View,
  ScrollView,
  Pressable,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ShoppingBasket,
  Minus,
  Plus,
  ChefHat,
  ArrowRight,
  Sparkles,
  BadgeCheck,
  Banknote,
  Refrigerator,
  Lightbulb,
  Package,
  Drumstick,
  Beef,
  Milk,
  Carrot,
  Apple,
  FlaskConical,
  BottleWine,
  Flame,
  Croissant,
  CakeSlice,
  GlassWater,
  Popcorn,
  Sprout,
  CookingPot,
  Soup,
  X,
  Pencil,
  Search,
  Undo2,
  ChevronDown,
  ChevronUp,
  SearchX,
  Crown,
} from 'lucide-react-native';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { ChefShoppingOpportunityCard } from '@/components/chef/ChefShoppingOpportunityCard';
import { AgregarIngredientesPanel } from '@/components/despensa/AgregarIngredientesPanel';
import { NuevaCompraButton } from '@/components/sesion/NuevaCompraButton';
import { HistorialComprasButton } from '@/components/sesion/HistorialComprasButton';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { IngredientIcon } from '@/components/ingredients/IngredientIcon';

import { useCiudad } from '@/hooks/use-ciudad';
import { useIngredientes } from '@/context/IngredientesContext';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { ChefEngine } from '@/services/chef-engine';
import { Radius, Spacing } from '@/constants/theme';
import { agruparDespensa } from '@/utils/agruparDespensa';
import { obtenerIngrediente } from '@/data/catalogo-ingredientes';
import { PresupuestoModal } from '@/components/PresupuestoModal';
import { aplicarPreferenciasAlimenticias } from '@/utils/preferenciasAlimenticias';
import { useUserPreferences } from '@/context/UserPreferencesContext';
import {
  RECETAS,
  RECETAS_POR_ID,
  normalizarIngrediente,
} from '@/data/recetas';
import { usePremium } from '@/context/PremiumContext';
import { getQuota } from '@/lib/premium/ticketQuota';

const INGREDIENTES_RAPIDOS = [
  'huevo',
  'tortilla',
  'jitomate',
  'frijol',
  'queso',
  'arroz',
  'papa',
  'cebolla',
];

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
  const {
    ingredientes,
    agregarIngrediente,
    agregarIngredientesMuchos,
    eliminarIngrediente,
    presupuesto: presupuestoNum,
    setPresupuesto,
  } = useIngredientes();
  const { buscarRecetas, cargando: cargandoPrecios } = useCiudad();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const {
    preferences,
    isLoaded: preferencesLoaded,
  } = useUserPreferences();
  const insets = useSafeAreaInsets();

  // 🆕 Premium banner state
  const { isPremium, esBeta } = usePremium();
  const tieneAccesoTotal = isPremium || esBeta;
  const [quota, setQuota] = useState<{
    usados: number;
    limite: number;
  } | null>(null);

  useEffect(() => {
    if (tieneAccesoTotal) return;
    let cancelled = false;
    getQuota()
      .then((q) => {
        if (!cancelled) setQuota({ usados: q.usados, limite: q.limite });
      })
      .catch((err) => {
        if (__DEV__) console.warn('[Despensa] getQuota falló:', err);
        if (!cancelled) setQuota(null);
      });
    return () => {
      cancelled = true;
    };
  }, [tieneAccesoTotal]);

  const [editandoPresupuesto, setEditandoPresupuesto] = useState(false);
  const ingredientesDeferred = useDeferredValue(ingredientes);

  // 🆕 Search + collapse + undo
  const [busqueda, setBusqueda] = useState('');
  const [colapsadas, setColapsadas] = useState<Record<string, boolean>>({});
  const [lastRemoved, setLastRemoved] = useState<string | null>(null);

  useEffect(() => {
    if (!lastRemoved) return;
    const timer = setTimeout(() => setLastRemoved(null), 5000);
    return () => clearTimeout(timer);
  }, [lastRemoved]);

  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const resultados = useMemo(() => {
    if (!preferencesLoaded || cargandoPrecios) return [];
    if (!isReady || ingredientesDeferred.length === 0) return [];
    const recetas = buscarRecetas(ingredientesDeferred, presupuestoNum);
    return aplicarPreferenciasAlimenticias(recetas, preferences);
  }, [
    preferencesLoaded,
    cargandoPrecios,
    ingredientesDeferred,
    presupuestoNum,
    buscarRecetas,
    isReady,
    preferences,
  ]);

  const dashboard = useMemo(() => {
    if (!isReady || resultados.length === 0) {
      return {
        mejorReceta: null,
        recetasListas: [],
        recetasParciales: [],
        desbloqueo: null,
        estadisticas: { casiListas: 0 },
      };
    }
    return ChefEngine.dashboard({
      resultados,
      presupuesto: presupuestoNum,
      modo: 'crisis',
    });
  }, [resultados, presupuestoNum, isReady]);

  const {
    mejorReceta,
    recetasListas,
    recetasParciales,
    desbloqueo,
    estadisticas,
  } = dashboard;

  // Cuántas recetas usan cada ingrediente
  const recetasPorIngrediente = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of RECETAS) {
      const ings = (r as any).ingredientes ?? [];
      for (const ing of ings) {
        const id = typeof ing === 'string' ? ing : ing?.id;
        if (!id) continue;
        map.set(id, (map.get(id) ?? 0) + 1);
      }
    }
    return map;
  }, []);

  const ingredientesFiltrados = useMemo(() => {
    const q = busqueda.toLowerCase().trim();
    if (!q) return ingredientesDeferred;
    return ingredientesDeferred.filter((id) => {
      const cat = obtenerIngrediente(id);
      return (
        (cat?.nombre ?? '').toLowerCase().includes(q) ||
        id.toLowerCase().includes(q)
      );
    });
  }, [ingredientesDeferred, busqueda]);

  const despensaAgrupada = useMemo(
    () => agruparDespensa(ingredientesFiltrados),
    [ingredientesFiltrados],
  );

  const sections = useMemo(() => {
    return CATEGORIAS.map((cat) => ({
      title: cat.titulo,
      descripcion: cat.descripcion,
      icon: cat.icon,
      key: cat.key,
      data:
        despensaAgrupada[cat.key as keyof typeof despensaAgrupada] ?? [],
    })).filter((section) => section.data.length > 0);
  }, [despensaAgrupada]);

  const bajarPresupuesto = () =>
    setPresupuesto(Math.max(0, presupuestoNum - 50));
  const subirPresupuesto = () => setPresupuesto(presupuestoNum + 50);

  const recetaOportunidad = useMemo(() => {
    const idObjetivo = desbloqueo?.recetasNuevas?.[0];
    if (!idObjetivo) return null;
    const porId = RECETAS_POR_ID.get(idObjetivo);
    if (porId) return porId;
    const norm = normalizarIngrediente(idObjetivo);
    return (
      RECETAS.find((r) => normalizarIngrediente(r.titulo) === norm) ?? null
    );
  }, [desbloqueo]);

  const nombreIngrediente = useMemo(() => {
    if (!desbloqueo?.ingrediente) return '';
    const delCatalogo = obtenerIngrediente(desbloqueo.ingrediente);
    if (delCatalogo) return delCatalogo.nombre;
    return desbloqueo.ingrediente
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }, [desbloqueo?.ingrediente]);

const cantidadDesbloqueada = useMemo(() => {
  if (!desbloqueo) return 0;
  return desbloqueo.recetasDesbloqueadas ?? desbloqueo.cantidad ?? 0;
}, [desbloqueo]);

  const porcentajePotencial =
    ingredientes.length === 0
      ? 0
      : Math.min(
          100,
          Math.round(
            (recetasListas.length / Math.max(1, resultados.length)) * 100,
          ),
        );

  const mensajeDespensa =
    ingredientes.length === 0
      ? 'Agrega lo que tienes en casa y Chef Luna empezará a encontrar posibilidades.'
      : recetasListas.length > 0
        ? `Ya puedes cocinar ${recetasListas.length} ${
            recetasListas.length === 1 ? 'receta' : 'recetas'
          } con tu despensa actual.`
        : estadisticas.casiListas > 0
          ? `Estás muy cerca: ${estadisticas.casiListas} ${
              estadisticas.casiListas === 1
                ? 'receta está'
                : 'recetas están'
            } a solo un ingrediente.`
          : 'Chef Luna está buscando la mejor combinación con lo que tienes.';

  // Handlers
  const handleRemove = useCallback(
    (id: string) => {
      eliminarIngrediente(id);
      setLastRemoved(id);
    },
    [eliminarIngrediente],
  );

  const handleUndo = useCallback(async () => {
    if (!lastRemoved) return;
    try {
      await agregarIngrediente(lastRemoved);
      setLastRemoved(null);
    } catch {
      Alert.alert('No se pudo restaurar', 'Intenta de nuevo.');
    }
  }, [lastRemoved, agregarIngrediente]);

  const toggleCategoria = useCallback((key: string) => {
    setColapsadas((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const limpiarBusqueda = useCallback(() => setBusqueda(''), []);

  const nombreLastRemoved = useMemo(() => {
    if (!lastRemoved) return '';
    return obtenerIngrediente(lastRemoved)?.nombre ?? lastRemoved;
  }, [lastRemoved]);

  // Handler compra sugerida (async)
  const handleCompraSugerida = useCallback(() => {
  if (!desbloqueo?.ingrediente) return;

  agregarIngrediente(desbloqueo.ingrediente);   // sync

  const idReceta = recetaOportunidad?.id;
  if (idReceta) {
    router.push({
      pathname: '/receta/[id]',
      params: {
        id: idReceta,
        modo: 'oportunidad',
        ingrediente: desbloqueo.ingrediente,
      },
    });
  } else {
    Alert.alert(
      'Ingrediente agregado',
      `Se agregó ${nombreIngrediente} a tu despensa, pero no pude encontrar la receta desbloqueada en el catálogo.`,
      [{ text: 'OK' }],
    );
  }
}, [desbloqueo, recetaOportunidad, agregarIngrediente, nombreIngrediente]);

  const renderHeader = () => (
    <>
      <View
        style={[
          styles.hero,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <View style={styles.heroTop}>
          <View
            style={[
              styles.heroIcon,
              { backgroundColor: theme.iconBg, borderColor: theme.accent },
            ]}
          >
            <ShoppingBasket size={28} color={theme.accent} strokeWidth={2} />
          </View>
          <View style={styles.heroTitleWrap}>
            <AppText style={[styles.eyebrow, { color: theme.accent }]}>
              TU COCINA
            </AppText>
            <AppText style={[styles.heroTitle, { color: theme.text }]}>
              Mi despensa
            </AppText>
          </View>
          <View
            style={[
              styles.budgetControl,
              { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
            ]}
          >
            <View
              style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}
            >
              <AppText style={[styles.budgetLabel, { color: theme.textMuted }]}>
                PRESUPUESTO
              </AppText>
              <Pencil size={9} color={theme.textMuted} strokeWidth={2.5} />
            </View>
            <View style={styles.budgetRow}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.budgetButton,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.cardBorder,
                  },
                ]}
                onPress={bajarPresupuesto}
                hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
                accessibilityRole="button"
                accessibilityLabel={`Bajar presupuesto. Actual ${Math.round(presupuestoNum)} pesos`}
              >
                <Minus size={17} color={theme.accent} strokeWidth={2.5} />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.budgetValueWrap}
                onPress={() => setEditandoPresupuesto(true)}
                accessibilityRole="button"
                accessibilityLabel={`Editar presupuesto. Actual ${Math.round(presupuestoNum)} pesos`}
              >
                <AppText
                  style={[styles.budgetValue, { color: theme.accent }]}
                >
                  ${Math.round(presupuestoNum)}
                </AppText>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.budgetButton,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.cardBorder,
                  },
                ]}
                onPress={subirPresupuesto}
                hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
                accessibilityRole="button"
                accessibilityLabel={`Subir presupuesto. Actual ${Math.round(presupuestoNum)} pesos`}
              >
                <Plus size={17} color={theme.accent} strokeWidth={2.5} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <AppText
          style={[styles.heroDescription, { color: theme.textMuted }]}
        >
          {mensajeDespensa}
        </AppText>
        <View
          style={[
            styles.statsRow,
            { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
          ]}
        >
          <View style={styles.statItem}>
            <AppText style={[styles.statValue, { color: theme.accent }]}>
              {ingredientes.length}
            </AppText>
            <AppText style={[styles.statLabel, { color: theme.textMuted }]}>
              ingredientes
            </AppText>
          </View>
          <View
            style={[styles.statDivider, { backgroundColor: theme.divider }]}
          />
          <View style={styles.statItem}>
            <AppText style={[styles.statValue, { color: theme.accent }]}>
              {recetasListas.length}
            </AppText>
            <AppText style={[styles.statLabel, { color: theme.textMuted }]}>
              listas
            </AppText>
          </View>
          <View
            style={[styles.statDivider, { backgroundColor: theme.divider }]}
          />
          <View style={styles.statItem}>
            <AppText style={[styles.statValue, { color: theme.accent }]}>
              {estadisticas.casiListas}
            </AppText>
            <AppText style={[styles.statLabel, { color: theme.textMuted }]}>
              casi listas
            </AppText>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 16 }}>
        <NuevaCompraButton />
      </View>
      <View style={{ marginTop: 10 }}>
        <HistorialComprasButton />
      </View>

      {!tieneAccesoTotal && quota && (
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push('/premium')}
          style={[
            styles.premiumBanner,
            { backgroundColor: theme.card, borderColor: theme.accent },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Ver planes Premium de Chef Luna"
        >
          <View
            style={[
              styles.premiumIconWrap,
              { backgroundColor: theme.accent + '20' },
            ]}
          >
            <Crown size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText
              style={[styles.premiumEyebrow, { color: theme.accent }]}
            >
              CHEF LUNA PREMIUM
            </AppText>
            <AppText style={[styles.premiumTitle, { color: theme.text }]}>
              {quota.usados === 0
                ? 'Caducidad, plan semanal y más · Ver planes'
                : `${quota.limite - quota.usados} ${
                    quota.limite - quota.usados === 1
                      ? 'escaneo restante'
                      : 'escaneos restantes'
                  } este mes`}
            </AppText>
          </View>
          <ArrowRight size={18} color={theme.accent} strokeWidth={2.5} />
        </TouchableOpacity>
      )}

      {ingredientes.length > 0 && (
        <View
          style={[
            styles.potentialCard,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <View style={styles.potentialHeader}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <AppText style={[styles.sectionEyebrow, { color: theme.accent }]}>
                {porcentajePotencial > 0
                  ? 'POTENCIAL DE TU DESPENSA'
                  : 'ESTADO DE TU DESPENSA'}
              </AppText>
              <AppText style={[styles.potentialTitle, { color: theme.text }]}>
                {recetasListas.length > 0
                  ? 'Ya tienes opciones reales'
                  : estadisticas.casiListas > 0
                    ? 'Estás a un paso de cocinar'
                    : 'Faltan combinar ingredientes'}
              </AppText>
            </View>
            {porcentajePotencial > 0 && (
              <View
                style={[
                  styles.potentialPercentWrap,
                  {
                    backgroundColor: theme.iconBg,
                    borderColor: theme.accent,
                  },
                ]}
              >
                <AppText
                  style={[
                    styles.potentialPercent,
                    { color: theme.accent },
                  ]}
                >
                  {porcentajePotencial}%
                </AppText>
              </View>
            )}
          </View>
          {porcentajePotencial > 0 ? (
            <View
              style={[
                styles.progressTrack,
                { backgroundColor: theme.divider },
              ]}
            >
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${porcentajePotencial}%`,
                    backgroundColor: theme.accent,
                  },
                ]}
              />
            </View>
          ) : (
            <AppText
              style={{
                color: theme.textMuted,
                fontSize: 12,
                marginTop: 8,
                lineHeight: 18,
              }}
            >
              {estadisticas.casiListas > 0
                ? "Te falta muy poco. Revisa la sección de 'Compra estratégica' para ver qué ingrediente te desbloquea recetas."
                : 'Tus ingredientes actuales no forman una receta completa. Prueba agregando más variedad a tu despensa.'}
            </AppText>
          )}
        </View>
      )}

      {/* BUSCADOR */}
      {ingredientes.length > 0 && (
        <View
          style={[
            styles.searchBox,
            { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
          ]}
        >
          <Search size={18} color={theme.textMuted} strokeWidth={2.5} />
          <TextInput
            value={busqueda}
            onChangeText={setBusqueda}
            placeholder="Buscar en tu despensa..."
            placeholderTextColor={theme.textMuted}
            style={[styles.searchInput, { color: theme.text }]}
            autoCorrect={false}
            accessibilityLabel="Buscar en tu despensa"
          />
          {busqueda.length > 0 && (
            <TouchableOpacity
              onPress={limpiarBusqueda}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Limpiar búsqueda"
            >
              <X size={18} color={theme.textMuted} strokeWidth={2.5} />
            </TouchableOpacity>
          )}
        </View>
      )}

      <View style={styles.section}>
        <View
          style={[
            styles.pantryPanel,
            { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
          ]}
        >
          <AgregarIngredientesPanel
            ingredientes={ingredientes}
            onAgregar={agregarIngrediente}
            onEliminar={eliminarIngrediente}
            onAgregarMuchos={agregarIngredientesMuchos}
            ingredientesRapidos={INGREDIENTES_RAPIDOS}
          />
        </View>
      </View>

      {sections.length > 0 && (
        <View style={styles.inventoryDivider}>
          <View
            style={[
              styles.inventoryDividerLine,
              { backgroundColor: theme.divider },
            ]}
          />
          <AppText
            style={[
              styles.inventoryDividerText,
              { color: theme.textMuted },
            ]}
          >
            {busqueda.trim().length > 0
              ? `RESULTADOS (${ingredientesFiltrados.length})`
              : 'TU INVENTARIO'}
          </AppText>
          <View
            style={[
              styles.inventoryDividerLine,
              { backgroundColor: theme.divider },
            ]}
          />
        </View>
      )}
    </>
  );

  const renderFooter = () => (
    <>
      {ingredientes.length > 0 && (
        <TouchableOpacity
          activeOpacity={0.88}
          style={[
            styles.crisisButton,
            { backgroundColor: theme.card, borderColor: theme.accent },
          ]}
          onPress={() => {
            const receta = ChefEngine.salvameLaComida(resultados);
            if (!receta) {
              Alert.alert(
                'Chef Luna necesita un poco más',
                'Todavía no encuentro una receta suficientemente buena.',
              );
              return;
            }
            router.push({ pathname: '/receta/[id]', params: { id: receta.id } });
          }}
          accessibilityRole="button"
          accessibilityLabel="Chef Luna, decide por mí"
        >
          <View
            style={[
              styles.crisisIconWrap,
              { backgroundColor: theme.accent + '20' },
            ]}
          >
            <ChefHat size={24} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.crisisContent}>
            <AppText style={[styles.crisisTitle, { color: theme.text }]}>
              Chef Luna, decide por mí
            </AppText>
          </View>
          <View
            style={[
              styles.crisisArrow,
              { backgroundColor: theme.accent + '20' },
            ]}
          >
            <ArrowRight size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
        </TouchableOpacity>
      )}

      {mejorReceta && (
        <View
          style={[
            styles.quickDecisionCard,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <View style={styles.quickDecisionTop}>
            <View
              style={[styles.quickBadge, { backgroundColor: theme.iconBg }]}
            >
              <Sparkles size={14} color={theme.accent} strokeWidth={2.5} />
              <AppText
                style={[styles.quickBadgeText, { color: theme.accent }]}
              >
                MEJOR OPCIÓN AHORA
              </AppText>
            </View>
          </View>
          <AppText style={[styles.quickTitle, { color: theme.text }]}>
            {mejorReceta.titulo}
          </AppText>
          <View style={styles.quickMetaRow}>
            <View style={styles.quickMeta}>
              <BadgeCheck size={17} color={theme.success} strokeWidth={2.5} />
              <AppText
                style={[styles.quickMetaText, { color: theme.textMuted }]}
              >
                {mejorReceta.compatibilidad}% compatible
              </AppText>
            </View>
            <View style={styles.quickMeta}>
              <Banknote size={17} color={theme.accent} strokeWidth={2.5} />
              <AppText
                style={[styles.quickMetaText, { color: theme.textMuted }]}
              >
                ${Math.round(mejorReceta.costoTotal)}
              </AppText>
            </View>
          </View>
          <TouchableOpacity
            activeOpacity={0.84}
            style={[styles.quickButton, { backgroundColor: theme.primary }]}
            onPress={() =>
              router.push({
                pathname: '/receta/[id]',
                params: { id: mejorReceta.id },
              })
            }
            accessibilityRole="button"
            accessibilityLabel={`Ver receta ${mejorReceta.titulo}`}
          >
            <AppText
              style={[
                styles.quickButtonText,
                { color: theme.primaryText },
              ]}
            >
              Ver receta
            </AppText>
            <ArrowRight
              size={19}
              color={theme.primaryText}
              strokeWidth={2.5}
            />
          </TouchableOpacity>
        </View>
      )}

      {desbloqueo && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <AppText
                style={[styles.sectionEyebrow, { color: theme.accent }]}
              >
                CHEF LUNA SUGIERE
              </AppText>
              <AppText
                style={[styles.sectionTitle, { color: theme.text }]}
              >
                Compra estratégica
              </AppText>
            </View>
          </View>
          <ChefShoppingOpportunityCard
            compra={{
              ingrediente: nombreIngrediente,
              cantidad: cantidadDesbloqueada,
              costo: desbloqueo.costo,
              razon: (desbloqueo.razon ?? '').replace(/[_-]+/g, ' '),
            }}
            receta={recetaOportunidad}
            onPress={handleCompraSugerida}
            onVerReceta={
              recetaOportunidad
                ? () => {
                    router.push({
                      pathname: '/receta/[id]',
                      params: {
                        id: recetaOportunidad.id,
                        modo: 'oportunidad',
                        ingrediente: desbloqueo.ingrediente,
                      },
                    });
                  }
                : undefined
            }
          />
        </View>
      )}

      {ingredientes.length === 0 && (
        <View
          style={[
            styles.emptyState,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <View
            style={[
              styles.emptyIcon,
              { backgroundColor: theme.iconBg, borderColor: theme.accent },
            ]}
          >
            <Refrigerator size={34} color={theme.accent} strokeWidth={2} />
          </View>
          <AppText style={[styles.emptyTitle, { color: theme.text }]}>
            Tu despensa empieza aquí
          </AppText>
          <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
            Agrega ingredientes comunes de tu cocina.
          </AppText>
        </View>
      )}

      {ingredientes.length > 0 && (
        <View
          style={[
            styles.footerInsight,
            { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
          ]}
        >
          <Lightbulb size={22} color={theme.accent} strokeWidth={2.5} />
          <View style={styles.footerInsightContent}>
            <AppText
              style={[styles.footerInsightTitle, { color: theme.text }]}
            >
              Tu despensa está trabajando
            </AppText>
            <AppText
              style={[styles.footerInsightText, { color: theme.textMuted }]}
            >
              Chef Luna encontró {resultados.length} coincidencias,{' '}
              {recetasListas.length} listas y {recetasParciales.length}{' '}
              oportunidades.
            </AppText>
          </View>
        </View>
      )}
    </>
  );

  // ⏳ Guard: esperar a preferencias + precios + isReady
  if (
    !isReady ||
    !preferencesLoaded ||
    cargandoPrecios ||
    (ingredientesDeferred.length === 0 && ingredientes.length > 0)
  ) {
    return (
      <Screen style={styles.container}>
        <SkeletonLoader width={100} height={20} borderRadius={4} />
      </Screen>
    );
  }

  return (
    <>
      <ScrollView
        style={[styles.container, { backgroundColor: theme.background }]}
        contentContainerStyle={{
          paddingHorizontal: Spacing.xl,
          paddingTop: 60,
          paddingBottom: insets.bottom + 130,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {renderHeader()}

        {busqueda.trim().length > 0 && sections.length === 0 && (
          <View style={styles.emptySearch}>
            <SearchX size={32} color={theme.textMuted} strokeWidth={2} />
            <AppText
              style={[styles.emptySearchTitle, { color: theme.text }]}
            >
              No encontramos "{busqueda}"
            </AppText>
            <AppText
              style={[styles.emptySearchText, { color: theme.textMuted }]}
            >
              Intenta con otro nombre o agrega este ingrediente a tu despensa.
            </AppText>
            <TouchableOpacity
              onPress={limpiarBusqueda}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Limpiar búsqueda"
            >
              <AppText
                style={[styles.emptySearchLink, { color: theme.accent }]}
              >
                Limpiar búsqueda
              </AppText>
            </TouchableOpacity>
          </View>
        )}

        {sections.map((section) => {
          const Icon = section.icon;
          const colapsada = !!colapsadas[section.key];
          return (
            <View key={section.key}>
              <TouchableOpacity
                style={[styles.categoryHeader, { marginTop: 20 }]}
                onPress={() => toggleCategoria(section.key)}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel={`${section.title}. ${section.data.length} ingredientes. ${colapsada ? 'Expandir' : 'Colapsar'}`}
                accessibilityState={{ expanded: !colapsada }}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    {
                      backgroundColor: theme.iconBg,
                      borderColor: theme.cardBorder,
                    },
                  ]}
                >
                  <Icon size={18} color={theme.accent} strokeWidth={2.5} />
                </View>
                <View style={styles.categoryHeaderText}>
                  <AppText
                    style={[styles.categoryTitle, { color: theme.text }]}
                  >
                    {section.title}
                  </AppText>
                  <AppText
                    style={[
                      styles.categoryDescription,
                      { color: theme.textMuted },
                    ]}
                  >
                    {section.descripcion}
                  </AppText>
                </View>
                <View
                  style={[
                    styles.categoryCount,
                    { backgroundColor: theme.iconBg },
                  ]}
                >
                  <AppText
                    style={[
                      styles.categoryCountText,
                      { color: theme.accent },
                    ]}
                  >
                    {section.data.length}
                  </AppText>
                </View>
                <View
                  style={[
                    styles.chevron,
                    {
                      backgroundColor: theme.inputBg,
                      borderColor: theme.cardBorder,
                    },
                  ]}
                >
                  {colapsada ? (
                    <ChevronDown
                      size={14}
                      color={theme.accent}
                      strokeWidth={2.5}
                    />
                  ) : (
                    <ChevronUp
                      size={14}
                      color={theme.accent}
                      strokeWidth={2.5}
                    />
                  )}
                </View>
              </TouchableOpacity>

              {!colapsada &&
                section.data.map((id) => {
                  const datos = obtenerIngrediente(id);
                  const recetaCount =
                    recetasPorIngrediente.get(id) ?? 0;
                  return (
                    <Pressable
                      key={id}
                      onPress={() => handleRemove(id)}
                      style={({ pressed }) => [
                        styles.ingredientCard,
                        {
                          backgroundColor: theme.card,
                          borderColor: theme.cardBorder,
                        },
                        pressed && styles.ingredientCardPressed,
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`${datos?.nombre ?? id}, ${
                        recetaCount > 0
                          ? `${recetaCount} ${recetaCount === 1 ? 'receta' : 'recetas'}`
                          : 'disponible'
                      }. Doble toque para eliminar`}
                      accessibilityHint="Elimina este ingrediente de tu despensa"
                    >
                      <View
                        style={[
                          styles.ingredientIconWrap,
                          {
                            backgroundColor: theme.inputBg,
                            borderColor: theme.cardBorder,
                          },
                        ]}
                      >
                        <IngredientIcon id={id} size={38} />
                      </View>
                      <View style={styles.ingredientInfo}>
                        <AppText
                          numberOfLines={1}
                          style={[
                            styles.ingredientName,
                            { color: theme.text },
                          ]}
                        >
                          {datos?.nombre ?? id}
                        </AppText>
                        <View style={styles.ingredientStatusRow}>
                          <View
                            style={[
                              styles.availableDot,
                              { backgroundColor: theme.success },
                            ]}
                          />
                          <AppText
                            style={[
                              styles.availableText,
                              { color: theme.textMuted },
                            ]}
                          >
                            {recetaCount > 0
                              ? `${recetaCount} ${
                                  recetaCount === 1 ? 'receta' : 'recetas'
                                }`
                              : 'Disponible'}
                          </AppText>
                        </View>
                      </View>
                      <View
                        style={[
                          styles.removeButton,
                          { backgroundColor: theme.iconBg },
                        ]}
                      >
                        <X
                          size={14}
                          color={theme.textMuted}
                          strokeWidth={2.5}
                        />
                      </View>
                    </Pressable>
                  );
                })}
            </View>
          );
        })}

        {renderFooter()}
      </ScrollView>

      {/* UNDO BANNER */}
      {lastRemoved && (
        <View
          style={[
            styles.undoBanner,
            {
              backgroundColor: theme.accent,
              shadowColor: '#000',
              bottom: insets.bottom + 100,
            },
          ]}
        >
          <Undo2 size={18} color={theme.primaryText} strokeWidth={2.5} />
          <View style={styles.undoTextWrap}>
            <AppText
              style={[styles.undoText, { color: theme.primaryText }]}
              numberOfLines={1}
            >
              {nombreLastRemoved} eliminado
            </AppText>
          </View>
          <TouchableOpacity
            onPress={handleUndo}
            style={[
              styles.undoButton,
              { backgroundColor: theme.primaryText + '22' },
            ]}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={`Deshacer eliminar ${nombreLastRemoved}`}
          >
            <AppText
              style={[styles.undoButtonText, { color: theme.primaryText }]}
            >
              DESHACER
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
    </>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.background },
    hero: {
      padding: 22,
      borderRadius: 28,
      borderWidth: 1,
      shadowColor: '#000',
      shadowOpacity: 0.15,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
      elevation: 9,
    },
    heroTop: { flexDirection: 'row', alignItems: 'center' },
    heroIcon: {
      width: 52,
      height: 52,
      borderRadius: 17,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 13,
    },
    heroTitleWrap: { flex: 1 },
    eyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
    heroTitle: {
      fontSize: 28,
      fontWeight: '900',
      marginTop: 3,
      letterSpacing: -0.5,
    },
    budgetControl: {
      borderWidth: 1,
      borderRadius: 15,
      paddingHorizontal: 9,
      paddingVertical: 8,
      alignItems: 'center',
    },
    budgetLabel: { fontSize: 7, fontWeight: '900', letterSpacing: 1.2 },
    budgetRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5, gap: 6 },
    budgetButton: {
      width: 28,
      height: 28,
      borderRadius: 9,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    budgetValueWrap: { minWidth: 52, alignItems: 'center' },
    budgetValue: { fontSize: 15, fontWeight: '900' },
    heroDescription: { fontSize: 15, lineHeight: 23, marginTop: 18 },
    statsRow: {
      flexDirection: 'row',
      marginTop: 20,
      paddingVertical: 14,
      borderWidth: 1,
      borderRadius: 17,
    },
    statItem: { flex: 1, alignItems: 'center' },
    statValue: { fontSize: 18, fontWeight: '900' },
    statLabel: {
      fontSize: 9,
      fontWeight: '800',
      marginTop: 3,
      textTransform: 'uppercase',
    },
    statDivider: { width: 1 },
    potentialCard: {
      marginTop: 22,
      borderRadius: 22,
      borderWidth: 1,
      padding: 18,
    },
    potentialHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    potentialTitle: { fontSize: 17, fontWeight: '900', marginTop: 3 },
    potentialPercentWrap: {
      minWidth: 54,
      height: 40,
      borderRadius: 14,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    potentialPercent: { fontWeight: '900', fontSize: 15 },
    progressTrack: {
      height: 8,
      borderRadius: 999,
      marginTop: 18,
      overflow: 'hidden',
    },
    progressFill: { height: '100%', borderRadius: 999 },

    searchBox: {
      marginTop: 16,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      borderWidth: 1,
      borderRadius: 14,
      paddingHorizontal: 12,
    },
    searchInput: {
      flex: 1,
      paddingVertical: 11,
      fontSize: 14,
      fontWeight: '700',
    },

    emptySearch: {
      marginTop: 24,
      alignItems: 'center',
      paddingVertical: 40,
      gap: 12,
      paddingHorizontal: 20,
    },
    emptySearchTitle: {
      fontSize: 16,
      fontWeight: '900',
      textAlign: 'center',
    },
    emptySearchText: {
      fontSize: 12,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 18,
    },
    emptySearchLink: {
      fontSize: 13,
      fontWeight: '900',
      marginTop: 4,
    },

    section: { marginTop: 30 },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 14,
    },
    sectionEyebrow: {
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.6,
    },
    sectionTitle: { fontSize: 23, fontWeight: '900', marginTop: 3 },
    pantryPanel: { borderRadius: 24, borderWidth: 1, padding: 14 },
    crisisButton: {
      marginTop: 24,
      minHeight: 76,
      borderRadius: 20,
      borderWidth: 1,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
      elevation: 4,
    },
    crisisIconWrap: {
      width: 44,
      height: 44,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 14,
    },
    crisisContent: { flex: 1 },
    crisisTitle: { fontSize: 18, fontWeight: '900' },
    crisisArrow: {
      width: 32,
      height: 32,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 8,
    },
    quickDecisionCard: {
      marginTop: 24,
      borderRadius: 24,
      borderWidth: 1,
      padding: 20,
    },
    quickDecisionTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    quickBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      alignSelf: 'flex-start',
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 999,
    },
    quickBadgeText: { fontSize: 8, fontWeight: '900', letterSpacing: 1.3 },
    quickTitle: {
      fontSize: 22,
      fontWeight: '900',
      lineHeight: 27,
      marginTop: 14,
    },
    quickMetaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
      marginTop: 14,
    },
    quickMeta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    quickMetaText: { fontSize: 11, fontWeight: '700' },
    quickButton: {
      marginTop: 18,
      height: 46,
      borderRadius: 15,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
    },
    quickButtonText: { fontSize: 13, fontWeight: '900' },
    emptyState: {
      marginTop: 26,
      padding: 26,
      borderRadius: 24,
      borderWidth: 1,
      alignItems: 'center',
    },
    emptyIcon: {
      width: 66,
      height: 66,
      borderRadius: 21,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: '900',
      marginTop: 16,
      textAlign: 'center',
    },
    emptyText: {
      fontSize: 14,
      lineHeight: 21,
      textAlign: 'center',
      marginTop: 8,
    },
    footerInsight: {
      marginTop: 30,
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
      borderRadius: Radius.xl,
      borderWidth: 1,
      padding: 17,
    },
    footerInsightContent: { flex: 1 },
    footerInsightTitle: { fontSize: 14, fontWeight: '900' },
    footerInsightText: { fontSize: 12, lineHeight: 18, marginTop: 4 },
    inventoryDivider: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginTop: 26,
      marginBottom: 10,
    },
    inventoryDividerLine: { flex: 1, height: 1 },
    inventoryDividerText: {
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.6,
    },
    categoryHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 11,
    },
    categoryIcon: {
      width: 34,
      height: 34,
      borderRadius: 11,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    categoryHeaderText: { flex: 1 },
    categoryTitle: { fontSize: 14, fontWeight: '900' },
    categoryDescription: { fontSize: 9, marginTop: 1 },
    categoryCount: {
      minWidth: 28,
      height: 28,
      borderRadius: 99,
      alignItems: 'center',
      justifyContent: 'center',
    },
    categoryCountText: { fontSize: 12, fontWeight: '900' },
    chevron: {
      width: 28,
      height: 28,
      borderRadius: 14,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 8,
    },
    ingredientCard: {
      width: '100%',
      minHeight: 64,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderRadius: 16,
      padding: 10,
      marginBottom: 8,
    },
    ingredientCardPressed: { opacity: 0.72, transform: [{ scale: 0.98 }] },
    ingredientIconWrap: {
      width: 44,
      height: 44,
      borderRadius: 22,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    ingredientInfo: { flex: 1 },
    ingredientName: { fontSize: 14, fontWeight: '900' },
    ingredientStatusRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    availableDot: {
      width: 6,
      height: 6,
      borderRadius: 99,
      marginRight: 5,
    },
    availableText: { fontSize: 9, fontWeight: '800' },
    removeButton: {
      width: 28,
      height: 28,
      borderRadius: 99,
      alignItems: 'center',
      justifyContent: 'center',
    },
    undoBanner: {
      position: 'absolute',
      left: 16,
      right: 16,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderRadius: 16,
      elevation: 12,
      shadowOpacity: 0.35,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 6 },
    },
    undoTextWrap: { flex: 1, paddingRight: 8 },
    undoText: {
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 0.2,
    },
    undoButton: {
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 10,
    },
    undoButtonText: {
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 0.8,
    },
    premiumBanner: {
      marginTop: 10,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 14,
      borderRadius: 18,
      borderWidth: 1.5,
    },
    premiumIconWrap: {
      width: 42,
      height: 42,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    premiumEyebrow: {
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.6,
    },
    premiumTitle: {
      fontSize: 13,
      fontWeight: '800',
      marginTop: 3,
    },
  });