import { useMemo, useState, useEffect, useDeferredValue } from 'react';
import {
  Alert,
  StyleSheet,
  TouchableOpacity,
  View,
  ActivityIndicator,
   TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { 
  ShoppingBasket, Minus, Plus, CheckCircle2, LockOpen, 
  ChefHat, ArrowRight, Sparkles, BadgeCheck, Banknote, 
  Refrigerator, Lightbulb 
} from 'lucide-react-native';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { ChefShoppingOpportunityCard } from '@/components/chef/ChefShoppingOpportunityCard';
import PantrySection from '@/components/home/PantrySection'; // 👈 Sin llaves
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';

import { useCiudad } from '@/hooks/use-ciudad';
import { useIngredientes } from '@/context/IngredientesContext';
import { useTheme } from '@/context/ThemeContext';
import { ChefEngine } from '@/services/chef-engine';
import { Radius, Spacing } from '@/constants/theme';

const INGREDIENTES_RAPIDOS = ['huevo', 'tortilla', 'jitomate', 'frijol', 'queso', 'arroz', 'papa', 'cebolla'];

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

  // 🔎 RESULTADOS
  const resultados = useMemo(() => {
    if (!isReady || ingredientesDeferred.length === 0) return [];
    return buscarRecetas(ingredientesDeferred, presupuestoDeferred);
  }, [ingredientesDeferred, presupuestoDeferred, buscarRecetas, isReady]);

  // 🧠 CHEF LUNA
  const dashboard = useMemo(() => {
    if (!isReady || resultados.length === 0) {
      return { 
        mejorReceta: null, 
        recetasListas: [], 
        recetasParciales: [], 
        desbloqueo: null, 
        estadisticas: { casiListas: 0 } 
      };
    }
    return ChefEngine.dashboard({
      resultados,
      presupuesto: presupuestoDeferred,
      modo: 'crisis',
    });
  }, [resultados, presupuestoDeferred, isReady]);

  const { mejorReceta, recetasListas, recetasParciales, desbloqueo, estadisticas } = dashboard;

  // DESPUÉS
if (!isReady || ingredientesDeferred.length === 0 && ingredientes.length > 0) {
  return (
    <Screen style={styles.container}>
      {/* Hero skeleton */}
      <View style={[styles.hero, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.heroTop}>
          <SkeletonLoader width={52} height={52} borderRadius={17} />
          <View style={{ flex: 1, marginLeft: 13, gap: 8 }}>
            <SkeletonLoader width="40%" height={10} borderRadius={4} />
            <SkeletonLoader width="70%" height={24} borderRadius={6} />
          </View>
          <SkeletonLoader width={90} height={60} borderRadius={15} />
        </View>
        <View style={{ marginTop: 18 }}>
          <SkeletonLoader height={16} borderRadius={4} />
          <View style={{ marginTop: 8 }}>
            <SkeletonLoader width="70%" height={16} borderRadius={4} />
          </View>
        </View>
        <View style={{ marginTop: 20 }}>
          <SkeletonLoader height={60} borderRadius={17} />
        </View>
      </View>
      
      {/* Section skeleton */}
      <View style={{ marginTop: 30 }}>
        <SkeletonLoader width="30%" height={10} borderRadius={4} />
        <View style={{ marginTop: 10 }}>
          <SkeletonLoader width="50%" height={24} borderRadius={6} />
        </View>
        <View style={{ marginTop: 20 }}>
          <SkeletonLoader height={120} borderRadius={24} />
        </View>
      </View>
    </Screen>
  );
}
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

  return (
    <Screen style={styles.container}>
      {/* HERO */}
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
              <TouchableOpacity activeOpacity={0.8} style={[styles.budgetButton, { backgroundColor: theme.card, borderColor: theme.cardBorder }]} onPress={bajarPresupuesto}  hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}>
                <Minus size={17} color={theme.accent} strokeWidth={2.5} />
              </TouchableOpacity>
             <View style={styles.budgetValueWrap}>
  <TextInput
    style={[styles.budgetValue, { color: theme.accent, minWidth: 55, textAlign: 'center', padding: 0 }]}
    keyboardType="number-pad"
    value={String(Math.round(presupuestoNum))}
    onChangeText={(texto) => {
      const limpio = texto.replace(/[^0-9]/g, '');

      if (limpio === '') {
        setPresupuesto(0);
        return;
      }

      const numero = Number(limpio);

      if (Number.isFinite(numero)) {
        setPresupuesto(numero);
      }
    }}
    selectTextOnFocus
    maxLength={9}
  />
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

      {/* POTENCIAL */}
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
              {estadisticas.casiListas > 0 
                ? "Te falta muy poco. Revisa la sección de 'Compra estratégica' para ver qué ingrediente te desbloquea recetas."
                : "Tus ingredientes actuales no forman una receta completa. Prueba agregando más variedad a tu despensa."}
            </AppText>
          )}
        </View>
      )}

      {/* CONTROL DE DESPENSA */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <AppText style={[styles.sectionEyebrow, { color: theme.accent }]}>LO QUE TIENES</AppText>
            <AppText style={[styles.sectionTitle, { color: theme.text }]}>Ingredientes</AppText>
          </View>
        </View>
        <View style={[styles.pantryPanel, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
          <PantrySection
            ingredientesRapidos={INGREDIENTES_RAPIDOS}
            ingredientes={ingredientes}
            ingrediente={ingrediente}
            setIngrediente={setIngrediente}
            agregarIngrediente={agregarIngrediente}
            eliminarIngrediente={eliminarIngrediente}
          />
        </View>
      </View>

      {/* SALVAME LA COMIDA */}
      {ingredientes.length > 0 && (
        <TouchableOpacity
          activeOpacity={0.88}
          style={[styles.crisisButton, { backgroundColor: theme.card }]}
          onPress={() => {
            const receta = ChefEngine.salvameLaComida(resultados);
            if (!receta) {
              Alert.alert('Chef Luna necesita un poco más', 'Todavía no encuentro una receta suficientemente buena.');
              return;
            }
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

      {/* MEJOR OPCIÓN */}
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
          <TouchableOpacity
            activeOpacity={0.84}
            style={[styles.quickButton, { backgroundColor: theme.primary }]}
            onPress={() => router.push({ pathname: '/receta/[id]', params: { id: mejorReceta.id } })}
          >
            <AppText style={[styles.quickButtonText, { color: theme.primaryText }]}>Ver receta</AppText>
            <ArrowRight size={19} color={theme.primaryText} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      )}

      {/* COMPRA ESTRATÉGICA */}
      {desbloqueo && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <AppText style={[styles.sectionEyebrow, { color: theme.accent }]}>CHEF LUNA SUGIERE</AppText>
              <AppText style={[styles.sectionTitle, { color: theme.text }]}>Compra estratégica</AppText>
            </View>
          </View>
          <ChefShoppingOpportunityCard
            compra={{
              ingrediente: desbloqueo.ingrediente,
              cantidad: desbloqueo.cantidad,
              costo: desbloqueo.costo,
              razon: desbloqueo.razon,
            }}
            onPress={() => {
              if (!recetaOportunidad) return;
              router.push({
                pathname: '/receta/[id]',
                params: { id: recetaOportunidad.id, modo: 'oportunidad', ingrediente: desbloqueo.ingrediente },
              });
            }}
          />
        </View>
      )}

      {/* ESTADO VACÍO */}
      {ingredientes.length === 0 && (
        <View style={[styles.emptyState, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.emptyIcon, { backgroundColor: theme.iconBg, borderColor: theme.accent }]}>
            <Refrigerator size={34} color={theme.accent} strokeWidth={2} />
          </View>
          <AppText style={[styles.emptyTitle, { color: theme.text }]}>Tu despensa empieza aquí</AppText>
          <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
            Agrega ingredientes comunes de tu cocina.
          </AppText>
        </View>
      )}

      {/* RESUMEN FINAL */}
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
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.xl, paddingTop: 60, paddingBottom: 120 },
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
});