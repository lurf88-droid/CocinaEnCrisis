// components/despensa/AgregarIngredientesPanel.tsx
import { useMemo, useState, useCallback } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Search, X, Check, Plus, Sparkles, Package } from 'lucide-react-native';

import { AppText } from '@/components/ui/AppText';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import * as CatalogoModule from '@/data/catalogo-ingredientes';
import { PACKS } from '@/data/packs';

type IngredienteCatalogo = {
  id: string;
  nombre?: string;
  aliases?: string[];
  categoria?: string;
  subcategoria?: string;
  unidad?: string;
};

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function formatLabel(cat: string): string {
  const clean = cat.replace(/_/g, ' ').trim().toLowerCase();
  if (!clean) return '';
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

// ======================================================
// 🗂 AGRUPACIÓN DE CATEGORÍAS
// ======================================================
// Une categorías que en el catálogo están fragmentadas.
// Ej: "carnes" solo tiene 1 ítem, pero "proteinas" tiene 15.
// Al fusionarlas, el usuario ve TODAS las carnes en un solo chip.

const GRUPOS_CATEGORIA: Record<string, { id: string; label: string }> = {
  proteinas: { id: 'proteinas', label: 'Carnes y proteínas' },
  carnes: { id: 'proteinas', label: 'Carnes y proteínas' },
  proteinas_vegetales: { id: 'proteinas_vegetales', label: 'Proteínas vegetales' },

  chiles: { id: 'chiles', label: 'Chiles' },
  chiles_secos: { id: 'chiles', label: 'Chiles' },

  panaderia: { id: 'panaderia', label: 'Panadería y repostería' },
  reposteria: { id: 'panaderia', label: 'Panadería y repostería' },

  verduras: { id: 'verduras', label: 'Verduras' },
  frutas: { id: 'frutas', label: 'Frutas' },
  lacteos: { id: 'lacteos', label: 'Lácteos' },
  despensa: { id: 'despensa', label: 'Despensa' },
  especias: { id: 'especias', label: 'Especias' },
  condimentos: { id: 'condimentos', label: 'Condimentos' },
  bebidas: { id: 'bebidas', label: 'Bebidas' },
  bases_culinarias: { id: 'bases_culinarias', label: 'Bases culinarias' },
  salsas: { id: 'salsas', label: 'Salsas' },
  botanas: { id: 'botanas', label: 'Botanas' },
  refrigerador: { id: 'refrigerador', label: 'Refrigerador' },
};

const MIN_ITEMS_PARA_MOSTRAR_CHIP = 3;

function obtenerGrupo(categoriaRaw?: string): { id: string; label: string } {
  const norm = normalizar(categoriaRaw ?? '');
  const found = GRUPOS_CATEGORIA[norm];
  if (found) return found;
  if (!norm) return { id: 'otros', label: 'Otros' };
  return { id: norm, label: formatLabel(norm) };
}

function obtenerCatalogo(): IngredienteCatalogo[] {
  const mod = CatalogoModule as Record<string, unknown>;
  const directos = [
    mod.CATALOGO_INGREDIENTES,
    mod.CATALOGO,
    mod.INGREDIENTES,
    mod.catalogoIngredientes,
    mod.default,
  ];
  for (const c of directos) {
    if (Array.isArray(c)) return c as IngredienteCatalogo[];
  }
  for (const key of Object.keys(mod)) {
    const v = mod[key];
    if (
      Array.isArray(v) &&
      v.length > 0 &&
      typeof v[0] === 'object' &&
      v[0] !== null &&
      'id' in (v[0] as object)
    ) {
      return v as IngredienteCatalogo[];
    }
  }
  return [];
}

function encontrarIdPorNombre(
  nombre: string,
  catalogo: IngredienteCatalogo[],
): string | null {
  const norm = normalizar(nombre);
  if (!norm) return null;
  let best: { id: string; score: number } | null = null;

  for (const item of catalogo) {
    const candidatos = [item.id, item.nombre ?? '', ...(item.aliases ?? [])]
      .filter(Boolean)
      .map((x) => normalizar(String(x)));

    for (const c of candidatos) {
      let score = 0;
      if (c === norm) score = 100;
      else if (c.startsWith(norm)) score = 80;
      else if (c.includes(norm)) score = 50;

      if (score > 0 && (!best || score > best.score)) {
        best = { id: item.id, score };
      }
    }
  }
  return best?.id ?? null;
}


type Props = {
  ingredientes: string[];
  onAgregar: (id: string) => void;
  onEliminar?: (id: string) => void;
  onAgregarMuchos?: (ids: string[]) => void;
  ingredientesRapidos?: string[];
};

export function AgregarIngredientesPanel({
  ingredientes,
  onAgregar,
  onEliminar,
  onAgregarMuchos,
  ingredientesRapidos = [],
}: Props) {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const catalogo = useMemo(() => obtenerCatalogo(), []);
  const yaEn = useMemo(() => new Set(ingredientes), [ingredientes]);

  const [query, setQuery] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState<string>('todas');
  const [seleccionados, setSeleccionados] = useState<Set<string>>(new Set());

  // ======================================================
  // CATEGORÍAS AGRUPADAS + CONTEO
  // ======================================================
  const categorias = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();

    for (const item of catalogo) {
      const grupo = obtenerGrupo(item.categoria);
      const prev = counts.get(grupo.id);
      if (prev) prev.count += 1;
      else counts.set(grupo.id, { label: grupo.label, count: 1 });
    }

    const lista = Array.from(counts.entries())
      .filter(([, info]) => info.count >= MIN_ITEMS_PARA_MOSTRAR_CHIP)
      .map(([id, info]) => ({ id, label: info.label, count: info.count }))
      .sort((a, b) => a.label.localeCompare(b.label));

    return [{ id: 'todas', label: 'Todas', count: catalogo.length }, ...lista];
  }, [catalogo]);

  // Si la categoría activa desaparece del listado, vuelve a "todas"
  const categoriaActivaValida = useMemo(() => {
    if (categoriaActiva === 'todas') return true;
    return categorias.some((c) => c.id === categoriaActiva);
  }, [categoriaActiva, categorias]);

  const categoriaEfectiva = categoriaActivaValida ? categoriaActiva : 'todas';

  const terminos = useMemo(
    () =>
      normalizar(query)
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    [query],
  );

  const hayBusquedaOCategoria =
    query.trim().length > 0 || categoriaEfectiva !== 'todas';

  const resultados = useMemo(() => {
    if (!hayBusquedaOCategoria) return [];

    const filtered = catalogo.filter((item) => {
      if (categoriaEfectiva !== 'todas') {
        const grupoItem = obtenerGrupo(item.categoria).id;
        if (grupoItem !== categoriaEfectiva) return false;
      }
      if (terminos.length === 0) return true;

      const nombres = [
        item.nombre ?? '',
        item.id,
        item.subcategoria ?? '',
        ...(item.aliases ?? []),
      ].map((x) => normalizar(String(x)));

      return terminos.some((t) => nombres.some((n) => n.includes(t)));
    });

    return filtered
      .sort((a, b) => {
        const aIn = yaEn.has(a.id) ? 1 : 0;
        const bIn = yaEn.has(b.id) ? 1 : 0;
        if (aIn !== bIn) return aIn - bIn;
        return String(a.nombre ?? a.id).localeCompare(String(b.nombre ?? b.id));
      })
      .slice(0, 120);
  }, [catalogo, categoriaEfectiva, hayBusquedaOCategoria, terminos, yaEn]);

  const toggleSeleccion = useCallback(
    (id: string) => {
      if (yaEn.has(id)) return;
      setSeleccionados((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    },
    [yaEn],
  );

  const limpiarSeleccion = useCallback(() => {
    setSeleccionados(new Set());
  }, []);

  const confirmarSeleccion = useCallback(() => {
    const ids = Array.from(seleccionados);
    if (ids.length === 0) return;

    if (onAgregarMuchos) onAgregarMuchos(ids);
    else ids.forEach((id) => onAgregar(id));

    setSeleccionados(new Set());
    setQuery('');
  }, [seleccionados, onAgregar, onAgregarMuchos]);

  const quickItems = useMemo(() => {
    const out: { id: string; nombre: string }[] = [];
    const seen = new Set<string>();

    for (const nombre of ingredientesRapidos) {
      const id = encontrarIdPorNombre(nombre, catalogo);
      if (!id || seen.has(id)) continue;
      seen.add(id);
      const info = catalogo.find((i) => i.id === id);
      out.push({ id, nombre: info?.nombre ?? formatLabel(nombre) });
    }
    return out;
  }, [ingredientesRapidos, catalogo]);

  const packsResueltos = useMemo(() => {
    return PACKS.map((pack) => {
      const ids: string[] = [];
      for (const nombre of pack.buscar) {
        const id = encontrarIdPorNombre(nombre, catalogo);
        if (id && !ids.includes(id)) ids.push(id);
      }
      const nuevos = ids.filter((id) => !yaEn.has(id));
      return { ...pack, ids, nuevos };
    });
  }, [catalogo, yaEn]);

  const agregarPack = useCallback(
    (ids: string[]) => {
      if (ids.length === 0) return;
      if (onAgregarMuchos) onAgregarMuchos(ids);
      else ids.forEach((id) => onAgregar(id));
    },
    [onAgregar, onAgregarMuchos],
  );

  const toggleQuick = useCallback(
    (id: string) => {
      if (yaEn.has(id)) onEliminar?.(id);
      else onAgregar(id);
    },
    [yaEn, onAgregar, onEliminar],
  );

  const seleccionadosCount = seleccionados.size;

  return (
    <View style={styles.wrap}>
      {/* HEADER */}
      <View style={styles.headerRow}>
        <View style={styles.headerIcon}>
          <Package size={20} color={theme.accent} strokeWidth={2.5} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText style={styles.headerEyebrow}>AGREGAR INGREDIENTES</AppText>
          <AppText style={styles.headerTitle}>¿Qué tienes hoy?</AppText>
        </View>
        <View style={styles.totalBadge}>
          <AppText style={styles.totalBadgeValue}>{ingredientes.length}</AppText>
          <AppText style={styles.totalBadgeLabel}>TOTAL</AppText>
        </View>
      </View>

      {/* PACKS */}
      <View style={styles.sectionBlock}>
        <View style={styles.sectionLabelRow}>
          <Sparkles size={12} color={theme.accent} strokeWidth={2.5} />
          <AppText style={styles.sectionLabel}>PACKS RÁPIDOS</AppText>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.packsRow}
        >
          {packsResueltos.map((pack) => {
            const completos = pack.nuevos.length === 0;
            return (
              <TouchableOpacity
                key={pack.id}
                activeOpacity={0.86}
                disabled={completos}
                onPress={() => agregarPack(pack.nuevos)}
                style={[styles.packCard, completos && { opacity: 0.55 }]}
              >
                <View style={styles.packTop}>
                  <AppText style={styles.packEmoji}>{pack.emoji}</AppText>
                  <View
                    style={[
                      styles.packCountBadge,
                      completos && { backgroundColor: theme.success },
                    ]}
                  >
                    {completos ? (
                      <Check size={11} color={theme.primaryText} strokeWidth={3} />
                    ) : (
                      <AppText style={styles.packCountText}>
                        +{pack.nuevos.length}
                      </AppText>
                    )}
                  </View>
                </View>
                <AppText style={styles.packName} numberOfLines={1}>
                  {pack.nombre}
                </AppText>
                <AppText style={styles.packDesc} numberOfLines={1}>
                  {pack.descripcion}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* BUSCADOR */}
      <View style={styles.searchRow}>
        <Search size={18} color={theme.accent} strokeWidth={2.5} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Ej. queso, chile, pollo..."
          placeholderTextColor={theme.textMuted}
          style={styles.searchInput}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity
            onPress={() => setQuery('')}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <X size={16} color={theme.textMuted} strokeWidth={2.5} />
          </TouchableOpacity>
        )}
      </View>

      {/* CATEGORÍAS AGRUPADAS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catRow}
      >
        {categorias.map((cat) => {
          const activa = categoriaEfectiva === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setCategoriaActiva(cat.id)}
              activeOpacity={0.8}
              style={[
                styles.catChip,
                activa && {
                  backgroundColor: theme.accent,
                  borderColor: theme.accent,
                },
              ]}
            >
              <AppText
                style={[
                  styles.catChipText,
                  { color: activa ? theme.primaryText : theme.textMuted },
                ]}
              >
                {cat.label}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* RESULTADOS */}
      {hayBusquedaOCategoria && (
        <View style={styles.resultsCard}>
          {resultados.length === 0 ? (
            <View style={styles.emptyResults}>
              <Search size={28} color={theme.textMuted} strokeWidth={2} />
              <AppText style={styles.emptyResultsText}>
                {query ? `Sin resultados para "${query}"` : 'Sin resultados'}
              </AppText>
            </View>
          ) : (
            <ScrollView
              style={{ maxHeight: 280 }}
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {resultados.map((item) => {
                const yaEsta = yaEn.has(item.id);
                const seleccionado = seleccionados.has(item.id);

                return (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => toggleSeleccion(item.id)}
                    disabled={yaEsta}
                    activeOpacity={0.7}
                    style={[
                      styles.resultRow,
                      seleccionado && { backgroundColor: theme.iconBg },
                      yaEsta && { opacity: 0.4 },
                    ]}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        seleccionado && {
                          backgroundColor: theme.accent,
                          borderColor: theme.accent,
                        },
                        yaEsta && {
                          backgroundColor: theme.success,
                          borderColor: theme.success,
                        },
                      ]}
                    >
                      {(seleccionado || yaEsta) && (
                        <Check size={13} color={theme.primaryText} strokeWidth={3} />
                      )}
                    </View>
                    <View style={{ flex: 1 }}>
                      <AppText style={styles.resultName} numberOfLines={1}>
                        {item.nombre ?? item.id}
                      </AppText>
                      {!!item.categoria && (
                        <AppText style={styles.resultCat}>
                          {obtenerGrupo(item.categoria).label}
                          {item.subcategoria
                            ? ` · ${formatLabel(item.subcategoria)}`
                            : ''}
                        </AppText>
                      )}
                    </View>
                    {yaEsta && (
                      <AppText style={styles.alreadyTag}>Ya tienes</AppText>
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          )}
        </View>
      )}

      {/* BARRA DE SELECCIÓN */}
      {seleccionadosCount > 0 && (
        <View style={styles.selectionBar}>
          <TouchableOpacity
            onPress={limpiarSeleccion}
            style={styles.clearBtn}
            activeOpacity={0.8}
          >
            <AppText style={styles.clearBtnText}>Limpiar</AppText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={confirmarSeleccion}
            style={styles.addBtn}
            activeOpacity={0.86}
          >
            <Check size={17} color={theme.primaryText} strokeWidth={3} />
            <AppText style={styles.addBtnText}>
              Agregar {seleccionadosCount}{' '}
              {seleccionadosCount === 1 ? 'ingrediente' : 'ingredientes'}
            </AppText>
          </TouchableOpacity>
        </View>
      )}

      {/* ACCESO RÁPIDO */}
      {quickItems.length > 0 && (
        <View style={styles.sectionBlock}>
          <View style={styles.sectionLabelRow}>
            <Plus size={12} color={theme.accent} strokeWidth={3} />
            <AppText style={styles.sectionLabel}>ACCESO RÁPIDO</AppText>
          </View>

          <View style={styles.quickWrap}>
            {quickItems.map((item) => {
              const yaEsta = yaEn.has(item.id);
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => toggleQuick(item.id)}
                  activeOpacity={0.8}
                  style={[
                    styles.quickChip,
                    yaEsta && {
                      backgroundColor: theme.iconBg,
                      borderColor: theme.success,
                    },
                  ]}
                >
                  <AppText
                    style={[styles.quickChipText, { color: theme.text }]}
                    numberOfLines={1}
                  >
                    {item.nombre}
                  </AppText>
                  {yaEsta ? (
                    <Check size={14} color={theme.success} strokeWidth={3} />
                  ) : (
                    <Plus size={14} color={theme.accent} strokeWidth={3} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
}

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    wrap: { gap: 14 },

    headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    headerIcon: {
      width: 42,
      height: 42,
      borderRadius: 13,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerEyebrow: {
      color: theme.accent,
      fontSize: 8,
      fontWeight: '900',
      letterSpacing: 1.4,
    },
    headerTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '900',
      marginTop: 2,
    },
    totalBadge: {
      minWidth: 48,
      height: 42,
      paddingHorizontal: 8,
      borderRadius: 13,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },
    totalBadgeValue: {
      color: theme.accent,
      fontSize: 15,
      fontWeight: '900',
    },
    totalBadgeLabel: {
      color: theme.textMuted,
      fontSize: 7,
      fontWeight: '900',
      letterSpacing: 1,
    },

    sectionBlock: { gap: 8 },
    sectionLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    sectionLabel: {
      color: theme.textMuted,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.4,
    },

    packsRow: { gap: 10, paddingRight: 8, paddingVertical: 2 },
    packCard: {
      width: 136,
      padding: 12,
      borderRadius: 16,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    packTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    packEmoji: { fontSize: 22 },
    packCountBadge: {
      minWidth: 30,
      height: 22,
      paddingHorizontal: 6,
      borderRadius: 999,
      backgroundColor: theme.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    packCountText: {
      color: theme.primaryText,
      fontSize: 10,
      fontWeight: '900',
    },
    packName: { color: theme.text, fontSize: 13, fontWeight: '900' },
    packDesc: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
      marginTop: 2,
    },

    searchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingHorizontal: 14,
      paddingVertical: 2,
      borderRadius: 14,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.cardBorder,
    },
    searchInput: {
      flex: 1,
      paddingVertical: 12,
      color: theme.text,
      fontSize: 15,
      fontWeight: '700',
    },

    catRow: { gap: 8, paddingVertical: 2, paddingRight: 12 },
    catChip: {
      paddingHorizontal: 13,
      paddingVertical: 7,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    catChipText: {
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 0.2,
    },

    resultsCard: {
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
      overflow: 'hidden',
    },
    emptyResults: { paddingVertical: 28, alignItems: 'center', gap: 8 },
    emptyResultsText: {
      color: theme.textMuted,
      fontSize: 13,
      fontWeight: '700',
    },
    resultRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 11,
      paddingHorizontal: 12,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.divider,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 7,
      borderWidth: 2,
      borderColor: theme.cardBorder,
      backgroundColor: theme.inputBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    resultName: { color: theme.text, fontSize: 14, fontWeight: '800' },
    resultCat: {
      color: theme.textMuted,
      fontSize: 10,
      fontWeight: '700',
      marginTop: 2,
    },
    alreadyTag: {
      color: theme.success,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.4,
    },

    selectionBar: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    clearBtn: {
      paddingHorizontal: 16,
      paddingVertical: 13,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    clearBtnText: { color: theme.textMuted, fontSize: 12, fontWeight: '900' },
    addBtn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingVertical: 14,
      borderRadius: 14,
      backgroundColor: theme.accent,
    },
    addBtnText: { color: theme.primaryText, fontSize: 13, fontWeight: '900' },

    quickWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    quickChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      paddingHorizontal: 12,
      paddingVertical: 9,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.cardBorder,
      backgroundColor: theme.card,
    },
    quickChipText: { fontSize: 12, fontWeight: '900' },
  });