import React, { useState, useMemo, useEffect } from 'react';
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
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';

import { useIngredientes } from '@/context/IngredientesContext';
import { useCiudad } from '@/hooks/use-ciudad';
import { RECETAS, formatearPrecio } from '@/data/recetas';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { useWeeklyMenu } from '@/context/WeeklyMenuContext';
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'] as const;
type DiaSemana = typeof DIAS[number];

function normalizarTexto(texto: string): string {
  return texto.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function indiceHoy(): number {
  const d = new Date().getDay();
  return (d + 6) % 7;
}

export default function MenuSemanalScreen() {
  // 👈 EXTRAEMOS semanaConfirmada y confirmarMenu
  
  const { menu, asignarReceta, limpiarMenu, semanaConfirmada, confirmarMenu } = useWeeklyMenu();
  
  const { presupuesto, setPresupuesto, agregarAlCarrito } = useIngredientes();
  const { recetasConCosto } = useCiudad();
  const { mode, colors: theme } = useTheme();

  const [diaSeleccionado, setDiaSeleccionado] = useState<DiaSemana | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [editandoPresupuesto, setEditandoPresupuesto] = useState(false);
  const [budgetInput, setBudgetInput] = useState('');

  useEffect(() => {
    if (!diaSeleccionado) setBusqueda('');
  }, [diaSeleccionado]);

  // ======================================================
  // Cálculos
  // ======================================================

  const { totalSemanal, recetasSeleccionadas, diasPlanificados } = useMemo(() => {
    let total = 0;
    let planificados = 0;
    const recetas: typeof recetasConCosto = [];
    for (const dia of DIAS) {
      const id = menu[dia];
      if (id) {
        planificados += 1;
        const recetaCosto = recetasConCosto.find((r) => r?.id === id);
        if (recetaCosto) {
          total += recetaCosto.costoTotal;
          recetas.push(recetaCosto);
        }
      }
    }
    return { totalSemanal: total, recetasSeleccionadas: recetas, diasPlanificados: planificados };
  }, [menu, recetasConCosto]);

  const recetasFiltradas = useMemo(() => {
    const q = normalizarTexto(busqueda);
    return RECETAS.filter((r) => {
      if (!r || !r.id) return false;
      if (!q) return true;
      return normalizarTexto(r.titulo || '').includes(q);
    });
  }, [busqueda]);

  const idRecetaActual = diaSeleccionado ? menu[diaSeleccionado] ?? null : null;
  const indiceHoyVal = indiceHoy();
  const diasLibres = 7 - diasPlanificados;
  const disponibleDespues = presupuesto - totalSemanal;

  // ======================================================
  // Handlers
  // ======================================================

  const handleOpenEditBudget = () => {
    setBudgetInput(String(Math.round(presupuesto)));
    setEditandoPresupuesto(true);
  };

  const handleSaveBudget = () => {
    const nuevo = parseInt(budgetInput, 10);
    if (!Number.isFinite(nuevo) || nuevo < 1) {
      Alert.alert('Monto inválido', 'Ingresa un presupuesto mayor a $0.');
      return;
    }
    setPresupuesto(nuevo);
    setEditandoPresupuesto(false);
  };

  const generarMenuAutomatico = (soloVacios: boolean) => {
    if (semanaConfirmada) return;
    if (presupuesto <= 0) {
      Alert.alert('Sin presupuesto', 'Ajusta tu presupuesto tocando la tarjeta superior.');
      return;
    }

    const disponibles = recetasConCosto.filter(
      (r) => r && r.id && Number.isFinite(r.costoTotal) && r.costoTotal > 0 && r.costoTotal <= presupuesto
    );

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

    const shuffled = [...disponibles].sort(() => Math.random() - 0.5);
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
  };

  const handleAutoGenerar = () => {
    if (semanaConfirmada) return;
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
  };

  const handleConfirmarMenu = () => {
    if (recetasSeleccionadas.length === 0) {
      Alert.alert('Menú vacío', 'Agrega al menos una receta.');
      return;
    }
    if (totalSemanal > presupuesto) {
      Alert.alert('Presupuesto insuficiente', `El menú cuesta ${formatearPrecio(totalSemanal)} y tienes ${formatearPrecio(presupuesto)}. ¿Continuar?`, [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Continuar', onPress: procesarConfirmacion },
      ]);
      return;
    }
    procesarConfirmacion();
  };

  const procesarConfirmacion = () => {
    setPresupuesto(Math.max(0, presupuesto - totalSemanal));
    recetasSeleccionadas.forEach((r) => agregarAlCarrito(r.id));
    confirmarMenu(); // 👈 Marcamos la semana como confirmada
    
    Alert.alert(
      '¡Menú Confirmado!',
      `Se descontaron ${formatearPrecio(totalSemanal)} de tu presupuesto.`,
      [
        { text: 'Ver lista', onPress: () => router.push('/(tabs)/carrito') },
        { text: 'Entendido' }, // 👈 Ya NO borra el menú
      ]
    );
  };

  const handleReiniciarSemana = () => {
    Alert.alert(
      'Reiniciar semana',
      '¿Estás seguro? Se borrará el menú actual. El presupuesto ya descontado NO se reembolsará.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sí, borrar menú', style: 'destructive', onPress: limpiarMenu },
      ]
    );
  };

  const handleSeleccionarReceta = (id: string) => {
    if (!diaSeleccionado || semanaConfirmada) return;
    asignarReceta(diaSeleccionado, id);
    setDiaSeleccionado(null);
  };

  // ======================================================
  // Render de un día
  // ======================================================

    const renderDia = (dia: DiaSemana, index: number) => {
    const idReceta = menu[dia];
    const receta = idReceta ? RECETAS.find((r) => r?.id === idReceta) ?? null : null;
    const costo = receta ? recetasConCosto.find((r) => r?.id === receta.id)?.costoTotal ?? 0 : 0;
    const esHoy = index === indiceHoyVal;

    return (
      <View 
        key={dia} 
        style={[
          styles.diaCard, 
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
          esHoy && { backgroundColor: theme.iconBg, borderColor: theme.accent, borderWidth: 1.5 }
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
            <TouchableOpacity onPress={() => asignarReceta(dia, null)}>
              <MaterialCommunityIcons name="close-circle" size={20} color="#FF9A6A" />
            </TouchableOpacity>
          )}
        </View>

        {receta ? (
          <TouchableOpacity
            style={styles.recetaAsignada}
            // 👇 LÓGICA NUEVA: confirmado → abrir receta | no confirmado → abrir picker
            onPress={() => {
              if (semanaConfirmada) {
                router.push({ pathname: '/receta/[id]', params: { id: receta.id } });
              } else {
                setDiaSeleccionado(dia);
              }
            }}
            activeOpacity={0.7}
          >
            <View style={[styles.recetaImgWrapper, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
              {receta.imagen ? (
                <Image
                  source={(typeof receta.imagen === 'string' ? { uri: receta.imagen } : receta.imagen) as any}
                  style={styles.recetaImg}
                />
              ) : (
                <View style={styles.recetaImgPlaceholder}>
                  <MaterialCommunityIcons name="silverware-fork-knife" size={20} color={theme.textMuted} />
                </View>
              )}
            </View>

            <View style={{ flex: 1, marginLeft: 12 }}>
              <AppText style={[styles.recetaTitulo, { color: theme.text }]} numberOfLines={1}>
                {receta.titulo}
              </AppText>
              <View style={styles.recetaCostoRow}>
                <MaterialCommunityIcons name="cash" size={12} color="#8FB276" />
                <AppText style={styles.recetaCosto}>{formatearPrecio(costo)}</AppText>
              </View>
            </View>

            {/* 👇 Ícono dinámico: flecha si está confirmada, lápiz si se puede editar */}
            <MaterialCommunityIcons
              name={semanaConfirmada ? 'chevron-right' : 'pencil-outline'}
              size={18}
              color={theme.textMuted}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={[styles.addButton, { borderColor: theme.cardBorder }]} 
            onPress={() => setDiaSeleccionado(dia)}
            disabled={semanaConfirmada}
          >
            <MaterialCommunityIcons name="plus" size={20} color={semanaConfirmada ? theme.textMuted : theme.accent} />
            <AppText style={[styles.addButtonText, { color: semanaConfirmada ? theme.textMuted : theme.accent }]}>
              {semanaConfirmada ? 'Sin asignar' : 'Asignar receta'}
            </AppText>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <Screen style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
          <AppText style={[styles.eyebrow, { color: theme.accent }]}>PLANIFICADOR</AppText>
          
      
          <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 3 }}>
            <AppText style={[styles.title, { color: theme.text }]}>Mi Menú Semanal</AppText>
            
            {semanaConfirmada && (
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: 'transparent',
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: '#8FB276', // Verde oliva de tu paleta
              }}>
                <MaterialCommunityIcons name="check-decagram" size={14} color="#8FB276" style={{ marginRight: 4 }} />
                <AppText style={{ color: '#8FB276', fontSize: 10, fontWeight: '900', letterSpacing: 0.5 }}>
                  CONFIRMADO
                </AppText>
              </View>
            )}
          </View>

          <AppText style={[styles.subtitle, { color: theme.textMuted }]}>
            {semanaConfirmada 
              ? 'Tu menú está listo. ¡A cocinar!'
              : diasPlanificados === 0
                ? 'Aún no has planificado ningún día'
                : `${diasPlanificados} de 7 días planificados`}
          </AppText>
        </View>

        {/* TARJETA DE PRESUPUESTO (Deshabilitada si está confirmado) */}
        <TouchableOpacity
          style={[
            styles.budgetCard, 
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
            semanaConfirmada && { opacity: 0.7 } // Se ve un poco apagada si ya se pagó
          ]}
          onPress={handleOpenEditBudget}
          disabled={semanaConfirmada}
          activeOpacity={0.8}
        >
          <View style={{ flex: 1 }}>
            <AppText style={[styles.budgetLabel, { color: theme.textMuted }]}>Costo del menú</AppText>
            <AppText style={[styles.budgetAmount, { color: theme.text }]}>{formatearPrecio(totalSemanal)}</AppText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <View style={styles.budgetLabelRow}>
              <AppText style={[styles.budgetLabel, { color: theme.textMuted }]}>Presupuesto actual</AppText>
              {!semanaConfirmada && <MaterialCommunityIcons name="pencil-outline" size={12} color={theme.accent} />}
            </View>
            <AppText style={[styles.budgetAmount, { color: theme.text }]}>{formatearPrecio(presupuesto)}</AppText>
          </View>
        </TouchableOpacity>

        {/* BOTÓN GENERADOR (Solo si no está confirmado) */}
        {!semanaConfirmada && (
          <>
            <TouchableOpacity 
              style={[styles.autoButton, { backgroundColor: theme.iconBg, borderColor: theme.accent }]} 
              onPress={handleAutoGenerar}
            >
              <MaterialCommunityIcons name="auto-fix" size={20} color={theme.accent} />
              <AppText style={[styles.autoButtonText, { color: theme.accent }]}>
                {diasPlanificados === 0 ? 'Generar menú automático' : diasPlanificados === 7 ? 'Regenerar menú' : 'Completar días vacíos'}
              </AppText>
            </TouchableOpacity>
            <AppText style={[styles.autoHint, { color: theme.textMuted }]}>
              {diasPlanificados === 7 ? 'Reemplaza todo por una nueva combinación' : `Faltan ${diasLibres} días por planificar`}
            </AppText>
          </>
        )}

        <View style={styles.diasContainer}>
          {DIAS.map((dia, index) => renderDia(dia, index))}
        </View>

        {/* BOTÓN PRINCIPAL: CONFIRMAR O REINICIAR */}
        {semanaConfirmada ? (
          <TouchableOpacity 
            style={[styles.confirmButton, { backgroundColor: 'transparent', borderColor: '#FF9A6A', borderWidth: 1 }]} 
            onPress={handleReiniciarSemana}
          >
            <MaterialCommunityIcons name="refresh" size={22} color="#FF9A6A" />
            <AppText style={[styles.confirmText, { color: '#FF9A6A' }]}>Reiniciar semana</AppText>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={[styles.confirmButton, { backgroundColor: theme.primary }]} 
            onPress={handleConfirmarMenu}
          >
            <MaterialCommunityIcons name="check-circle" size={22} color={theme.primaryText} />
            <AppText style={[styles.confirmText, { color: theme.primaryText }]}>Confirmar y descontar</AppText>
          </TouchableOpacity>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ===================== MODAL: EDITAR PRESUPUESTO ===================== */}
      <Modal
        visible={editandoPresupuesto}
        transparent
        animationType="fade"
        onRequestClose={() => setEditandoPresupuesto(false)}
      >
        <KeyboardAvoidingView style={styles.editOverlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <TouchableWithoutFeedback onPress={() => setEditandoPresupuesto(false)}>
            <View style={[styles.editBackdrop, { backgroundColor: 'rgba(0,0,0,0.85)' }]} />
          </TouchableWithoutFeedback>

          <View style={[styles.editModal, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <AppText style={[styles.editTitle, { color: theme.text }]}>Ajustar presupuesto</AppText>
            <View style={[styles.editInputRow, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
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
            <View style={styles.editActions}>
              <TouchableOpacity style={[styles.editActionBtn, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]} onPress={() => setEditandoPresupuesto(false)}>
                <AppText style={[styles.editCancelText, { color: theme.text }]}>Cancelar</AppText>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.editActionBtn, { backgroundColor: theme.accent }]} onPress={handleSaveBudget}>
                <AppText style={[styles.editSaveText, { color: theme.primaryText }]}>Guardar</AppText>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* ===================== MODAL: ELEGIR RECETA ===================== */}
      <Modal visible={!!diaSeleccionado} transparent animationType="slide" onRequestClose={() => setDiaSeleccionado(null)}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={() => setDiaSeleccionado(null)}>
            <View style={styles.modalBackdrop} />
          </TouchableWithoutFeedback>

          <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
            <View style={styles.modalHeader}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <AppText style={[styles.modalTitle, { color: theme.text }]}>
                  {diaSeleccionado ? `Elige para el ${diaSeleccionado}` : ''}
                </AppText>
              </View>
              <TouchableOpacity onPress={() => setDiaSeleccionado(null)}>
                <MaterialCommunityIcons name="close" size={24} color={theme.text} />
              </TouchableOpacity>
            </View>

            <View style={[styles.searchContainer, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
              <MaterialCommunityIcons name="magnify" size={20} color={theme.textMuted} />
              <TextInput
                style={[styles.searchInput, { color: theme.text }]}
                placeholder="Buscar receta..."
                placeholderTextColor={theme.textMuted}
                value={busqueda}
                onChangeText={setBusqueda}
              />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {recetasFiltradas.map((item, index) => (
                <TouchableOpacity
                  key={`${String(item.id)}-${index}`}
                  style={[styles.modalItem, { borderBottomColor: theme.divider }]}
                  onPress={() => handleSeleccionarReceta(item.id)}
                >
                  <AppText style={[styles.modalItemText, { color: theme.text }]} numberOfLines={1}>
                    {item.titulo}
                  </AppText>
                  <MaterialCommunityIcons name="chevron-right" size={20} color={theme.accent} />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.xl },
  header: { marginTop: 20, marginBottom: 20 },
  eyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
  title: { fontSize: 32, fontWeight: '900', marginTop: 3 },
  subtitle: { fontSize: 13, fontWeight: '700', marginTop: 6 },

  budgetCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: 20, borderRadius: 20, borderWidth: 1, marginBottom: 16 },
  budgetLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  budgetLabel: { fontSize: 12, fontWeight: '800' },
  budgetAmount: { fontSize: 22, fontWeight: '900', marginTop: 4 },

  autoButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, paddingHorizontal: 20, borderRadius: 16, borderWidth: 1, marginBottom: 6 },
  autoButtonText: { fontSize: 14, fontWeight: '900', letterSpacing: 0.3 },
  autoHint: { fontSize: 11, fontWeight: '600', textAlign: 'center', marginBottom: 20 },

  diasContainer: { gap: 10 },
  diaCard: { borderRadius: 16, padding: 15, borderWidth: 1 },
  diaHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  diaHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  diaNombre: { fontSize: 14, fontWeight: '900', textTransform: 'uppercase' },
  hoyBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  hoyBadgeText: { fontSize: 9, fontWeight: '900', letterSpacing: 0.5 },

  addButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingVertical: 15, borderStyle: 'dashed', borderWidth: 1, borderRadius: 12 },
  addButtonText: { fontSize: 13, fontWeight: '800' },

  recetaAsignada: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, gap: 8 },
  recetaImgWrapper: { width: 56, height: 56, borderRadius: 12, overflow: 'hidden', borderWidth: 1 },
  recetaImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  recetaImgPlaceholder: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  recetaTitulo: { fontSize: 15, fontWeight: '700' },
  recetaCostoRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  recetaCosto: { color: '#8FB276', fontSize: 12, fontWeight: '900' },

  confirmButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 18, borderRadius: 18, marginTop: 30, gap: 8 },
  confirmText: { fontSize: 16, fontWeight: '900' },

  editOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  editBackdrop: { ...StyleSheet.absoluteFill },
  editModal: { width: '88%', borderRadius: 24, padding: 24, borderWidth: 1 },
  editTitle: { fontSize: 22, fontWeight: '900', marginBottom: 20 },
  editInputRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 16, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 14, gap: 8 },
  editCurrency: { fontSize: 18, fontWeight: '900' },
  editInput: { fontSize: 32, fontWeight: '900', textAlign: 'center', minWidth: 100, padding: 0 },
  editActions: { flexDirection: 'row', gap: 10, marginTop: 20 },
  editActionBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  editCancelText: { fontSize: 15, fontWeight: '900' },
  editSaveText: { fontSize: 15, fontWeight: '900' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'flex-end' },
  modalBackdrop: { flex: 1 },
  modalContent: { maxHeight: '85%', minHeight: '60%', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 20 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
  modalTitle: { fontSize: 20, fontWeight: '900' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1, gap: 8, marginBottom: 10 },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '600', paddingVertical: 10 },
  modalItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1 },
  modalItemText: { fontSize: 15, fontWeight: '700', flex: 1, paddingRight: 10 },
});