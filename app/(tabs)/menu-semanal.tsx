import React, { useState, useMemo, useCallback, useRef } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  Modal,
  TextInput,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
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
} from 'lucide-react-native';
import { router } from 'expo-router';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';

import { useIngredientes } from '@/context/IngredientesContext';
import { useCiudad } from '@/hooks/use-ciudad';
import { formatearPrecio } from '@/data/recetas';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { useWeeklyMenu } from '@/context/WeeklyMenuContext';

// ============================================================
// Constantes y tipos
// ============================================================

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'] as const;
type DiaSemana = typeof DIAS[number];
type RecetaConCosto = NonNullable<ReturnType<typeof useCiudad>['recetasConCosto']>[number];
type Theme = ReturnType<typeof useTheme>['colors'];

// ============================================================
// Helpers
// ============================================================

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

// ============================================================
// DayCard (memoizado, handlers estables)
// ============================================================

interface DayCardProps {
  dia: DiaSemana;
  receta: RecetaConCosto | null;
  esHoy: boolean;
  semanaConfirmada: boolean;
  theme: Theme;
  onRemove: (dia: DiaSemana) => void;
  onEdit: (dia: DiaSemana) => void;
}

const DayCard = React.memo(function DayCard({
  dia,
  receta,
  esHoy,
  semanaConfirmada,
  theme,
  onRemove,
  onEdit,
}: DayCardProps) {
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
        </View>
        {receta && !semanaConfirmada && (
          <TouchableOpacity
            onPress={() => onRemove(dia)}
            accessibilityLabel={`Quitar receta del ${dia}`}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <XCircle size={20} color="#FF9A6A" strokeWidth={2.5} />
          </TouchableOpacity>
        )}
      </View>

      {receta ? (
        <View style={styles.recetaAsignada}>
          <TouchableOpacity
            style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
            onPress={() =>
              router.push({ pathname: '/receta/[id]', params: { id: receta.id } })
            }
            activeOpacity={0.7}
            accessibilityLabel={`Abrir receta ${receta.titulo}`}
          >
            <View
              style={[
                styles.recetaImgWrapper,
                { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
              ]}
            >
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
                <Banknote size={12} color="#8FB276" />
                <AppText style={styles.recetaCosto}>{formatearPrecio(costo)}</AppText>
              </View>
              <AppText style={styles.recetaPorcion}>
                {porciones} {porciones === 1 ? 'porción' : 'porciones'} · {formatearPrecio(costoPorPorcion)} c/u
              </AppText>
            </View>
          </TouchableOpacity>

          {!semanaConfirmada && (
            <TouchableOpacity
              onPress={() => onEdit(dia)}
              style={{ padding: 8 }}
              accessibilityLabel={`Cambiar receta del ${dia}`}
            >
              <Pencil size={18} color={theme.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.addButton, { borderColor: theme.cardBorder }]}
          onPress={() => onEdit(dia)}
          disabled={semanaConfirmada}
          accessibilityLabel={`Asignar receta al ${dia}`}
        >
          <UtensilsCrossed
            size={20}
            color={semanaConfirmada ? theme.textMuted : theme.accent}
            strokeWidth={2}
          />
          <AppText
            style={[
              styles.addButtonText,
              { color: semanaConfirmada ? theme.textMuted : theme.accent },
            ]}
          >
            {semanaConfirmada ? 'Sin asignar' : 'Asignar receta'}
          </AppText>
        </TouchableOpacity>
      )}
    </View>
  );
});

// ============================================================
// RecipeRow (memoizado, el gran fix del modal)
// ============================================================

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
  const porciones = Math.max(1, Number(item.porciones) || 1);
  const costoPorPorcion = item.costoTotal / porciones;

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
      <View
        style={{
          flex: 1,
          paddingRight: 10,
          opacity: fueraDePresupuesto ? 0.5 : 1,
        }}
      >
        <AppText style={[styles.modalItemText, { color: theme.text }]} numberOfLines={1}>
          {item.titulo}
        </AppText>
        <View style={styles.modalItemMeta}>
          <Banknote size={11} color={fueraDePresupuesto ? '#FF9A6A' : '#8FB276'} />
          <AppText
            style={[
              styles.modalItemCosto,
              { color: fueraDePresupuesto ? '#FF9A6A' : '#8FB276' },
            ]}
          >
            {formatearPrecio(item.costoTotal)}
          </AppText>
          <AppText style={[styles.modalItemSub, { color: theme.textMuted }]}>
            · {porciones} porc · {formatearPrecio(costoPorPorcion)} c/u
          </AppText>
        </View>
      </View>
      {isSelected ? (
        <Check size={20} color={theme.accent} strokeWidth={3} />
      ) : (
        <ChevronRight size={20} color={theme.accent} strokeWidth={2.5} />
      )}
    </TouchableOpacity>
  );
});

// ============================================================
// Pantalla principal
// ============================================================

export default function MenuSemanalScreen() {
  const { menu, asignarReceta, limpiarMenu, semanaConfirmada, confirmarMenu } = useWeeklyMenu();
  const { presupuesto, setPresupuesto, agregarAlCarrito } = useIngredientes();
  const { recetasConCosto } = useCiudad();
  const { colors: theme } = useTheme();

  const [diaSeleccionado, setDiaSeleccionado] = useState<DiaSemana | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [editandoPresupuesto, setEditandoPresupuesto] = useState(false);
  const [budgetInput, setBudgetInput] = useState('');

  // ======================================================
  // 🔎 DIAGNÓSTICO (actívalo si sigue lento)
  // ======================================================
  // Descomenta para ver si `useCiudad` devuelve una nueva referencia
  // en cada render. Si el log aparece varias veces sin tocar nada,
  // el problema está en useCiudad y hay que memoizarlo.
  //
  // const recetasRef = useRef(recetasConCosto);
  // useEffect(() => {
  //   if (recetasRef.current !== recetasConCosto) {
  //     console.log('⚠️ recetasConCosto cambió de referencia — memoiza useCiudad');
  //     recetasRef.current = recetasConCosto;
  //   }
  // }, [recetasConCosto]);

  // ======================================================
  // Cálculos
  // ======================================================

  const stats = useMemo(() => {
    let total = 0;
    let planificados = 0;
    let sinCosto = 0;
    let porciones = 0;
    const recetas: RecetaConCosto[] = [];

    for (const dia of DIAS) {
      const id = menu[dia];
      if (!id) continue;
      planificados++;
      const r = recetasConCosto.find((x) => x?.id === id);
      if (r && Number.isFinite(r.costoTotal)) {
        total += r.costoTotal;
        porciones += Math.max(1, Number(r.porciones) || 1);
        recetas.push(r);
      } else {
        sinCosto++;
      }
    }

    return {
      totalSemanal: total,
      recetasSeleccionadas: recetas,
      diasPlanificados: planificados,
      diasLibres: DIAS.length - planificados,
      recetasSinCosto: sinCosto,
      totalPorciones: porciones,
      restante: presupuesto - total,
    };
  }, [menu, recetasConCosto, presupuesto]);

  const {
    totalSemanal,
    recetasSeleccionadas,
    diasPlanificados,
    diasLibres,
    recetasSinCosto,
    totalPorciones,
    restante,
  } = stats;

  const indiceHoyVal = useMemo(() => indiceHoy(), []);

  const recetasFiltradas = useMemo(() => {
    const q = normalizarTexto(busqueda);
    return recetasConCosto
      .filter((r) => r?.id && Number.isFinite(r.costoTotal) && r.costoTotal > 0)
      .filter((r) => !q || normalizarTexto(r.titulo || '').includes(q))
      .sort((a, b) => a.costoTotal - b.costoTotal);
  }, [busqueda, recetasConCosto]);

  const costoDiaActual = useMemo(() => {
    if (!diaSeleccionado) return 0;
    const id = menu[diaSeleccionado];
    if (!id) return 0;
    return recetasConCosto.find((r) => r?.id === id)?.costoTotal ?? 0;
  }, [diaSeleccionado, menu, recetasConCosto]);

  const presupuestoDisponible = presupuesto - totalSemanal + costoDiaActual;
  const idRecetaActual = diaSeleccionado ? menu[diaSeleccionado] ?? null : null;

  // ======================================================
  // Handlers (todos estables)
  // ======================================================

  const abrirModalDia = useCallback(
    (dia: DiaSemana) => {
      if (semanaConfirmada) return;
      setDiaSeleccionado(dia);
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
    setBudgetInput(String(Math.round(presupuesto)));
    setEditandoPresupuesto(true);
  }, [presupuesto]);

  const handleSaveBudget = useCallback(() => {
    const nuevo = parseInt(budgetInput, 10);
    if (!Number.isFinite(nuevo) || nuevo < 1) {
      Alert.alert('Monto inválido', 'Ingresa un presupuesto mayor a $0.');
      return;
    }
    setPresupuesto(nuevo);
    setEditandoPresupuesto(false);
    Keyboard.dismiss();
  }, [budgetInput, setPresupuesto]);

  const generarMenuAutomatico = useCallback(
    (soloVacios: boolean) => {
      if (semanaConfirmada) return;
      if (presupuesto <= 0) {
        Alert.alert('Sin presupuesto', 'Ajusta tu presupuesto tocando la tarjeta superior.');
        return;
      }

      const disponibles = recetasConCosto.filter(
        (r) => r?.id && Number.isFinite(r.costoTotal) && r.costoTotal > 0 && r.costoTotal <= presupuesto,
      );

      if (disponibles.length === 0) {
        Alert.alert('Sin recetas disponibles', 'Ninguna receta cabe en tu presupuesto actual.');
        return;
      }

      const diasObjetivo = soloVacios ? DIAS.filter((d) => !menu[d]) : [...DIAS];
      if (diasObjetivo.length === 0) return;

      let gastoActual = 0;
      if (soloVacios) {
        for (const dia of DIAS) {
          const id = menu[dia];
          if (id) {
            const r = recetasConCosto.find((x) => x?.id === id);
            if (r) gastoActual += r.costoTotal;
          }
        }
      }

      let disponible = presupuesto - gastoActual;
      const shuffled = shuffle(disponibles);
      const seleccion: string[] = [];
      const usados = new Set<string>();

      for (const receta of shuffled) {
        if (seleccion.length >= diasObjetivo.length) break;
        if (usados.has(receta.id)) continue;
        if (receta.costoTotal > disponible) continue;
        seleccion.push(receta.id);
        usados.add(receta.id);
        disponible -= receta.costoTotal;
      }

      if (seleccion.length === 0) {
        Alert.alert('Sin combinaciones', 'No se pudo armar un menú dentro del presupuesto.');
        return;
      }

      diasObjetivo.forEach((dia, i) => {
        asignarReceta(dia, seleccion[i] ?? null);
      });

      if (seleccion.length < diasObjetivo.length) {
        Alert.alert(
          'Menú parcial',
          `Se asignaron ${seleccion.length} de ${diasObjetivo.length} días con ${formatearPrecio(
            presupuesto,
          )}. Aumenta el presupuesto para completar.`,
        );
      }
    },
    [semanaConfirmada, presupuesto, recetasConCosto, menu, asignarReceta],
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

  const procesarConfirmacion = useCallback(() => {
    if (recetasSeleccionadas.length === 0) {
      Alert.alert('Sin recetas válidas', 'No hay recetas con precio disponible para confirmar.');
      return;
    }
    setPresupuesto(Math.max(0, presupuesto - totalSemanal));
    recetasSeleccionadas.forEach((r) => agregarAlCarrito(r.id));
    confirmarMenu();
    Alert.alert(
      '¡Menú confirmado!',
      `Se descontaron ${formatearPrecio(totalSemanal)} de tu presupuesto.`,
      [
        { text: 'Ver lista', onPress: () => router.push('/(tabs)/carrito') },
        { text: 'Entendido' },
      ],
    );
  }, [presupuesto, totalSemanal, recetasSeleccionadas, setPresupuesto, agregarAlCarrito, confirmarMenu]);

  const handleConfirmarMenu = useCallback(() => {
    if (diasPlanificados === 0) {
      Alert.alert('Menú vacío', 'Agrega al menos una receta.');
      return;
    }
    if (recetasSinCosto > 0) {
      Alert.alert(
        'Recetas sin precio',
        `${recetasSinCosto} ${
          recetasSinCosto === 1 ? 'receta no tiene' : 'recetas no tienen'
        } precio disponible y no se agregarán al carrito. ¿Continuar?`,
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
        `El menú cuesta ${formatearPrecio(totalSemanal)} y tienes ${formatearPrecio(
          presupuesto,
        )}. ¿Continuar?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Continuar', onPress: procesarConfirmacion },
        ],
      );
      return;
    }
    procesarConfirmacion();
  }, [diasPlanificados, recetasSinCosto, totalSemanal, presupuesto, procesarConfirmacion]);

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
    Alert.alert('Limpiar menú', '¿Quitar todas las recetas del menú?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Limpiar',
        style: 'destructive',
        onPress: () => DIAS.forEach((d) => asignarReceta(d, null)),
      },
    ]);
  }, [diasPlanificados, asignarReceta]);

  const handleSeleccionarReceta = useCallback(
    (id: string) => {
      if (!diaSeleccionado || semanaConfirmada) return;
      asignarReceta(diaSeleccionado, id);
      cerrarModalDia();
    },
    [diaSeleccionado, semanaConfirmada, asignarReceta, cerrarModalDia],
  );

  const handleRemoveDia = useCallback(
    (dia: DiaSemana) => {
      if (semanaConfirmada) return;
      asignarReceta(dia, null);
    },
    [semanaConfirmada, asignarReceta],
  );

  // ======================================================
  // Render
  // ======================================================

  const renderDia = useCallback(
    (dia: DiaSemana, index: number) => {
      const idReceta = menu[dia];
      const receta = idReceta
        ? recetasConCosto.find((r) => r?.id === idReceta) ?? null
        : null;
      return (
        <DayCard
          key={dia}
          dia={dia}
          receta={receta}
          esHoy={index === indiceHoyVal}
          semanaConfirmada={semanaConfirmada}
          theme={theme}
          onRemove={handleRemoveDia}
          onEdit={abrirModalDia}
        />
      );
    },
    [menu, recetasConCosto, indiceHoyVal, semanaConfirmada, theme, handleRemoveDia, abrirModalDia],
  );

  // ⚡ FlatList: renderItem estable para que RecipeRow memoizado funcione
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

  const restanteColor = restante < 0 ? '#FF9A6A' : restante === 0 ? '#F5C542' : '#8FB276';

  return (
    <Screen style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <AppText style={[styles.eyebrow, { color: theme.accent }]}>PLANIFICADOR</AppText>
        <View style={styles.titleRow}>
          <AppText style={[styles.title, { color: theme.text }]}>Mi Menú Semanal</AppText>
          {semanaConfirmada && (
            <View style={[styles.confirmedBadge, { borderColor: '#8FB276' }]}>
              <BadgeCheck size={14} color="#8FB276" strokeWidth={2.5} style={{ marginRight: 4 }} />
              <AppText style={styles.confirmedText}>CONFIRMADO</AppText>
            </View>
          )}
        </View>
        <AppText style={[styles.subtitle, { color: theme.textMuted }]}>
          {semanaConfirmada
            ? 'Tu menú está listo. ¡A cocinar!'
            : diasPlanificados === 0
              ? 'Aún no has planificado ningún día'
              : `${diasPlanificados} de 7 días · ${totalPorciones} porciones`}
        </AppText>
      </View>

      {/* PRESUPUESTO */}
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
            <AppText style={[styles.budgetAmount, { color: theme.text }]}>
              {formatearPrecio(totalSemanal)}
            </AppText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <View style={styles.budgetLabelRow}>
              <AppText style={[styles.budgetLabel, { color: theme.textMuted }]}>
                Presupuesto actual
              </AppText>
              {!semanaConfirmada && <Pencil size={12} color={theme.accent} strokeWidth={2.5} />}
            </View>
            <AppText style={[styles.budgetAmount, { color: theme.text }]}>
              {formatearPrecio(presupuesto)}
            </AppText>
          </View>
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

      {recetasSinCosto > 0 && (
        <View style={styles.warnBox}>
          <AlertTriangle size={16} color="#F5C542" strokeWidth={2.5} />
          <AppText style={styles.warnText}>
            {recetasSinCosto} {recetasSinCosto === 1 ? 'receta no tiene' : 'recetas no tienen'}{' '}
            precio disponible
          </AppText>
        </View>
      )}

      {/* AUTO GENERAR */}
      {!semanaConfirmada && (
        <>
          <TouchableOpacity
            style={[styles.autoButton, { backgroundColor: theme.iconBg, borderColor: theme.accent }]}
            onPress={handleAutoGenerar}
          >
            <Wand2 size={20} color={theme.accent} strokeWidth={2.5} />
            <AppText style={[styles.autoButtonText, { color: theme.accent }]}>
              {diasPlanificados === 0
                ? 'Generar menú automático'
                : diasPlanificados === 7
                  ? 'Regenerar menú'
                  : 'Completar días vacíos'}
            </AppText>
          </TouchableOpacity>
          <AppText style={[styles.autoHint, { color: theme.textMuted }]}>
            {diasPlanificados === 7
              ? 'Reemplaza todo por una nueva combinación'
              : `Faltan ${diasLibres} días por planificar`}
          </AppText>
        </>
      )}

      {/* DÍAS */}
      <View style={styles.diasContainer}>{DIAS.map((dia, i) => renderDia(dia, i))}</View>

      {!semanaConfirmada && diasPlanificados > 0 && (
        <TouchableOpacity style={styles.clearAllBtn} onPress={handleLimpiarTodo}>
          <Trash2 size={14} color={theme.textMuted} strokeWidth={2.5} />
          <AppText style={[styles.clearAllText, { color: theme.textMuted }]}>Limpiar todo</AppText>
        </TouchableOpacity>
      )}

      {/* CONFIRMAR / REINICIAR */}
      {semanaConfirmada ? (
        <TouchableOpacity
          style={[styles.confirmButton, styles.resetButton]}
          onPress={handleReiniciarSemana}
        >
          <RefreshCw size={22} color="#FF9A6A" strokeWidth={2.5} />
          <AppText style={[styles.confirmText, { color: '#FF9A6A' }]}>Reiniciar semana</AppText>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={[
            styles.confirmButton,
            { backgroundColor: theme.primary, opacity: diasPlanificados > 0 ? 1 : 0.6 },
          ]}
          onPress={handleConfirmarMenu}
          disabled={diasPlanificados === 0}
        >
          <CheckCircle2 size={22} color={theme.primaryText} strokeWidth={2.5} />
          <AppText style={[styles.confirmText, { color: theme.primaryText }]}>
            Confirmar y descontar
          </AppText>
        </TouchableOpacity>
      )}

      <View style={{ height: 120 }} />

      {/* MODAL: PRESUPUESTO */}
      <Modal
        visible={editandoPresupuesto}
        transparent
        animationType="fade"
        onRequestClose={() => setEditandoPresupuesto(false)}
      >
        <KeyboardAvoidingView
          style={styles.editOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <TouchableWithoutFeedback onPress={() => setEditandoPresupuesto(false)}>
            <View style={styles.editBackdrop} />
          </TouchableWithoutFeedback>

          <View style={[styles.editModal, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <AppText style={[styles.editTitle, { color: theme.text }]}>Ajustar presupuesto</AppText>
            <AppText style={[styles.editSubtitle, { color: theme.textMuted }]}>
              Costo actual del menú: {formatearPrecio(totalSemanal)}
            </AppText>

            <View
              style={[styles.editInputRow, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}
            >
              <AppText style={[styles.editCurrency, { color: theme.textMuted }]}>$</AppText>
              <TextInput
                style={[styles.editInput, { color: theme.text }]}
                keyboardType="number-pad"
                value={budgetInput}
                onChangeText={(t) => setBudgetInput(t.replace(/[^0-9]/g, ''))}
                maxLength={6}
                selectTextOnFocus
              />
              <AppText style={[styles.editCurrency, { color: theme.textMuted }]}>MXN</AppText>
            </View>

            {(() => {
              const n = parseInt(budgetInput, 10);
              if (!Number.isFinite(n)) return null;
              const diff = n - totalSemanal;
              return (
                <AppText
                  style={[styles.editPreview, { color: diff < 0 ? '#FF9A6A' : '#8FB276' }]}
                >
                  {diff < 0
                    ? `Faltarían ${formatearPrecio(-diff)} para cubrir el menú`
                    : `Quedarían ${formatearPrecio(diff)} después del menú`}
                </AppText>
              );
            })()}

            <View style={styles.editActions}>
              <TouchableOpacity
                style={[styles.editActionBtn, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}
                onPress={() => setEditandoPresupuesto(false)}
              >
                <AppText style={[styles.editCancelText, { color: theme.text }]}>Cancelar</AppText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.editActionBtn, { backgroundColor: theme.accent }]}
                onPress={handleSaveBudget}
              >
                <AppText style={[styles.editSaveText, { color: theme.primaryText }]}>Guardar</AppText>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* MODAL: ELEGIR RECETA (FlatList = virtualizado, abre instantáneo) */}
      <Modal
        visible={!!diaSeleccionado}
        transparent
        animationType="slide"
        onRequestClose={cerrarModalDia}
      >
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={cerrarModalDia}>
            <View style={styles.modalBackdrop} />
          </TouchableWithoutFeedback>

          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <View style={styles.modalHeader}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <AppText style={[styles.modalTitle, { color: theme.text }]}>
                  {diaSeleccionado ? `Elige para el ${diaSeleccionado}` : ''}
                </AppText>
                <AppText style={[styles.modalSubtitle, { color: theme.textMuted }]}>
                  Disponible: {formatearPrecio(Math.max(0, presupuestoDisponible))} ·{' '}
                  {recetasFiltradas.length} {recetasFiltradas.length === 1 ? 'receta' : 'recetas'}
                </AppText>
              </View>
              <TouchableOpacity
                onPress={cerrarModalDia}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <X size={24} color={theme.text} strokeWidth={2.5} />
              </TouchableOpacity>
            </View>

            <View
              style={[styles.searchContainer, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}
            >
              <Search size={20} color={theme.textMuted} strokeWidth={2.5} />
              <TextInput
                style={[styles.searchInput, { color: theme.text }]}
                placeholder="Buscar receta..."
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
              // ⚡ tuning de virtualización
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
                    {busqueda ? 'Sin resultados para tu búsqueda' : 'No hay recetas disponibles'}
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

// ============================================================
// Estilos
// ============================================================

const styles = StyleSheet.create({
  container: { padding: Spacing.xl, paddingTop: 60, paddingBottom: 120 },
  header: { marginTop: 0, marginBottom: 20 },
  eyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
  title: { fontSize: 32, fontWeight: '900', marginTop: 3 },
  titleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 3 },
  subtitle: { fontSize: 13, fontWeight: '700', marginTop: 6 },
  confirmedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  confirmedText: { color: '#8FB276', fontSize: 10, fontWeight: '900', letterSpacing: 0.5 },

  budgetCard: { padding: 20, borderRadius: 20, borderWidth: 1, marginBottom: 16 },
  budgetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  budgetLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  budgetLabel: { fontSize: 12, fontWeight: '800' },
  budgetAmount: { fontSize: 22, fontWeight: '900', marginTop: 4 },
  budgetDivider: { height: 1, marginVertical: 12, opacity: 0.5 },
  remainingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  remainingLabel: { fontSize: 12, fontWeight: '800' },
  remainingAmount: { fontSize: 16, fontWeight: '900' },

  warnBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F5C542',
    backgroundColor: 'rgba(245,197,66,0.08)',
    marginBottom: 16,
  },
  warnText: { fontSize: 12, fontWeight: '800', flex: 1, color: '#F5C542' },

  autoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 6,
  },
  autoButtonText: { fontSize: 14, fontWeight: '900', letterSpacing: 0.3 },
  autoHint: { fontSize: 11, fontWeight: '600', textAlign: 'center', marginBottom: 20 },

  diasContainer: { gap: 10 },
  diaCard: { borderRadius: 16, padding: 15, borderWidth: 1 },
  diaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  diaHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  diaNombre: { fontSize: 14, fontWeight: '900', textTransform: 'uppercase' },
  hoyBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  hoyBadgeText: { fontSize: 9, fontWeight: '900', letterSpacing: 0.5 },

  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 15,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderRadius: 12,
  },
  addButtonText: { fontSize: 13, fontWeight: '800' },

  recetaAsignada: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, gap: 8 },
  recetaImgWrapper: { width: 56, height: 56, borderRadius: 12, overflow: 'hidden', borderWidth: 1 },
  recetaImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  recetaImgPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recetaTitulo: { fontSize: 15, fontWeight: '700' },
  recetaCostoRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  recetaCosto: { color: '#8FB276', fontSize: 12, fontWeight: '900' },
  recetaPorcion: { color: '#999', fontSize: 11, fontWeight: '700', marginTop: 4 },

  clearAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
    paddingVertical: 8,
  },
  clearAllText: { fontSize: 12, fontWeight: '800' },

  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 18,
    marginTop: 20,
    gap: 8,
  },
  resetButton: { backgroundColor: 'transparent', borderColor: '#FF9A6A', borderWidth: 1 },
  confirmText: { fontSize: 16, fontWeight: '900' },

  editOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  editBackdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.85)' },
  editModal: { width: '88%', borderRadius: 24, padding: 24, borderWidth: 1 },
  editTitle: { fontSize: 22, fontWeight: '900', marginBottom: 6 },
  editSubtitle: { fontSize: 12, fontWeight: '700', marginBottom: 18 },
  editInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  editCurrency: { fontSize: 18, fontWeight: '900' },
  editInput: { fontSize: 32, fontWeight: '900', textAlign: 'center', minWidth: 100, padding: 0 },
  editPreview: { fontSize: 12, fontWeight: '800', textAlign: 'center', marginTop: 10 },
  editActions: { flexDirection: 'row', gap: 10, marginTop: 20 },
  editActionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  editCancelText: { fontSize: 15, fontWeight: '900' },
  editSaveText: { fontSize: 15, fontWeight: '900' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'flex-end' },
  modalBackdrop: { flex: 1 },
  modalContent: {
    maxHeight: '85%',
    minHeight: '60%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  modalTitle: { fontSize: 20, fontWeight: '900' },
  modalSubtitle: { fontSize: 12, fontWeight: '700', marginTop: 4 },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    gap: 8,
    marginBottom: 10,
  },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '600', paddingVertical: 10 },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
  },
  modalItemText: { fontSize: 15, fontWeight: '700' },
  modalItemMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3 },
  modalItemCosto: { fontSize: 12, fontWeight: '900' },
  modalItemSub: { fontSize: 11, fontWeight: '600' },
  emptyState: { paddingVertical: 60, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyText: { fontSize: 14, fontWeight: '700', textAlign: 'center' },
});