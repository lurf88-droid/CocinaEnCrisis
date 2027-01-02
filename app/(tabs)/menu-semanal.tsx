import React, { useState, useMemo, useCallback } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  Modal,
  TextInput,
  TouchableWithoutFeedback,
  Platform,
  Image,
  Keyboard,
  ImageSourcePropType,
  FlatList,
} from 'react-native';
import {
  XCircle,
  UtensilsCrossed,
  Banknote,
  BadgeCheck,
  Pencil,
  Wand2,
  RefreshCw,
  CheckCircle2,
  ChevronRight,
  X,
  Search,
  Check,
  AlertTriangle,
  Trash2,
  GlassWater,
  Sparkles,
  ShoppingBasket,
  Printer,
} from 'lucide-react-native';
import { router } from 'expo-router';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useIngredientes } from '@/context/IngredientesContext';
import { useCiudad } from '@/hooks/use-ciudad';
import { formatearPrecio } from '@/data/recetas';
import { Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useWeeklyMenu } from '@/context/WeeklyMenuContext';
import { PresupuestoModal } from '@/components/PresupuestoModal';
import { aplicarPreferenciasAlimenticias } from '@/utils/preferenciasAlimenticias';
import { useUserPreferences } from '@/context/UserPreferencesContext';
import { usePremium } from '@/context/PremiumContext';
import { useSemanaPro } from '@/context/SemanaProContext';
import { generarSemana } from '@/services/semana.service';
import { WowSemanaCard } from '@/components/menu/WowSemanaCard';
import { PREMIUM_COPY } from '@/constants/premium';
import { generarYCompartirPdf } from '@/utils/compartirPdf';
import {
  generarHtmlMenuSemanal,
  type DiaMenuLista,
  type RecetaParaLista,
} from '@/utils/lista-compras';
// 🥗 Nutrición
import { calcularNutricionSemana } from '@/services/nutricion.service';
import { NutricionSemanaCard } from '@/components/menu/NutricionSemanaCard';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'] as const;
type DiaSemana = typeof DIAS[number];
type RecetaConCosto = NonNullable<ReturnType<typeof useCiudad>['recetasConCosto']>[number];
type Theme = ReturnType<typeof useTheme>['colors'];
type TipoMenu = 'todos' | 'vegetariano' | 'vegano' | 'sinGluten' | 'sinLacteos';
type TipoSlot = 'comida' | 'bebida';

const TIPOS_MENU: { key: TipoMenu; label: string; emoji: string }[] = [
  { key: 'todos', label: 'Todos', emoji: '🍽️' },
  { key: 'vegetariano', label: 'Vegetariano', emoji: '🥬' },
  { key: 'vegano', label: 'Vegano', emoji: '🌱' },
  { key: 'sinGluten', label: 'Sin gluten', emoji: '🌾' },
  { key: 'sinLacteos', label: 'Sin lácteos', emoji: '🥛' },
];
function normalizarTexto(texto: string): string {
  return texto.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function indiceHoy(): number {
  return (new Date().getDay() + 6) % 7;
}

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function resolverImagen(imagen: unknown): ImageSourcePropType | null {
  if (!imagen) return null;
  return typeof imagen === 'string' ? { uri: imagen } : (imagen as ImageSourcePropType);
}

function esComida(categoria: string | undefined): boolean {
  return categoria === 'desayuno' || categoria === 'comida' || categoria === 'cena';
}

function esBebida(categoria: string | undefined): boolean {
  return categoria === 'bebida';
}

// ======================================================
// DAY CARD
// ======================================================

interface DayCardProps {
  dia: DiaSemana;
  receta: RecetaConCosto | null;
  bebida: RecetaConCosto | null;
  esHoy: boolean;
  semanaConfirmada: boolean;
  completado: boolean;
  theme: Theme;
  onRemove: (dia: DiaSemana) => void;
  onEdit: (dia: DiaSemana) => void;
  onEditBebida: (dia: DiaSemana) => void;
  onRemoveBebida: (dia: DiaSemana) => void;
  onReiniciarDia: (dia: DiaSemana) => void;
}

const DayCard = React.memo(function DayCard({
  dia,
  receta,
  bebida,
  esHoy,
  semanaConfirmada,
  completado,
  theme,
  onRemove,
  onEdit,
  onEditBebida,
  onRemoveBebida,
  onReiniciarDia,
}: DayCardProps) {
  const styles = useMemo(() => createStyles(theme), [theme]);
  const costo = receta?.costoTotal ?? 0;
  const porciones = receta ? Math.max(1, Number(receta.porciones) || 1) : 1;
  const costoPorPorcion = costo / porciones;
  const imgSrc = useMemo(() => resolverImagen(receta?.imagen), [receta?.imagen]);

  return (
    <View
      style={[
        styles.diaCard,
        { backgroundColor: theme.card, borderColor: theme.cardBorder },
        esHoy && { backgroundColor: theme.iconBg, borderColor: theme.accent, borderWidth: 1.5 },
        completado && { borderColor: theme.success, borderWidth: 1.5 },
      ]}
    >
      <View style={styles.diaHeader}>
        <View style={styles.diaHeaderLeft}>
          <AppText style={[styles.diaNombre, { color: theme.accent }]}>{dia}</AppText>
          {esHoy && (
            <View style={[styles.hoyBadge, { backgroundColor: theme.accent }]}>
              <AppText style={[styles.hoyBadgeText, { color: theme.primaryText }]}>HOY</AppText>
            </View>
          )}
          {completado && (
            <View style={styles.completadoBadge}>
              <CheckCircle2 size={11} color={theme.primaryText} strokeWidth={3} />
              <AppText style={styles.completadoText}>COCINADA</AppText>
            </View>
          )}
        </View>
        {receta && !semanaConfirmada && !completado && (
          <TouchableOpacity
            onPress={() => onRemove(dia)}
            accessibilityLabel={`Quitar receta del ${dia}`}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <XCircle size={20} color={theme.danger} strokeWidth={2.5} />
          </TouchableOpacity>
        )}
      </View>

      {receta ? (
        <View style={[styles.recetaAsignada, completado && { opacity: 0.6 }]}>
          <TouchableOpacity
            style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
            onPress={() => router.push({ pathname: '/receta/[id]', params: { id: receta.id } })}
            activeOpacity={0.7}
          >
            <View style={[styles.recetaImgWrapper, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
              {imgSrc ? (
                <Image source={imgSrc} style={styles.recetaImg} />
              ) : (
                <View style={styles.recetaImgPlaceholder}>
                  <UtensilsCrossed size={20} color={theme.textMuted} />
                </View>
              )}
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <AppText style={[styles.recetaTitulo, { color: theme.text }]} numberOfLines={1}>
                {receta.titulo}
              </AppText>
              <View style={styles.recetaCostoRow}>
                <Banknote size={12} color={theme.success} />
                <AppText style={styles.recetaCosto}>{formatearPrecio(costo)}</AppText>
              </View>
              <AppText style={styles.recetaPorcion}>
                {porciones} {porciones === 1 ? 'porción' : 'porciones'} · {formatearPrecio(costoPorPorcion)} c/u
              </AppText>
            </View>
          </TouchableOpacity>

          {!semanaConfirmada && !completado && (
            <TouchableOpacity onPress={() => onEdit(dia)} style={{ padding: 8 }}>
              <Pencil size={18} color={theme.textMuted} />
            </TouchableOpacity>
          )}

          {completado && (
            <TouchableOpacity
              onPress={() => onReiniciarDia(dia)}
              style={{ padding: 8 }}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <RefreshCw size={16} color={theme.textMuted} strokeWidth={2.5} />
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.addButton, { borderColor: theme.cardBorder }]}
          onPress={() => onEdit(dia)}
          disabled={semanaConfirmada}
        >
          <UtensilsCrossed size={20} color={semanaConfirmada ? theme.textMuted : theme.accent} strokeWidth={2} />
          <AppText style={[styles.addButtonText, { color: semanaConfirmada ? theme.textMuted : theme.accent }]}>
            {semanaConfirmada ? 'Sin asignar' : 'Asignar receta'}
          </AppText>
        </TouchableOpacity>
      )}

      <View style={styles.bebidaRow}>
        {bebida ? (
          <>
            <TouchableOpacity
              style={[styles.bebidaChip, { borderColor: theme.cardBorder, backgroundColor: theme.inputBg }]}
              onPress={() => router.push({ pathname: '/receta/[id]', params: { id: bebida.id } })}
              activeOpacity={0.7}
            >
              <GlassWater size={15} color={theme.accent} strokeWidth={2.5} />
              <AppText style={[styles.bebidaNombre, { color: theme.text }]} numberOfLines={1}>
                {bebida.titulo}
              </AppText>
              <AppText style={styles.bebidaCosto}>{formatearPrecio(bebida.costoTotal)}</AppText>
            </TouchableOpacity>
            {!semanaConfirmada && (
              <TouchableOpacity
                onPress={() => onRemoveBebida(dia)}
                style={styles.bebidaRemoveBtn}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <XCircle size={16} color={theme.danger} strokeWidth={2.5} />
              </TouchableOpacity>
            )}
          </>
        ) : (
          !semanaConfirmada && (
            <TouchableOpacity
              style={[styles.bebidaAdd, { borderColor: theme.cardBorder }]}
              onPress={() => onEditBebida(dia)}
            >
              <GlassWater size={13} color={theme.textMuted} strokeWidth={2} />
              <AppText style={[styles.bebidaAddText, { color: theme.textMuted }]}>Agregar bebida</AppText>
            </TouchableOpacity>
          )
        )}
      </View>
    </View>
  );
});

// ======================================================
// RECIPE ROW (modal)
// ======================================================

interface RecipeRowProps {
  item: RecetaConCosto;
  isSelected: boolean;
  fueraDePresupuesto: boolean;
  theme: Theme;
  onSelect: (id: string) => void;
}

const RecipeRow = React.memo(function RecipeRow({
  item,
  isSelected,
  fueraDePresupuesto,
  theme,
  onSelect,
}: RecipeRowProps) {
  const styles = useMemo(() => createStyles(theme), [theme]);
  const porciones = Math.max(1, Number(item.porciones) || 1);
  const costoPorPorcion = item.costoTotal / porciones;
  const colorCosto = fueraDePresupuesto ? theme.danger : theme.success;

  return (
    <TouchableOpacity
      style={[
        styles.modalItem,
        { borderBottomColor: theme.divider },
        isSelected && { backgroundColor: theme.iconBg, borderRadius: 12 },
      ]}
      onPress={() => onSelect(item.id)}
      activeOpacity={0.7}
    >
      <View style={{ flex: 1, paddingRight: 10, opacity: fueraDePresupuesto ? 0.5 : 1 }}>
        <AppText style={[styles.modalItemText, { color: theme.text }]} numberOfLines={1}>
          {item.titulo}
        </AppText>
        <View style={styles.modalItemMeta}>
          <Banknote size={11} color={colorCosto} />
          <AppText style={[styles.modalItemCosto, { color: colorCosto }]}>
            {formatearPrecio(item.costoTotal)}
          </AppText>
          <AppText style={[styles.modalItemSub, { color: theme.textMuted }]}>
            · {porciones} porc · {formatearPrecio(costoPorPorcion)} c/u
          </AppText>
        </View>
      </View>
      {isSelected ? <Check size={20} color={theme.accent} strokeWidth={3} /> : <ChevronRight size={20} color={theme.accent} strokeWidth={2.5} />}
    </TouchableOpacity>
  );
});

// ======================================================
// SCREEN
// ======================================================

export default function MenuSemanalScreen() {
  const {
    menu,
    bebidas,
    asignarReceta,
    asignarBebida,
    limpiarMenu,
    semanaConfirmada,
    confirmarMenu,
    diasCompletados,
    reiniciarDia,
  } = useWeeklyMenu();

  const { presupuesto, setPresupuesto, agregarAlCarrito, ingredientes } = useIngredientes();
  const { recetasConCosto: recetasConCostoRaw, buscarRecetas } = useCiudad();
  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;
  const {
    ultimaSemana,
    ahorroAcumulado,
    puedeGenerar,
    guardarGeneracion,
    registrarConfirmacion,
  } = useSemanaPro();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { preferences } = useUserPreferences();

  const [tipoMenu, setTipoMenu] = useState<TipoMenu>('todos');
  const [diaSeleccionado, setDiaSeleccionado] = useState<DiaSemana | null>(null);
  const [tipoSlot, setTipoSlot] = useState<TipoSlot>('comida');
  const [busqueda, setBusqueda] = useState('');
  const [editandoPresupuesto, setEditandoPresupuesto] = useState(false);
  const [mostrarWow, setMostrarWow] = useState(false);
  const [generandoPdf, setGenerandoPdf] = useState(false);
  const [generandoSemana, setGenerandoSemana] = useState(false);
 const recetasConCosto = useMemo(() => {
  const prefsEfectivas =
    tipoMenu === 'todos'
      ? preferences
      : {
          ...preferences,
          ...(tipoMenu === 'vegetariano' && { vegetariano: true }),
          ...(tipoMenu === 'vegano' && { vegano: true }),
          ...(tipoMenu === 'sinGluten' && { sinGluten: true }),
          ...(tipoMenu === 'sinLacteos' && { sinLacteos: true }),
        };
  return aplicarPreferenciasAlimenticias(recetasConCostoRaw, prefsEfectivas);
}, [recetasConCostoRaw, preferences, tipoMenu]);

  const prefsActivas = useMemo(() => {
    const arr: string[] = [];
    if (preferences.vegetariano) arr.push('vegetariano');
    if (preferences.vegano) arr.push('vegano');
    if (preferences.sinGluten) arr.push('sin gluten');
    if (preferences.sinLacteos) arr.push('sin lácteos');
    return arr;
  }, [preferences]);

const stats = useMemo(() => {
  let total = 0;
  let planificados = 0;
  let sinCosto = 0;
  let porciones = 0;
  let comidasPlanificadas = 0;
  let bebidasPlanificadas = 0;
  const recetas: RecetaConCosto[] = [];

  for (const dia of DIAS) {
    const idComida = menu[dia];
    const idBebida = bebidas[dia];

    if (idComida || idBebida) planificados++;
    if (idComida) comidasPlanificadas++;
    

      if (idComida) {
        const r = recetasConCostoRaw.find((x) => x?.id === idComida);
        if (r && Number.isFinite(r.costoTotal)) {
          total += r.costoTotal;
          porciones += Math.max(1, Number(r.porciones) || 1);
          recetas.push(r);
        } else {
          sinCosto++;
        }
      }

      if (idBebida) {
        bebidasPlanificadas++;
        const rb = recetasConCostoRaw.find((x) => x?.id === idBebida);
        if (rb && Number.isFinite(rb.costoTotal)) {
          total += rb.costoTotal;
          porciones += Math.max(1, Number(rb.porciones) || 1);
          recetas.push(rb);
        } else {
          sinCosto++;
        }
      }
    }

    return {
      totalSemanal: total,
      recetasSeleccionadas: recetas,
      diasPlanificados: planificados,
       comidasPlanificadas,
      diasLibres: DIAS.length - planificados,
      recetasSinCosto: sinCosto,
      totalPorciones: porciones,
      bebidasPlanificadas,
      restante: presupuesto - total,
    };
  }, [menu, bebidas, recetasConCostoRaw, presupuesto]);

const {
  totalSemanal,
  recetasSeleccionadas,
  diasPlanificados,
  diasLibres,
  recetasSinCosto,
  totalPorciones,
  comidasPlanificadas,
  bebidasPlanificadas,
  restante,
} = stats;

  const indiceHoyVal = useMemo(() => indiceHoy(), []);

  // ======================================================
  // 🥗 NUTRICIÓN DE LA SEMANA
  // ======================================================

  const nutricionSemana = useMemo(() => {
    const dias: Record<string, RecetaConCosto[]> = {};
    for (const dia of DIAS) {
      const arr: RecetaConCosto[] = [];
      const idC = menu[dia];
      const idB = bebidas[dia];
      if (idC) {
        const r = recetasConCostoRaw.find((x) => x?.id === idC);
        if (r) arr.push(r);
      }
      if (idB) {
        const rb = recetasConCostoRaw.find((x) => x?.id === idB);
        if (rb) arr.push(rb);
      }
      dias[dia] = arr;
    }
    return calcularNutricionSemana(dias as any);
  }, [menu, bebidas, recetasConCostoRaw]);

  // ======================================================
  // FILTROS Y MODAL
  // ======================================================

  const recetasFiltradas = useMemo(() => {
    const q = normalizarTexto(busqueda);
    const pool = tipoSlot === 'bebida'
      ? recetasConCosto.filter((r) => esBebida(r.categoria))
      : recetasConCosto.filter((r) => !esBebida(r.categoria));
    return pool
      .filter((r) => r?.id && Number.isFinite(r.costoTotal) && r.costoTotal > 0)
      .filter((r) => !q || normalizarTexto(r.titulo || '').includes(q))
      .sort((a, b) => a.costoTotal - b.costoTotal);
  }, [busqueda, recetasConCosto, tipoSlot]);

  const costoDiaActual = useMemo(() => {
    if (!diaSeleccionado) return 0;
    if (tipoSlot === 'bebida') {
      const id = bebidas[diaSeleccionado];
      if (!id) return 0;
      return recetasConCostoRaw.find((r) => r?.id === id)?.costoTotal ?? 0;
    }
    const id = menu[diaSeleccionado];
    if (!id) return 0;
    return recetasConCostoRaw.find((r) => r?.id === id)?.costoTotal ?? 0;
  }, [diaSeleccionado, menu, bebidas, recetasConCostoRaw, tipoSlot]);

  const presupuestoDisponible = presupuesto - totalSemanal + costoDiaActual;

  const idRecetaActual = diaSeleccionado
    ? (tipoSlot === 'bebida' ? bebidas[diaSeleccionado] : menu[diaSeleccionado]) ?? null
    : null;

  const recetasNoCumplenFiltro = useMemo(() => {
    if (tipoMenu === 'todos') return 0;
    const idsFiltrados = new Set(recetasConCosto.map((r) => r.id));
    return recetasSeleccionadas.filter((r) => !idsFiltrados.has(r.id)).length;
  }, [tipoMenu, recetasConCosto, recetasSeleccionadas]);

  const abrirModalDia = useCallback(
    (dia: DiaSemana) => {
      if (semanaConfirmada) return;
      setDiaSeleccionado(dia);
      setTipoSlot('comida');
      setBusqueda('');
    },
    [semanaConfirmada],
  );

  const abrirModalBebida = useCallback(
    (dia: DiaSemana) => {
      if (semanaConfirmada) return;
      setDiaSeleccionado(dia);
      setTipoSlot('bebida');
      setBusqueda('');
    },
    [semanaConfirmada],
  );

  const cerrarModalDia = useCallback(() => {
    setDiaSeleccionado(null);
    setBusqueda('');
    Keyboard.dismiss();
  }, []);

  const handleOpenEditBudget = useCallback(() => {
    setEditandoPresupuesto(true);
  }, []);

  const generarMenuAutomatico = useCallback(
    (soloVacios: boolean) => {
      if (semanaConfirmada) return;
      if (presupuesto <= 0) {
        Alert.alert('Sin presupuesto', 'Ajusta tu presupuesto tocando la tarjeta superior.');
        return;
      }

      const comidasPool = recetasConCosto.filter(
        (r) =>
          r?.id &&
          Number.isFinite(r.costoTotal) &&
          r.costoTotal > 0 &&
          r.costoTotal <= presupuesto &&
          esComida(r.categoria),
      );
      const bebidasPool = recetasConCosto.filter(
        (r) =>
          r?.id &&
          Number.isFinite(r.costoTotal) &&
          r.costoTotal > 0 &&
          r.costoTotal <= presupuesto &&
          esBebida(r.categoria),
      );

      if (comidasPool.length === 0) {
        const tipoLabel = TIPOS_MENU.find((t) => t.key === tipoMenu)?.label.toLowerCase();
        Alert.alert(
          'Sin comidas disponibles',
          tipoMenu !== 'todos'
            ? `Ninguna comida ${tipoLabel} cabe en tu presupuesto actual. Cambia el filtro o ajusta el presupuesto.`
            : 'Ninguna comida cabe en tu presupuesto actual.',
        );
        return;
      }

      const diasObjetivo = soloVacios
        ? DIAS.filter((d) => !menu[d] && !bebidas[d])
        : [...DIAS];
      if (diasObjetivo.length === 0) return;

      let gastoActual = 0;
      if (soloVacios) {
        for (const dia of DIAS) {
          const idC = menu[dia];
          const idB = bebidas[dia];
          if (idC) {
            const r = recetasConCostoRaw.find((x) => x?.id === idC);
            if (r) gastoActual += r.costoTotal;
          }
          if (idB) {
            const r = recetasConCostoRaw.find((x) => x?.id === idB);
            if (r) gastoActual += r.costoTotal;
          }
        }
      }

      let disponible = presupuesto - gastoActual;
      const comidasShuffled = shuffle(comidasPool);
      const bebidasShuffled = shuffle(bebidasPool);

      const seleccionComidas: (string | null)[] = [];
      const comidasUsadas = new Set<string>();
      for (const receta of comidasShuffled) {
        if (seleccionComidas.length >= diasObjetivo.length) break;
        if (comidasUsadas.has(receta.id)) continue;
        if (receta.costoTotal > disponible) continue;
        seleccionComidas.push(receta.id);
        comidasUsadas.add(receta.id);
        disponible -= receta.costoTotal;
      }

      if (seleccionComidas.length === 0) {
        Alert.alert(
          'Sin combinaciones',
          tipoMenu !== 'todos'
            ? `No se pudo armar un menú ${TIPOS_MENU.find((t) => t.key === tipoMenu)?.label.toLowerCase()} dentro del presupuesto.`
            : 'No se pudo armar un menú dentro del presupuesto.',
        );
        return;
      }

      const seleccionBebidas: (string | null)[] = [];
      const bebidasUsadas = new Set<string>();

      for (const b of bebidasShuffled) {
        if (seleccionBebidas.length >= diasObjetivo.length) break;
        if (bebidasUsadas.has(b.id)) continue;
        if (b.costoTotal > disponible) continue;
        seleccionBebidas.push(b.id);
        bebidasUsadas.add(b.id);
        disponible -= b.costoTotal;
      }

      if (seleccionBebidas.length > 0 && seleccionBebidas.length < diasObjetivo.length) {
        const masBarata = [...bebidasPool].sort((a, b) => a.costoTotal - b.costoTotal)[0];
        if (masBarata && masBarata.costoTotal <= disponible) {
          while (seleccionBebidas.length < diasObjetivo.length && masBarata.costoTotal <= disponible) {
            seleccionBebidas.push(masBarata.id);
            disponible -= masBarata.costoTotal;
          }
        }
      }

      diasObjetivo.forEach((dia, i) => {
        asignarReceta(dia, seleccionComidas[i] ?? null);
        asignarBebida(dia, seleccionBebidas[i] ?? null);
      });

      if (seleccionComidas.length < diasObjetivo.length) {
        Alert.alert(
          'Menú parcial',
          `Se asignaron ${seleccionComidas.length} de ${diasObjetivo.length} comidas. Bebidas: ${seleccionBebidas.length}.`,
        );
      } else if (seleccionBebidas.length === 0 && bebidasPool.length > 0) {
        Alert.alert(
          'Comidas listas',
          'No alcanzó el presupuesto para las bebidas. Puedes agregarlas manualmente o subir el presupuesto.',
        );
      } else if (seleccionBebidas.length < diasObjetivo.length && bebidasPool.length > 0) {
        Alert.alert(
          'Menú armado',
          `Comidas completas. Bebidas: ${seleccionBebidas.length} de ${diasObjetivo.length} días.`,
        );
      }
    },
    [semanaConfirmada, presupuesto, recetasConCosto, recetasConCostoRaw, menu, bebidas, asignarReceta, asignarBebida, tipoMenu],
  );

  const handleAutoGenerar = useCallback(() => {
    if (semanaConfirmada) return;
    if (presupuesto <= 0) {
      Alert.alert('Sin presupuesto', 'Ajusta tu presupuesto tocando la tarjeta superior.');
      return;
    }
    if (diasPlanificados === 0) return generarMenuAutomatico(false);
    if (diasLibres === 0) {
      Alert.alert('Menú completo', '¿Regenerar el menú completo?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Regenerar', onPress: () => generarMenuAutomatico(false) },
      ]);
      return;
    }
    Alert.alert('Generar menú', `Tienes ${diasLibres} días libres.`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Llenar vacíos', onPress: () => generarMenuAutomatico(true) },
      { text: 'Regenerar todo', onPress: () => generarMenuAutomatico(false) },
    ]);
  }, [semanaConfirmada, presupuesto, diasPlanificados, diasLibres, generarMenuAutomatico]);

  // ======================================================
  // ✨ GENERAR SEMANA CON CHEF LUNA
  // ======================================================

    const handleGenerarSemanaPro = useCallback(async () => {
    if (semanaConfirmada || generandoSemana) return;

    const { ok } = puedeGenerar(isPremium);
    if (!ok) {
      Alert.alert(
        '✨ Semana con Chef Luna es Premium',
        PREMIUM_COPY.alertaSemanaPro(),
        [
          { text: 'Después', style: 'cancel' },
          {
            text: 'Usar combinación al azar',
            onPress: () => handleAutoGenerar(),
          },
        ],
      );
      return;
    }

    if (presupuesto <= 0) {
      Alert.alert('Sin presupuesto', 'Ajusta tu presupuesto tocando la tarjeta superior.');
      return;
    }

    if (ingredientes.length === 0) {
      Alert.alert(
        'Agrega ingredientes primero',
        'Chef Luna necesita saber qué tienes en tu despensa para optimizar tu semana.',
      );
      return;
    }

    setGenerandoSemana(true);
    try {
      const resultadosRaw = buscarRecetas(ingredientes, presupuesto);
      const resultados = aplicarPreferenciasAlimenticias(resultadosRaw, preferences);
      const diasOcupados = DIAS.filter((d) => menu[d]) as DiaSemana[];

      const propuesta = generarSemana({
        resultados,
        presupuesto,
        diasOcupados,
      });

      if (!propuesta) {
        generarMenuAutomatico(false);
        Alert.alert(
          'Menú generado',
          'No se pudo optimizar con Chef Luna, pero armamos una combinación con lo disponible. Puedes ajustar manualmente.',
        );
        return;
      }

      propuesta.dias.forEach((d) => {
        asignarReceta(d.dia, d.recetaId);
      });

      const bebidasPool = resultados.filter(
        (r) =>
          r?.id &&
          Number.isFinite(r.costoTotal) &&
          r.costoTotal > 0 &&
          esBebida(r.categoria),
      );

      if (bebidasPool.length > 0) {
        const costoComidasExistentes = DIAS.reduce((sum, dia) => {
          const id = menu[dia];
          if (!id) return sum;
          const r = recetasConCostoRaw.find((x) => x.id === id);
          return sum + (r && Number.isFinite(r.costoTotal) ? r.costoTotal : 0);
        }, 0);

        const costoComidasNuevas = propuesta.dias.reduce((sum, d) => {
          const rec = resultados.find((r) => r.id === d.recetaId);
          return sum + (rec && Number.isFinite(rec.costoTotal) ? rec.costoTotal : 0);
        }, 0);

        let disponibleBebidas = Math.max(
          0,
          presupuesto - costoComidasExistentes - costoComidasNuevas,
        );

        const bebidasOrdenadas = [...bebidasPool].sort(
          (a, b) => a.costoTotal - b.costoTotal,
        );
        const bebidasUsadas = new Set<string>();

        propuesta.dias.forEach((d) => {
          if (bebidas[d.dia]) return;

          const distinta = bebidasOrdenadas.find(
            (b) => !bebidasUsadas.has(b.id) && b.costoTotal <= disponibleBebidas,
          );

          if (distinta) {
            bebidasUsadas.add(distinta.id);
            disponibleBebidas -= distinta.costoTotal;
            asignarBebida(d.dia, distinta.id);
            return;
          }

          const cualquier = bebidasOrdenadas.find(
            (b) => b.costoTotal <= disponibleBebidas,
          );

          if (cualquier) {
            disponibleBebidas -= cualquier.costoTotal;
            asignarBebida(d.dia, cualquier.id);
          }
        });
      }

      await guardarGeneracion({
        generadaEn: propuesta.generadaEn,
        ahorroEstimado: propuesta.ahorroEstimado,
        costoTotal: propuesta.costoTotal,
        costoCompra: propuesta.costoCompra,
        valorDespensa: propuesta.valorDespensa,
        diasCount: propuesta.dias.length,
        recetasUsadas: propuesta.dias.map((d) => d.recetaId),
      });

      setMostrarWow(true);
    } finally {
      setGenerandoSemana(false);
    }
  }, [
    semanaConfirmada,
    generandoSemana,
    puedeGenerar,
    isPremium,
    presupuesto,
    ingredientes,
    buscarRecetas,
    preferences,
    menu,
    bebidas,
    asignarReceta,
    asignarBebida,
    recetasConCostoRaw,
    guardarGeneracion,
    handleAutoGenerar,
  ]);
  // ======================================================
  // ✅ CONFIRMAR MENÚ
  // ======================================================

  const procesarConfirmacion = useCallback(() => {
    if (recetasSeleccionadas.length === 0) {
      Alert.alert('Sin recetas válidas', 'No hay recetas con precio disponible para confirmar.');
      return;
    }
    setPresupuesto(Math.max(0, presupuesto - totalSemanal));
    // ✅ Pasamos porciones al carrito para que lista/PDF respeten las porciones
    recetasSeleccionadas.forEach((r) => agregarAlCarrito(r.id, r.porciones));
    confirmarMenu();
    setMostrarWow(false);

    if (ultimaSemana && ultimaSemana.ahorroEstimado > 0) {
      registrarConfirmacion(ultimaSemana.ahorroEstimado);
    }

    Alert.alert(
      '¡Menú confirmado!',
      `Se descontaron ${formatearPrecio(totalSemanal)} de tu presupuesto.`,
      [
        { text: 'Ver lista', onPress: () => router.push('/carrito') },
        { text: 'Entendido' },
      ],
    );
  }, [
    presupuesto,
    totalSemanal,
    recetasSeleccionadas,
    setPresupuesto,
    agregarAlCarrito,
    confirmarMenu,
    ultimaSemana,
    registrarConfirmacion,
  ]);

  const handleConfirmarMenuPostFiltro = useCallback(() => {
    if (recetasSinCosto > 0) {
      Alert.alert(
        'Recetas sin precio',
        `${recetasSinCosto} ${recetasSinCosto === 1 ? 'receta no tiene' : 'recetas no tienen'} precio disponible y no se agregarán al carrito. ¿Continuar?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Continuar', onPress: procesarConfirmacion },
        ],
      );
      return;
    }
    if (totalSemanal > presupuesto) {
      Alert.alert(
        'Presupuesto insuficiente',
        `El menú cuesta ${formatearPrecio(totalSemanal)} y tienes ${formatearPrecio(presupuesto)}. ¿Continuar?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Continuar', onPress: procesarConfirmacion },
        ],
      );
      return;
    }
    procesarConfirmacion();
  }, [recetasSinCosto, totalSemanal, presupuesto, procesarConfirmacion]);

  const handleConfirmarMenu = useCallback(() => {
    if (diasPlanificados === 0) {
      Alert.alert('Menú vacío', 'Agrega al menos una receta.');
      return;
    }
    if (recetasNoCumplenFiltro > 0 && tipoMenu !== 'todos') {
      const tipoLabel = TIPOS_MENU.find((t) => t.key === tipoMenu)?.label;
      Alert.alert(
        'Recetas fuera del filtro',
        `${recetasNoCumplenFiltro} ${recetasNoCumplenFiltro === 1 ? 'receta asignada no cumple' : 'recetas asignadas no cumplen'} con el filtro "${tipoLabel}". ¿Continuar?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Continuar', onPress: () => handleConfirmarMenuPostFiltro() },
        ],
      );
      return;
    }
    handleConfirmarMenuPostFiltro();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diasPlanificados, recetasNoCumplenFiltro, tipoMenu]);

  const handleReiniciarSemana = useCallback(() => {
    Alert.alert(
      'Reiniciar semana',
      '¿Estás seguro? Se borrará el menú actual. El presupuesto ya descontado NO se reembolsará.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sí, borrar menú', style: 'destructive', onPress: limpiarMenu },
      ],
    );
  }, [limpiarMenu]);

  const handleLimpiarTodo = useCallback(() => {
    if (diasPlanificados === 0) return;
    Alert.alert('Limpiar menú', '¿Quitar todas las recetas y bebidas del menú?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Limpiar',
        style: 'destructive',
        onPress: () => {
          DIAS.forEach((d) => {
            asignarReceta(d, null);
            asignarBebida(d, null);
          });
        },
      },
    ]);
  }, [diasPlanificados, asignarReceta, asignarBebida]);

  const handleSeleccionarReceta = useCallback(
    (id: string) => {
      if (!diaSeleccionado || semanaConfirmada) return;
      if (tipoSlot === 'bebida') {
        asignarBebida(diaSeleccionado, id);
      } else {
        asignarReceta(diaSeleccionado, id);
      }
      cerrarModalDia();
    },
    [diaSeleccionado, semanaConfirmada, tipoSlot, asignarBebida, asignarReceta, cerrarModalDia],
  );

  const handleRemoveDia = useCallback(
    (dia: DiaSemana) => {
      if (semanaConfirmada) return;
      asignarReceta(dia, null);
    },
    [semanaConfirmada, asignarReceta],
  );

  const handleRemoveBebida = useCallback(
    (dia: DiaSemana) => {
      if (semanaConfirmada) return;
      asignarBebida(dia, null);
    },
    [semanaConfirmada, asignarBebida],
  );

  // ======================================================
  // 📄 EXPORTAR MENÚ A PDF
  // ======================================================

  const diasMenuParaPdf: DiaMenuLista[] = useMemo(() => {
    return DIAS.map((dia) => {
      const idComida = menu[dia];
      const idBebida = bebidas[dia];

      const comidaRec = idComida
        ? recetasConCostoRaw.find((r) => r?.id === idComida) ?? null
        : null;
      const bebidaRec = idBebida
        ? recetasConCostoRaw.find((r) => r?.id === idBebida) ?? null
        : null;

      const toReceta = (
        rec: RecetaConCosto | null,
        tipo: 'comida' | 'bebida',
      ): RecetaParaLista | null => {
        if (!rec) return null;
        return {
          id: rec.id,
          titulo: rec.titulo,
          tipo,
          porciones: rec.porciones,
          costoTotal: rec.costoTotal,
          ingredientes: rec.ingredientes,
        };
      };

      return {
        dia,
        comida: toReceta(comidaRec, 'comida'),
        bebida: toReceta(bebidaRec, 'bebida'),
      };
    });
  }, [menu, bebidas, recetasConCostoRaw]);

  const handleExportarMenuPdf = useCallback(async () => {
    if (!efectivoPremium) {
      Alert.alert(
        '📤 Exportar menú es Premium',
        PREMIUM_COPY.alertaCompartirLista(),
        [
          { text: 'Después', style: 'cancel' },
          { text: 'Ver Premium', onPress: () => router.push('/premium') },
        ],
      );
      return;
    }

    if (diasPlanificados === 0) {
      Alert.alert(
        'Menú vacío',
        'Agrega al menos una receta al menú antes de exportar.',
      );
      return;
    }

    try {
      setGenerandoPdf(true);
      const html = generarHtmlMenuSemanal({
        dias: diasMenuParaPdf,
        presupuesto,
        nombreUsuario: preferences.nombreUsuario ?? undefined,
      });

      const res = await generarYCompartirPdf({
        html,
        nombreArchivo: `menu-semanal-${Date.now()}.pdf`,
        dialogTitle: 'Compartir menú semanal',
      });

      if (!res.compartido) {
        Alert.alert('PDF generado', `Guardado en: ${res.uri}`);
      }
    } catch (e) {
      if (__DEV__) console.error('Error generando PDF menú:', e);
      Alert.alert('Error', 'No se pudo generar el PDF. Intenta de nuevo.');
    } finally {
      setGenerandoPdf(false);
    }
  }, [
    efectivoPremium,
    diasPlanificados,
    diasMenuParaPdf,
    presupuesto,
    preferences.nombreUsuario,
  ]);

  // ======================================================
  // 🎨 RENDER HELPERS
  // ======================================================

  const renderDia = useCallback(
    (dia: DiaSemana, index: number) => {
      const idReceta = menu[dia];
      const idBebida = bebidas[dia];
      const receta = idReceta ? recetasConCostoRaw.find((r) => r?.id === idReceta) ?? null : null;
      const bebida = idBebida ? recetasConCostoRaw.find((r) => r?.id === idBebida) ?? null : null;
      return (
        <DayCard
          key={dia}
          dia={dia}
          receta={receta}
          bebida={bebida}
          esHoy={index === indiceHoyVal}
          semanaConfirmada={semanaConfirmada}
          completado={diasCompletados[dia] ?? false}
          theme={theme}
          onRemove={handleRemoveDia}
          onEdit={abrirModalDia}
          onEditBebida={abrirModalBebida}
          onRemoveBebida={handleRemoveBebida}
          onReiniciarDia={reiniciarDia}
        />
      );
    },
    [
      menu,
      bebidas,
        recetasConCostoRaw,
      recetasConCosto,
      indiceHoyVal,
      semanaConfirmada,
      diasCompletados,
      theme,
      handleRemoveDia,
      abrirModalDia,
      abrirModalBebida,
      handleRemoveBebida,
      reiniciarDia,
    ],
  );

  const renderRecipeItem = useCallback(
    ({ item }: { item: RecetaConCosto }) => (
      <RecipeRow
        item={item}
        isSelected={item.id === idRecetaActual}
        fueraDePresupuesto={item.costoTotal > presupuestoDisponible && item.id !== idRecetaActual}
        theme={theme}
        onSelect={handleSeleccionarReceta}
      />
    ),
    [idRecetaActual, presupuestoDisponible, theme, handleSeleccionarReceta],
  );

  const keyExtractor = useCallback((item: RecetaConCosto) => String(item.id), []);

  const restanteColor = restante < 0 ? theme.danger : restante === 0 ? theme.accent : theme.success;

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <Screen style={styles.container}>
      <View style={styles.header}>
        <AppText style={[styles.eyebrow, { color: theme.accent }]}>PLANIFICADOR</AppText>
        <View style={styles.titleRow}>
          <AppText style={[styles.title, { color: theme.text }]}>Mi Menú Semanal</AppText>
          {semanaConfirmada && (
            <View style={[styles.confirmedBadge, { borderColor: theme.success }]}>
              <BadgeCheck size={14} color={theme.success} strokeWidth={2.5} style={{ marginRight: 4 }} />
              <AppText style={styles.confirmedText}>CONFIRMADO</AppText>
            </View>
          )}
        </View>
        <AppText style={[styles.subtitle, { color: theme.textMuted }]}>
  {semanaConfirmada
    ? 'Tu menú está listo. ¡A cocinar!'
    : diasPlanificados === 0
      ? 'Aún no has planificado ningún día'
      : `${diasPlanificados} de 7 días · ${comidasPlanificadas} ${
          comidasPlanificadas === 1 ? 'comida' : 'comidas'
        } · ${bebidasPlanificadas} ${
          bebidasPlanificadas === 1 ? 'bebida' : 'bebidas'
        }`}
</AppText>
      </View>

      <View style={styles.tipoMenuSection}>
        <AppText style={[styles.tipoMenuLabel, { color: theme.textMuted }]}>TIPO DE MENÚ</AppText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tipoMenuRow}>
          {TIPOS_MENU.map((tipo) => {
            const activo = tipoMenu === tipo.key;
            return (
              <TouchableOpacity
                key={tipo.key}
                onPress={() => setTipoMenu(tipo.key)}
                disabled={semanaConfirmada}
                activeOpacity={0.8}
                style={[
                  styles.tipoMenuPill,
                  { borderColor: theme.cardBorder, backgroundColor: theme.card },
                  activo && { borderColor: theme.accent, backgroundColor: theme.iconBg },
                  semanaConfirmada && { opacity: 0.5 },
                ]}
              >
                <AppText style={styles.tipoMenuEmoji}>{tipo.emoji}</AppText>
                <AppText style={[styles.tipoMenuText, { color: activo ? theme.accent : theme.textMuted }]}>
                  {tipo.label}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        {tipoMenu === 'todos' && prefsActivas.length > 0 && (
          <AppText style={[styles.tipoMenuHint, { color: theme.textMuted }]}>
            Respetando tus preferencias: {prefsActivas.join(', ')}
          </AppText>
        )}
        {tipoMenu !== 'todos' && (
          <AppText style={[styles.tipoMenuHint, { color: theme.textMuted }]}>
            Solo se mostrarán recetas {TIPOS_MENU.find((t) => t.key === tipoMenu)?.label.toLowerCase()} al asignar o generar
          </AppText>
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.budgetCard,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
          semanaConfirmada && { opacity: 0.7 },
        ]}
        onPress={handleOpenEditBudget}
        disabled={semanaConfirmada}
        activeOpacity={0.8}
      >
        <View style={styles.budgetRow}>
          <View style={{ flex: 1 }}>
            <AppText style={[styles.budgetLabel, { color: theme.textMuted }]}>Costo del menú</AppText>
            <AppText style={[styles.budgetAmount, { color: theme.text }]}>{formatearPrecio(totalSemanal)}</AppText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <View style={styles.budgetLabelRow}>
              <AppText style={[styles.budgetLabel, { color: theme.textMuted }]}>Presupuesto actual</AppText>
              {!semanaConfirmada && <Pencil size={12} color={theme.accent} strokeWidth={2.5} />}
            </View>
            <AppText style={[styles.budgetAmount, { color: theme.text }]}>{formatearPrecio(presupuesto)}</AppText>
          </View>
                  {presupuesto > 0 && (
          <View style={[styles.budgetTrack, { backgroundColor: theme.divider }]}>
            <View
              style={[
                styles.budgetFill,
                {
                  width: `${Math.min(100, (totalSemanal / presupuesto) * 100)}%`,
                  backgroundColor:
                    restante < 0
                      ? theme.danger
                      : restante === 0
                        ? theme.accent
                        : theme.success,
                },
              ]}
            />
          </View>
        )}
        </View>
        {diasPlanificados > 0 && (
          <>
            <View style={[styles.budgetDivider, { backgroundColor: theme.cardBorder }]} />
            <View style={styles.remainingRow}>
              <AppText style={[styles.remainingLabel, { color: theme.textMuted }]}>
                {restante < 0 ? 'Excedido por' : 'Restante'}
              </AppText>
              <AppText style={[styles.remainingAmount, { color: restanteColor }]}>
                {formatearPrecio(Math.abs(restante))}
              </AppText>
            </View>
          </>
        )}
      </TouchableOpacity>

      <NutricionSemanaCard nutricion={nutricionSemana} />

      {recetasNoCumplenFiltro > 0 && tipoMenu !== 'todos' && (
        <View style={styles.warnBox}>
          <AlertTriangle size={16} color={theme.accent} strokeWidth={2.5} />
          <AppText style={styles.warnText}>
            {recetasNoCumplenFiltro} {recetasNoCumplenFiltro === 1 ? 'receta asignada no cumple' : 'recetas asignadas no cumplen'} con el filtro actual
          </AppText>
        </View>
      )}

      {recetasSinCosto > 0 && (
        <View style={styles.warnBox}>
          <AlertTriangle size={16} color={theme.accent} strokeWidth={2.5} />
          <AppText style={styles.warnText}>
            {recetasSinCosto} {recetasSinCosto === 1 ? 'receta no tiene' : 'recetas no tienen'} precio disponible
          </AppText>
        </View>
      )}

      {!semanaConfirmada && (
        <>
                    <TouchableOpacity
            style={[
              styles.smartButton,
              { backgroundColor: theme.accent, borderColor: theme.accent },
              generandoSemana && { opacity: 0.7 },
            ]}
            onPress={handleGenerarSemanaPro}
            activeOpacity={0.86}
            disabled={generandoSemana}
          >
            <Sparkles size={22} color={theme.primaryText} strokeWidth={2.5} />
            <View style={{ flex: 1 }}>
              <AppText style={[styles.smartButtonText, { color: theme.primaryText }]}>
                {generandoSemana ? 'Chef Luna está armando tu semana…' : 'Generar semana con Chef Luna'}
              </AppText>
              <AppText style={[styles.smartButtonHint, { color: theme.primaryText }]}>
                {generandoSemana
                  ? 'Optimizando con tu despensa y presupuesto'
                  : isPremium
                    ? 'Optimiza con tu despensa · sin límite'
                    : `${puedeGenerar(isPremium).restantes}/${puedeGenerar(isPremium).limite} gratis este mes · Premium ilimitado`}
              </AppText>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.autoButton, { backgroundColor: theme.iconBg, borderColor: theme.cardBorder }]}
            onPress={handleAutoGenerar}
          >
            <Wand2 size={18} color={theme.textMuted} strokeWidth={2.5} />
            <AppText style={[styles.autoButtonText, { color: theme.textMuted }]}>
              {diasPlanificados === 0 ? 'Combinación aleatoria' : 'Regenerar al azar'}
            </AppText>
          </TouchableOpacity>
        </>
      )}

      {/* 🛒 LISTA DE COMPRAS */}
      <TouchableOpacity
        style={[styles.listaBtn, { backgroundColor: theme.iconBg, borderColor: theme.cardBorder }]}
        onPress={() => router.push('/lista-compras')}
        activeOpacity={0.86}
      >
        <ShoppingBasket size={20} color={theme.accent} strokeWidth={2.5} />
        <View style={{ flex: 1 }}>
          <AppText style={[styles.listaBtnText, { color: theme.text }]}>
            Lista de compras
          </AppText>
          <AppText style={[styles.listaBtnHint, { color: theme.textMuted }]}>
            {diasPlanificados > 0
              ? 'Generada automáticamente de tu menú'
              : 'Agrega recetas al menú para generarla'}
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.textMuted} />
      </TouchableOpacity>

      {/* 📄 EXPORTAR MENÚ A PDF */}
      <TouchableOpacity
        style={[
          styles.listaBtn,
          { backgroundColor: theme.accent, borderColor: theme.accent },
          generandoPdf && { opacity: 0.6 },
        ]}
        onPress={handleExportarMenuPdf}
        activeOpacity={0.86}
        disabled={generandoPdf}
      >
        <Printer size={22} color={theme.primaryText} strokeWidth={2.5} />
        <View style={{ flex: 1 }}>
          <AppText style={[styles.listaBtnText, { color: theme.primaryText }]}>
            {generandoPdf ? 'Generando PDF...' : 'Exportar menú a PDF'}
          </AppText>
          <AppText style={[styles.listaBtnHint, { color: theme.primaryText, opacity: 0.85 }]}>
            {diasPlanificados > 0
              ? 'Por día · receta · ingredientes · costos'
              : 'Agrega recetas para exportar'}
          </AppText>
        </View>
        <ChevronRight size={20} color={theme.primaryText} />
      </TouchableOpacity>

      {mostrarWow && ultimaSemana && (
        <WowSemanaCard
          semana={ultimaSemana}
          ahorroAcumulado={ahorroAcumulado}
          confirmada={semanaConfirmada}
        />
      )}

      <View style={styles.diasContainer}>{DIAS.map((dia, i) => renderDia(dia, i))}</View>

      {!semanaConfirmada && diasPlanificados > 0 && (
        <TouchableOpacity style={styles.clearAllBtn} onPress={handleLimpiarTodo}>
          <Trash2 size={14} color={theme.textMuted} strokeWidth={2.5} />
          <AppText style={[styles.clearAllText, { color: theme.textMuted }]}>Limpiar todo</AppText>
        </TouchableOpacity>
      )}

      {semanaConfirmada ? (
        <TouchableOpacity style={[styles.confirmButton, styles.resetButton]} onPress={handleReiniciarSemana}>
          <RefreshCw size={22} color={theme.danger} strokeWidth={2.5} />
          <AppText style={[styles.confirmText, { color: theme.danger }]}>Reiniciar semana</AppText>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={[styles.confirmButton, { backgroundColor: theme.primary, opacity: diasPlanificados > 0 ? 1 : 0.6 }]}
          onPress={handleConfirmarMenu}
          disabled={diasPlanificados === 0}
        >
          <CheckCircle2 size={22} color={theme.primaryText} strokeWidth={2.5} />
          <AppText style={[styles.confirmText, { color: theme.primaryText }]}>Confirmar y descontar</AppText>
        </TouchableOpacity>
      )}

      <View style={{ height: 120 }} />

      <PresupuestoModal
        visible={editandoPresupuesto}
        presupuesto={presupuesto}
        onClose={() => setEditandoPresupuesto(false)}
        onSave={(nuevo) => {
          setPresupuesto(nuevo);
          setEditandoPresupuesto(false);
        }}
        subtitulo={`Costo actual del menú: ${formatearPrecio(totalSemanal)}`}
        costoReferencia={totalSemanal}
      />

      <Modal visible={!!diaSeleccionado} transparent animationType="slide" onRequestClose={cerrarModalDia}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={cerrarModalDia}>
            <View style={styles.modalBackdrop} />
          </TouchableWithoutFeedback>

          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <View style={styles.modalHeader}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <AppText style={[styles.modalTitle, { color: theme.text }]}>
                  {diaSeleccionado
                    ? tipoSlot === 'bebida'
                      ? `Elige bebida para el ${diaSeleccionado}`
                      : `Elige para el ${diaSeleccionado}`
                    : ''}
                </AppText>
                <AppText style={[styles.modalSubtitle, { color: theme.textMuted }]}>
                  Disponible: {formatearPrecio(Math.max(0, presupuestoDisponible))} ·{' '}
                  {recetasFiltradas.length} {tipoSlot === 'bebida' ? (recetasFiltradas.length === 1 ? 'bebida' : 'bebidas') : (recetasFiltradas.length === 1 ? 'receta' : 'recetas')}
                  {tipoMenu !== 'todos' && (
                    <> · {TIPOS_MENU.find((t) => t.key === tipoMenu)?.label.toLowerCase()}</>
                  )}
                </AppText>
              </View>
              <TouchableOpacity onPress={cerrarModalDia} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <X size={24} color={theme.text} strokeWidth={2.5} />
              </TouchableOpacity>
            </View>

            <View style={[styles.searchContainer, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
              <Search size={20} color={theme.textMuted} strokeWidth={2.5} />
              <TextInput
                style={[styles.searchInput, { color: theme.text }]}
                placeholder={tipoSlot === 'bebida' ? 'Buscar bebida...' : 'Buscar receta...'}
                placeholderTextColor={theme.textMuted}
                value={busqueda}
                onChangeText={setBusqueda}
              />
              {busqueda.length > 0 && (
                <TouchableOpacity onPress={() => setBusqueda('')}>
                  <X size={16} color={theme.textMuted} strokeWidth={2.5} />
                </TouchableOpacity>
              )}
            </View>

            <FlatList
              data={recetasFiltradas}
              keyExtractor={keyExtractor}
              renderItem={renderRecipeItem}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              initialNumToRender={10}
              maxToRenderPerBatch={10}
              windowSize={7}
              updateCellsBatchingPeriod={50}
              removeClippedSubviews={Platform.OS === 'android'}
              contentContainerStyle={{ paddingBottom: 20 }}
              ListEmptyComponent={
                <View style={styles.emptyState}>
                  <UtensilsCrossed size={40} color={theme.textMuted} strokeWidth={1.5} />
                  <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
                    {busqueda
                      ? 'Sin resultados para tu búsqueda'
                      : tipoSlot === 'bebida'
                        ? 'No hay bebidas disponibles'
                        : 'No hay recetas disponibles'}
                  </AppText>
                </View>
              }
            />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

// ======================================================
// ESTILOS
// ======================================================

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { padding: Spacing.xl, paddingTop: 60, paddingBottom: 120 },
    header: { marginTop: 0, marginBottom: 20 },
    eyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
    title: { fontSize: 32, fontWeight: '900', marginTop: 3 },
    titleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 3 },
    subtitle: { fontSize: 13, fontWeight: '700', marginTop: 6 },
    confirmedBadge: {
      flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent',
      paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, borderWidth: 1,
    },
    confirmedText: { color: theme.success, fontSize: 10, fontWeight: '900', letterSpacing: 0.5 },

    tipoMenuSection: { marginBottom: 16 },
    tipoMenuLabel: { fontSize: 9, fontWeight: '900', letterSpacing: 1.5, marginBottom: 8 },
    tipoMenuRow: { gap: 8, paddingRight: 8 },
    tipoMenuPill: {
      flexDirection: 'row', alignItems: 'center', gap: 6,
      paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, borderWidth: 1,
    },
    tipoMenuEmoji: { fontSize: 14 },
    tipoMenuText: { fontSize: 12, fontWeight: '900', letterSpacing: 0.3 },
    tipoMenuHint: { fontSize: 11, fontWeight: '600', marginTop: 8, lineHeight: 16 },

    budgetCard: { padding: 20, borderRadius: 20, borderWidth: 1, marginBottom: 16 },
    budgetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    budgetLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    budgetLabel: { fontSize: 12, fontWeight: '800' },
    budgetAmount: { fontSize: 22, fontWeight: '900', marginTop: 4 },
    budgetDivider: { height: 1, marginVertical: 12, opacity: 0.5 },
    remainingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    remainingLabel: { fontSize: 12, fontWeight: '800' },
    remainingAmount: { fontSize: 16, fontWeight: '900' },

    listaBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderRadius: 16,
      borderWidth: 1,
      marginBottom: 10,
    },
    listaBtnText: { fontSize: 14, fontWeight: '900' },
    listaBtnHint: { fontSize: 10, fontWeight: '700', marginTop: 2 },

    warnBox: {
      flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 12, borderWidth: 1,
      borderColor: theme.accent, backgroundColor: theme.accent + '14', marginBottom: 16,
    },
    warnText: { fontSize: 12, fontWeight: '800', flex: 1, color: theme.accent },

    autoButton: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
      paddingVertical: 14, paddingHorizontal: 20, borderRadius: 16, borderWidth: 1, marginBottom: 6,
    },
    autoButtonText: { fontSize: 14, fontWeight: '900', letterSpacing: 0.3 },
    autoHint: { fontSize: 11, fontWeight: '600', textAlign: 'center', marginBottom: 20 },

    smartButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 16,
      paddingHorizontal: 18,
      borderRadius: 18,
      borderWidth: 1,
      marginBottom: 10,
    },
    smartButtonText: { fontSize: 15, fontWeight: '900', letterSpacing: 0.2 },
    smartButtonHint: { fontSize: 10, fontWeight: '700', marginTop: 3, opacity: 0.8 },

    diasContainer: { gap: 10 },
    diaCard: { borderRadius: 16, padding: 15, borderWidth: 1 },
    diaHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
    diaHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    diaNombre: { fontSize: 14, fontWeight: '900', textTransform: 'uppercase' },
    hoyBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
    hoyBadgeText: { fontSize: 9, fontWeight: '900', letterSpacing: 0.5 },

    addButton: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5,
      paddingVertical: 15, borderStyle: 'dashed', borderWidth: 1, borderRadius: 12,
    },
    addButtonText: { fontSize: 13, fontWeight: '800' },

    recetaAsignada: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, gap: 8 },
    recetaImgWrapper: { width: 56, height: 56, borderRadius: 12, overflow: 'hidden', borderWidth: 1 },
    recetaImg: { width: '100%', height: '100%', resizeMode: 'cover' },
    recetaImgPlaceholder: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
    recetaTitulo: { fontSize: 15, fontWeight: '700' },
    recetaCostoRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
    recetaCosto: { color: theme.success, fontSize: 12, fontWeight: '900' },
    recetaPorcion: { color: theme.textMuted, fontSize: 11, fontWeight: '700', marginTop: 4 },

    bebidaRow: { marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 6 },
    bebidaChip: {
      flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8,
      paddingVertical: 8, paddingHorizontal: 10, borderRadius: 10, borderWidth: 1,
    },
    bebidaNombre: { fontSize: 12, fontWeight: '700', flex: 1 },
    bebidaCosto: { fontSize: 11, fontWeight: '900', color: theme.success },
    bebidaRemoveBtn: { padding: 6 },
    bebidaAdd: {
      flexDirection: 'row', alignItems: 'center', gap: 6,
      paddingVertical: 8, paddingHorizontal: 10, borderRadius: 10,
      borderStyle: 'dashed', borderWidth: 1,
    },
    bebidaAddText: { fontSize: 11, fontWeight: '700' },

    clearAllBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 12, paddingVertical: 8 },
    clearAllText: { fontSize: 12, fontWeight: '800' },

    confirmButton: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
      padding: 18, borderRadius: 18, marginTop: 20, gap: 8,
    },
    resetButton: { backgroundColor: 'transparent', borderColor: theme.danger, borderWidth: 1 },
    confirmText: { fontSize: 16, fontWeight: '900' },

    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'flex-end' },
    modalBackdrop: { flex: 1 },
    modalContent: {
      maxHeight: '85%', minHeight: '60%',
      borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 20,
    },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
    modalTitle: { fontSize: 20, fontWeight: '900' },
    modalSubtitle: { fontSize: 12, fontWeight: '700', marginTop: 4 },
    searchContainer: {
      flexDirection: 'row', alignItems: 'center', borderRadius: 12,
      paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1, gap: 8, marginBottom: 10,
    },
    searchInput: { flex: 1, fontSize: 14, fontWeight: '600', paddingVertical: 10 },
    modalItem: {
      flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
      paddingVertical: 14, paddingHorizontal: 8, borderBottomWidth: 1,
    },
    modalItemText: { fontSize: 15, fontWeight: '700' },
    modalItemMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3 },
    modalItemCosto: { fontSize: 12, fontWeight: '900' },
    modalItemSub: { fontSize: 11, fontWeight: '600' },
    emptyState: { paddingVertical: 60, alignItems: 'center', justifyContent: 'center', gap: 12 },
    emptyText: { fontSize: 14, fontWeight: '700', textAlign: 'center' },
    completadoBadge: {
      flexDirection: 'row', alignItems: 'center', gap: 4,
      paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6, backgroundColor: theme.success,
    },
        completadoText: { color: theme.primaryText, fontSize: 8, fontWeight: '900', letterSpacing: 0.5 },

    budgetTrack: {
      height: 6,
      borderRadius: 3,
      overflow: 'hidden',
      marginTop: 12,
    },
    budgetFill: {
      height: '100%',
      borderRadius: 3,
    },
  });
  