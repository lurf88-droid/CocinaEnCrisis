// app/revisar-ticket.tsx
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useSesionCompra } from '@/context/SesionCompraContext';
import { usePremium } from '@/context/PremiumContext';
import { CATALOGO_INGREDIENTES } from '@/data/catalogo-ingredientes';
import { crearItem, crearTicket } from '@/lib/sesion';
import { matchIngredienteV2 } from '@/lib/ocr/matchCatalogoV2';
import { getQuota } from '@/lib/premium/ticketQuota';
import type { ItemTicket } from '@/types/sesion';

function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function RevisarTicketScreen() {
  const insets = useSafeAreaInsets();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { ticketId } = useLocalSearchParams<{ ticketId?: string }>();
  const { sesion, cargando, agregarTicket, editarTicket } = useSesionCompra();
  const { isPremium, esBeta } = usePremium();
  const tieneAccesoTotal = isPremium || esBeta;

  const isEdit = !!ticketId;
  const ticketOriginal = isEdit
    ? sesion?.tickets.find(t => t.id === ticketId)
    : undefined;

  const [tienda, setTienda] = useState('');
  const [items, setItems] = useState<ItemTicket[]>([]);
  const [searchVisible, setSearchVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [editItemId, setEditItemId] = useState<string | null>(null);

  const hasInit = useRef(false);
  useEffect(() => {
    if (hasInit.current) return;
    if (isEdit && ticketOriginal) {
      setTienda(ticketOriginal.tienda ?? '');
      setItems(ticketOriginal.items);
      hasInit.current = true;
    } else if (!isEdit) {
      hasInit.current = true;
    }
  }, [isEdit, ticketOriginal]);

  const resultados = useMemo(() => {
    const q = normalizarTexto(query);
    if (q.length < 2) return [];
    const score = (ing: any): number => {
      const nombre = normalizarTexto(ing.nombre ?? '');
      const aliases = (ing.aliases ?? []).map((a: any) =>
        normalizarTexto(String(a)),
      );
      const id = normalizarTexto(ing.id ?? '');
      let s = 0;
      if (nombre === q) s = 100;
      else if (nombre.startsWith(q)) s = 80;
      else if (nombre.split(/\s+/).some((w: string) => w.startsWith(q))) s = 60;
      else if (nombre.includes(q)) s = 40;
      for (const a of aliases) {
        if (a === q) s = Math.max(s, 90);
        else if (a.startsWith(q)) s = Math.max(s, 70);
        else if (a.split(/\s+/).some((w: string) => w.startsWith(q))) s = Math.max(s, 50);
        else if (a.includes(q)) s = Math.max(s, 30);
      }
      if (id.includes(q)) s = Math.max(s, 20);
      return s;
    };
    return CATALOGO_INGREDIENTES.map(ing => ({ ing, s: score(ing) }))
      .filter(({ s }) => s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 40)
      .map(({ ing }) => ing);
  }, [query]);

  const handleAddItem = (ingrediente: {
    id: string;
    nombre: string;
    unidad: string;
  }) => {
    const nuevo = crearItem({
      ingredienteId: ingrediente.id,
      nombre: ingrediente.nombre,
      cantidad: 1,
      unidad: ingrediente.unidad,
      fuente: 'manual',
    });
    setItems(prev => [...prev, nuevo]);
    setQuery('');
    setSearchVisible(false);
    void Haptics.selectionAsync();
  };

  const handleEliminarItem = (itemId: string) => {
    setItems(prev => prev.filter(i => i.id !== itemId));
  };

  const handleGuardarItemEdit = (
    itemId: string,
    cambios: Partial<Pick<ItemTicket, 'cantidad' | 'unidad' | 'precioTotal'>>,
  ) => {
    setItems(prev =>
      prev.map(i => (i.id === itemId ? { ...i, ...cambios, confirmado: true } : i)),
    );
    setEditItemId(null);
  };

  const handleGuardarTicket = async () => {
    if (items.length === 0) {
      Alert.alert('Sin items', 'Agrega al menos un ingrediente antes de guardar.');
      return;
    }

    // Segunda pasada de match para noCatalogados
    const itemsFinales = items.map(it => {
      if (!it.noCatalogado) return it;
      const m = matchIngredienteV2(it.nombre, it.unidad);
      if (m.match) {
        return {
          ...it,
          ingredienteId: m.ingredienteId!,
          nombre: m.nombreCatalogo!,
          unidad: m.unidad,
          noCatalogado: false,
          confirmado: true,
        };
      }
      return { ...it, confirmado: true };
    });

    if (isEdit && ticketId) {
      editarTicket(ticketId, {
        tienda: tienda.trim() || undefined,
        items: itemsFinales,
      });
    } else {
      agregarTicket(
        crearTicket({
          tienda: tienda.trim() || undefined,
          items: itemsFinales,
          fuente: 'manual',
        }),
      );
    }

    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // 🆕 Si es free y es su primer ticket del mes, celebrar
    if (!tieneAccesoTotal && !isEdit) {
      const quota = await getQuota();
      if (quota.usados === 0) {
        router.back();
        setTimeout(() => {
          Alert.alert(
            '¡Ticket guardado! 🎉',
            'Chef Luna ya está analizando tu compra. ¿Ver las recetas nuevas?',
            [
              { text: 'Más tarde', style: 'cancel' },
              {
                text: 'Ver recetas',
                onPress: () => router.replace('/(tabs)/despensa'),
              },
            ],
          );
        }, 400);
        return;
      }
    }

    router.back();
  };

  if (cargando) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={theme.accent} size="large" />
      </View>
    );
  }

  if (isEdit && !ticketOriginal) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Ticket no encontrado</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const total = items.reduce((s, i) => s + (i.precioTotal ?? 0), 0);
  const noCatalogadosCount = items.filter(i => i.noCatalogado).length;

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 80 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={22}
              color={theme.text}
            />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>
              {isEdit ? 'EDITAR TICKET' : 'NUEVO TICKET'}
            </Text>
            <Text style={styles.title}>
              {items.length} {items.length === 1 ? 'item' : 'items'} · $
              {total.toFixed(0)}
            </Text>
          </View>
        </View>

        {/* MINIATURA DEL TICKET ORIGINAL */}
        {ticketOriginal?.imagenUri && (
          <View style={{ marginBottom: 12 }}>
            <Text style={styles.sectionLabel}>TICKET ORIGINAL</Text>
            <Image
              source={{ uri: ticketOriginal.imagenUri }}
              style={{
                width: '100%',
                height: 160,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: theme.cardBorder,
              }}
              resizeMode="cover"
            />
          </View>
        )}

        {/* RESUMEN SI VIENE DE OCR */}
        {ticketOriginal?.fuente === 'ticket_ocr' && (
          <View
            style={{
              backgroundColor: theme.card,
              borderRadius: 14,
              padding: 14,
              borderWidth: 1,
              borderColor: theme.cardBorder,
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                color: theme.textMuted,
                fontSize: 11,
                fontWeight: '800',
                letterSpacing: 1.2,
              }}
            >
              RESUMEN DEL TICKET
            </Text>
            <Text
              style={{
                color: theme.text,
                fontSize: 15,
                fontWeight: '900',
                marginTop: 4,
              }}
            >
              {items.length} productos · ${total.toFixed(2)}
            </Text>
            {noCatalogadosCount > 0 && (
              <Text
                style={{
                  color: '#FFB400',
                  fontSize: 12,
                  fontWeight: '800',
                  marginTop: 6,
                }}
              >
                ⚠ {noCatalogadosCount} producto(s) fuera de tu catálogo
              </Text>
            )}
          </View>
        )}

        {/* TIENDA */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>TIENDA (opcional)</Text>
          <TextInput
            style={styles.input}
            value={tienda}
            onChangeText={setTienda}
            placeholder="Ej. Walmart, Mercado, Carnicería Juan"
            placeholderTextColor={theme.textMuted}
          />
        </View>

        {/* ITEMS */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ITEMS ({items.length})</Text>
          {items.length === 0 ? (
            <View style={styles.emptyItems}>
              <Text style={styles.emptyItemsText}>
                Aún no hay items. Toca "Agregar ingrediente" abajo.
              </Text>
            </View>
          ) : (
            items.map(item => {
              let badgeColor = '#22D3A6';
              let badgeLabel = 'LISTO';
              if (item.fuente === 'ticket_ocr' && !item.confirmado) {
                badgeColor = item.noCatalogado ? '#E5484D' : '#FFB400';
                badgeLabel = 'REVISAR';
              }
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.itemRow}
                  onPress={() => setEditItemId(item.id)}
                  activeOpacity={0.7}
                >
                  <View style={{ flex: 1 }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <Text style={styles.itemName} numberOfLines={1}>
                        {item.nombre}
                      </Text>
                      {item.fuente === 'ticket_ocr' && (
                        <View
                          style={{
                            backgroundColor: badgeColor + '22',
                            paddingHorizontal: 6,
                            paddingVertical: 2,
                            borderRadius: 6,
                          }}
                        >
                          <Text
                            style={{
                              color: badgeColor,
                              fontSize: 9,
                              fontWeight: '900',
                            }}
                          >
                            {badgeLabel}
                          </Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.itemMeta}>
                      {item.cantidad} {item.unidad} · $
                      {(item.precioTotal ?? 0).toFixed(0)}
                    </Text>
                  </View>
                  <MaterialCommunityIcons
                    name="pencil"
                    size={18}
                    color={theme.accent}
                  />
                </TouchableOpacity>
              );
            })
          )}
          <TouchableOpacity
            style={styles.addItemBtn}
            onPress={() => setSearchVisible(true)}
            activeOpacity={0.86}
          >
            <MaterialCommunityIcons name="plus" size={18} color={theme.accent} />
            <Text style={styles.addItemBtnText}>Agregar ingrediente</Text>
          </TouchableOpacity>
        </View>

        {/* BOTÓN GUARDAR */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={handleGuardarTicket}
          activeOpacity={0.86}
        >
          <MaterialCommunityIcons
            name="check"
            size={22}
            color={theme.primaryText}
          />
          <Text style={styles.saveBtnText}>
            {isEdit ? 'Guardar cambios' : 'Agregar a la sesión'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* MODAL: buscar ingrediente */}
      <Modal
        visible={searchVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setSearchVisible(false)}
      >
        <View
          style={[
            styles.searchModal,
            {
              paddingTop: insets.top + 12,
              paddingBottom: insets.bottom + 12,
            },
          ]}
        >
          <View style={styles.searchHeader}>
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Buscar ingrediente..."
              placeholderTextColor={theme.textMuted}
              autoFocus
              autoCorrect={false}
              autoCapitalize="none"
            />
            <TouchableOpacity
              onPress={() => {
                setQuery('');
                setSearchVisible(false);
              }}
              style={styles.searchClose}
            >
              <MaterialCommunityIcons
                name="close"
                size={22}
                color={theme.text}
              />
            </TouchableOpacity>
          </View>

          {resultados.length === 0 ? (
            <Text style={styles.searchHint}>
              {query.trim().length < 2
                ? 'Escribe al menos 2 letras para buscar.'
                : `Sin resultados para "${query}"`}
            </Text>
          ) : (
            <ScrollView
              style={{ flex: 1 }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 24 }}
            >
              {resultados.map((item, idx) => (
                <TouchableOpacity
                  key={`${item.id}-${idx}`}
                  style={styles.resultRow}
                  onPress={() =>
                    handleAddItem({
                      id: item.id,
                      nombre: item.nombre,
                      unidad: item.unidad,
                    })
                  }
                  activeOpacity={0.7}
                >
                  <Text style={styles.resultName}>{item.nombre}</Text>
                  <Text style={styles.resultMeta}>{item.unidad}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>
      </Modal>

      {/* MODAL: editar item */}
      <EditItemModal
        item={items.find(i => i.id === editItemId) ?? null}
        onClose={() => setEditItemId(null)}
        onSave={handleGuardarItemEdit}
        onDelete={handleEliminarItem}
        styles={styles}
        theme={theme}
      />
    </View>
  );
}

// ======================================================
// MODAL EDICIÓN
// ======================================================

function EditItemModal({
  item,
  onClose,
  onSave,
  onDelete,
  styles,
  theme,
}: {
  item: ItemTicket | null;
  onClose: () => void;
  onSave: (
    itemId: string,
    cambios: Partial<Pick<ItemTicket, 'cantidad' | 'unidad' | 'precioTotal'>>,
  ) => void;
  onDelete: (itemId: string) => void;
  styles: ReturnType<typeof createStyles>;
  theme: ThemeColors;
}) {
  const [cantidad, setCantidad] = useState('');
  const [unidad, setUnidad] = useState('');
  const [precio, setPrecio] = useState('');

  useEffect(() => {
    if (item) {
      setCantidad(String(item.cantidad));
      setUnidad(item.unidad);
      setPrecio(item.precioTotal !== undefined ? String(item.precioTotal) : '');
    }
  }, [item?.id]);

  if (!item) return null;

  const handleGuardar = () => {
    const cantidadNum = parseFloat(cantidad.replace(',', '.'));
    const precioNum = parseFloat(precio.replace(',', '.'));
    if (!Number.isFinite(cantidadNum) || cantidadNum <= 0) {
      Alert.alert('Cantidad inválida', 'Ingresa un número mayor a 0.');
      return;
    }
    onSave(item.id, {
      cantidad: cantidadNum,
      unidad: unidad.trim() || item.unidad,
      precioTotal:
        Number.isFinite(precioNum) && precioNum >= 0 ? precioNum : undefined,
    });
  };

  const handleEliminar = () => {
    Alert.alert('Eliminar item', `¿Quitar "${item.nombre}" del ticket?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          onDelete(item.id);
          onClose();
        },
      },
    ]);
  };

  return (
    <Modal visible={!!item} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.editOverlay}>
        <View style={styles.editCard}>
          <Text style={styles.editTitle} numberOfLines={2}>
            {item.nombre}
          </Text>
          <View style={styles.editRow}>
            <View style={{ flex: 2 }}>
              <Text style={styles.editLabel}>CANTIDAD</Text>
              <TextInput
                style={styles.editInput}
                value={cantidad}
                onChangeText={setCantidad}
                keyboardType="decimal-pad"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.editLabel}>UNIDAD</Text>
              <TextInput
                style={styles.editInput}
                value={unidad}
                onChangeText={setUnidad}
                placeholder="kg / g / pz"
                placeholderTextColor={theme.textMuted}
              />
            </View>
          </View>
          <View style={styles.editRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.editLabel}>PRECIO TOTAL (opcional)</Text>
              <TextInput
                style={styles.editInput}
                value={precio}
                onChangeText={setPrecio}
                keyboardType="decimal-pad"
                placeholder="Ej. 48"
                placeholderTextColor={theme.textMuted}
              />
            </View>
          </View>
          <View style={styles.editActions}>
            <TouchableOpacity style={styles.editDelete} onPress={handleEliminar}>
              <MaterialCommunityIcons
                name="trash-can-outline"
                size={18}
                color="#E5484D"
              />
              <Text style={styles.editDeleteText}>Eliminar</Text>
            </TouchableOpacity>
            <View style={{ flex: 1 }} />
            <TouchableOpacity style={styles.editCancel} onPress={onClose}>
              <Text style={styles.editCancelText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.editSave} onPress={handleGuardar}>
              <Text style={styles.editSaveText}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: theme.background },
    container: { flex: 1 },
    content: { paddingHorizontal: 16 },
    center: {
      flex: 1,
      backgroundColor: theme.background,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    },
    errorText: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '700',
      marginBottom: 16,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingBottom: 16,
    },
    backBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    eyebrow: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 2,
      marginBottom: 4,
    },
    title: { color: theme.text, fontSize: 22, fontWeight: '900' },
    section: { marginBottom: 20 },
    sectionLabel: {
      color: theme.accent,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 1.5,
      marginBottom: 8,
    },
    input: {
      backgroundColor: theme.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      color: theme.text,
      fontSize: 15,
      fontWeight: '700',
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    emptyItems: { paddingVertical: 24, alignItems: 'center' },
    emptyItemsText: {
      color: theme.textMuted,
      fontSize: 13,
      fontStyle: 'italic',
      textAlign: 'center',
    },
    itemRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: theme.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      padding: 14,
      marginBottom: 8,
    },
    itemName: { color: theme.text, fontSize: 14, fontWeight: '800' },
    itemMeta: {
      color: theme.textMuted,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 2,
    },
    addItemBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      minHeight: 48,
      marginTop: 8,
      borderRadius: 14,
      borderWidth: 1.5,
      borderColor: theme.accent,
      borderStyle: 'dashed',
    },
    addItemBtnText: { color: theme.accent, fontSize: 14, fontWeight: '900' },
    saveBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      minHeight: 58,
      marginTop: 8,
      borderRadius: 18,
      backgroundColor: theme.accent,
    },
    saveBtnText: {
      color: theme.primaryText,
      fontSize: 16,
      fontWeight: '900',
    },
    searchModal: {
      flex: 1,
      backgroundColor: theme.background,
      paddingHorizontal: 0,
      paddingTop: 16,
    },
    searchHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingHorizontal: 16,
      paddingBottom: 12,
    },
    searchInput: {
      flex: 1,
      backgroundColor: theme.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      color: theme.text,
      fontSize: 16,
      fontWeight: '700',
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    searchClose: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    searchHint: {
      color: theme.textMuted,
      fontSize: 13,
      textAlign: 'center',
      marginTop: 32,
      paddingHorizontal: 24,
      fontWeight: '700',
    },
    resultRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: theme.cardBorder,
    },
    resultName: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '700',
      flex: 1,
    },
    resultMeta: { color: theme.textMuted, fontSize: 12, fontWeight: '700' },
    editOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.7)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    editCard: {
      width: '100%',
      backgroundColor: theme.card,
      borderRadius: 22,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    editTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '900',
      marginBottom: 16,
    },
    editRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
    editLabel: {
      color: theme.accent,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.2,
      marginBottom: 6,
    },
    editInput: {
      backgroundColor: theme.inputBg,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      color: theme.text,
      fontSize: 16,
      fontWeight: '800',
      paddingHorizontal: 12,
      paddingVertical: 10,
    },
    editActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginTop: 16,
    },
    editDelete: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingVertical: 10,
      paddingHorizontal: 8,
    },
    editDeleteText: { color: '#E5484D', fontSize: 13, fontWeight: '800' },
    editCancel: {
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    editCancelText: { color: theme.text, fontSize: 14, fontWeight: '800' },
    editSave: {
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 12,
      backgroundColor: theme.accent,
    },
    editSaveText: {
      color: theme.primaryText,
      fontSize: 14,
      fontWeight: '900',
    },
  });