// app/precios-reales.tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  Platform,
  TextInput,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  TrendingUp,
  ShoppingBasket,
  Sparkles,
  Lock,
  Trash2,
  Receipt,
  Info,
  Search,
  X,
  Check,
} from 'lucide-react-native';
import { PREMIUM_COPY } from '@/constants/premium';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { usePremium } from '@/context/PremiumContext';
import {
  usePreciosAprendidos,
  type PrecioAprendido,
} from '@/context/PreciosAprendidosContext';
import { useIngredientes } from '@/context/IngredientesContext';
import { Spacing } from '@/constants/theme';
import { formatearPrecio } from '@/data/recetas';
import {
  CATALOGO_INGREDIENTES,
  obtenerIngrediente,
  type IngredienteCatalogo,
} from '@/data/catalogo-ingredientes';
import {
  calcularStatsCompras,
  topIngredientesPorGasto,
  etiquetaConfianza,
} from '@/utils/precios-aprendidos';

// ======================================================
// CATEGORÍAS PARA FILTRAR / AGRUPAR
// ======================================================

type CatGrupo =
  | 'todos'
  | 'verduras'
  | 'carnes'
  | 'lacteos'
  | 'despensa'
  | 'condimentos'
  | 'salsas'
  | 'bebidas'
  | 'otros';

const FILTROS: { key: CatGrupo; label: string; emoji: string }[] = [
  { key: 'todos', label: 'Todos', emoji: '🍽️' },
  { key: 'verduras', label: 'Verduras y frutas', emoji: '🥬' },
  { key: 'carnes', label: 'Carnes y proteínas', emoji: '🥩' },
  { key: 'lacteos', label: 'Lácteos', emoji: '🥛' },
  { key: 'despensa', label: 'Despensa y granos', emoji: '🌾' },
  { key: 'condimentos', label: 'Especias', emoji: '🧂' },
  { key: 'salsas', label: 'Salsas y bases', emoji: '🥫' },
  { key: 'bebidas', label: 'Bebidas', emoji: '🥤' },
  { key: 'otros', label: 'Otros', emoji: '📦' },
];

const GRUPO_META: Record<Exclude<CatGrupo, 'todos'>, { label: string; emoji: string }> = {
  verduras: { label: 'Verduras y frutas', emoji: '🥬' },
  carnes: { label: 'Carnes y proteínas', emoji: '🥩' },
  lacteos: { label: 'Lácteos', emoji: '🥛' },
  despensa: { label: 'Despensa y granos', emoji: '🌾' },
  condimentos: { label: 'Especias y condimentos', emoji: '🧂' },
  salsas: { label: 'Salsas y bases', emoji: '🥫' },
  bebidas: { label: 'Bebidas', emoji: '🥤' },
  otros: { label: 'Otros', emoji: '📦' },
};

function grupoDeCategoria(cat?: string): Exclude<CatGrupo, 'todos'> {
  const c = (cat ?? '').toLowerCase();
  if (['verduras', 'frutas', 'chiles', 'refrigerador'].includes(c)) return 'verduras';
  if (['carnes', 'proteinas'].includes(c)) return 'carnes';
  if (['lacteos'].includes(c)) return 'lacteos';
  if (
    [
      'despensa',
      'semillas_cereales',
      'panaderia',
      'reposteria',
      'proteinas_vegetales',
    ].includes(c)
  )
    return 'despensa';
  if (['especias', 'condimentos', 'chiles_secos'].includes(c)) return 'condimentos';
  if (['salsas', 'salsas_base', 'bases_culinarias'].includes(c)) return 'salsas';
  if (['bebidas'].includes(c)) return 'bebidas';
  return 'otros';
}

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function unidadCorta(u: string): string {
  const n = (u || '').toLowerCase();
  if (n === 'litro') return 'L';
  if (n === 'pieza') return 'pza';
  return u;
}

// ======================================================
// SCREEN
// ======================================================

export default function PreciosRealesScreen() {
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;

  const { precios, compras, aprenderPrecio, olvidarPrecio, limpiarTodo } =
    usePreciosAprendidos();
  const { ingredientes } = useIngredientes();

  const [busqueda, setBusqueda] = useState('');
  const [catFiltro, setCatFiltro] = useState<CatGrupo>('todos');
  const [soloDespensa, setSoloDespensa] = useState(false);

  const stats = useMemo(() => calcularStatsCompras(compras), [compras]);
  const top = useMemo(() => topIngredientesPorGasto(compras, 3), [compras]);
  const preciosList = useMemo(() => Object.values(precios), [precios]);

  const confianzaPromedio =
    preciosList.length > 0
      ? Math.round(
          preciosList.reduce((s, p) => s + p.confianza, 0) / preciosList.length,
        )
      : 0;

  // IDs de la despensa
  const idsDespensa = useMemo(() => {
    const raw = (ingredientes ?? []) as Array<string | { id: string }>;
    const ids = raw
      .map((i) => (typeof i === 'string' ? i : i?.id))
      .filter(Boolean) as string[];
    return Array.from(new Set(ids));
  }, [ingredientes]);

  const setDespensa = useMemo(() => new Set(idsDespensa), [idsDespensa]);

  // Filtrado de TODO el catálogo
  const grupos = useMemo(() => {
    const q = normalizar(busqueda);

    let list: IngredienteCatalogo[] = [...CATALOGO_INGREDIENTES];

    if (soloDespensa) {
      list = list.filter((i) => setDespensa.has(i.id));
    }

    if (catFiltro !== 'todos') {
      list = list.filter((i) => grupoDeCategoria(i.categoria) === catFiltro);
    }

    if (q.length > 0) {
      list = list.filter((i) => {
        const texto = normalizar(
          `${i.nombre} ${i.id} ${(i.aliases ?? []).join(' ')}`,
        );
        return texto.includes(q);
      });
    }

    // Agrupar por categoría
    const map = new Map<
      Exclude<CatGrupo, 'todos'>,
      IngredienteCatalogo[]
    >();

    for (const ing of list) {
      const g = grupoDeCategoria(ing.categoria);
      const arr = map.get(g) ?? [];
      arr.push(ing);
      map.set(g, arr);
    }

    const orden: Exclude<CatGrupo, 'todos'>[] = [
      'verduras',
      'carnes',
      'lacteos',
      'despensa',
      'condimentos',
      'salsas',
      'bebidas',
      'otros',
    ];

    const result: {
      key: Exclude<CatGrupo, 'todos'>;
      label: string;
      emoji: string;
      items: IngredienteCatalogo[];
    }[] = [];

    for (const k of orden) {
      const arr = map.get(k);
      if (!arr || arr.length === 0) continue;
      arr.sort((a, b) => {
        const aReal = precios[a.id] ? 0 : 1;
        const bReal = precios[b.id] ? 0 : 1;
        if (aReal !== bReal) return aReal - bReal;
        return a.nombre.localeCompare(b.nombre, 'es');
      });
      result.push({
        key: k,
        label: GRUPO_META[k].label,
        emoji: GRUPO_META[k].emoji,
        items: arr,
      });
    }

    return result;
  }, [busqueda, catFiltro, soloDespensa, setDespensa, precios]);

  const totalMostrados = useMemo(
    () => grupos.reduce((s, g) => s + g.items.length, 0),
    [grupos],
  );

  // ============ GATING ============
  if (!efectivoPremium) {
    return (
      <Screen style={styles.container}>
        <Header theme={theme} />
        <View style={styles.lockedBox}>
          <View
            style={[
              styles.lockedIcon,
              { backgroundColor: theme.iconBg, borderColor: theme.accent },
            ]}
          >
            <Lock size={40} color={theme.accent} strokeWidth={2.5} />
          </View>
          <AppText style={[styles.lockedTitle, { color: theme.text }]}>
            Precios reales es Premium
          </AppText>
          <AppText style={[styles.lockedDesc, { color: theme.textMuted }]}>
            Chef Luna aprende lo que pagas en tus compras y ajusta el costo de tus
            recetas, tu menú semanal y tu negocio.
          </AppText>
          <TouchableOpacity
            style={[styles.ctaBtn, { backgroundColor: theme.accent }]}
            onPress={() => router.push('/premium')}
            activeOpacity={0.86}
          >
            <AppText style={[styles.ctaBtnText, { color: theme.primaryText }]}>
                        Ver Premium · {PREMIUM_COPY.mensualCorto}
            </AppText>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }

  return (
    <Screen style={styles.container}>
      <Header theme={theme} />

      {/* EXPLICACIÓN CORTA */}
      <View
        style={[
          styles.infoCard,
          { backgroundColor: theme.iconBg, borderColor: theme.accent },
        ]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Info size={18} color={theme.accent} strokeWidth={2.5} />
          <AppText style={[styles.infoTitle, { color: theme.text }]}>
            Escribe lo que pagaste
          </AppText>
        </View>
        <AppText style={[styles.infoText, { color: theme.textMuted }]}>
          Busca cualquier ingrediente del catálogo, escribe su precio y listo. Se
          guarda solo y tus recetas empiezan a usar tu costo real.
        </AppText>
      </View>

      {/* ACCIONES RÁPIDAS */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: theme.accent }]}
          onPress={() => router.push('/sesion-compra')}
          activeOpacity={0.86}
        >
          <Receipt size={18} color={theme.primaryText} strokeWidth={2.5} />
          <AppText style={[styles.actionBtnText, { color: theme.primaryText }]}>
            Registrar compra
          </AppText>
        </TouchableOpacity>

        {preciosList.length > 0 && (
          <TouchableOpacity
            style={[
              styles.actionBtnOutline,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}
            onPress={() =>
              Alert.alert(
                'Borrar precios',
                '¿Borrar todos los precios reales y volver a los estimados?',
                [
                  { text: 'Cancelar', style: 'cancel' },
                  { text: 'Borrar todo', style: 'destructive', onPress: limpiarTodo },
                ],
              )
            }
            activeOpacity={0.86}
          >
            <Trash2 size={16} color={theme.textMuted} strokeWidth={2.5} />
            <AppText style={[styles.actionBtnOutlineText, { color: theme.textMuted }]}>
              Limpiar
            </AppText>
          </TouchableOpacity>
        )}
      </View>

      {/* RESUMEN COMPACTO */}
      {preciosList.length > 0 && (
        <View style={styles.kpiRow}>
          <View
            style={[
              styles.kpiBox,
              { backgroundColor: theme.card, borderColor: theme.accent },
            ]}
          >
            <AppText style={{ color: theme.text, fontSize: 18, fontWeight: '900' }}>
              {preciosList.length}
            </AppText>
            <AppText style={{ color: theme.textMuted, fontSize: 10, fontWeight: '700' }}>
              precios reales
            </AppText>
          </View>
          <View
            style={[
              styles.kpiBox,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}
          >
            <AppText style={{ color: theme.text, fontSize: 18, fontWeight: '900' }}>
              {confianzaPromedio}%
            </AppText>
            <AppText style={{ color: theme.textMuted, fontSize: 10, fontWeight: '700' }}>
              precisión
            </AppText>
          </View>
          <View
            style={[
              styles.kpiBox,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
            ]}
          >
            <AppText style={{ color: theme.text, fontSize: 18, fontWeight: '900' }}>
              {compras.length}
            </AppText>
            <AppText style={{ color: theme.textMuted, fontSize: 10, fontWeight: '700' }}>
              compras
            </AppText>
          </View>
        </View>
      )}

      {/* BUSCADOR */}
      <View
        style={[
          styles.searchBox,
          { backgroundColor: theme.inputBg, borderColor: theme.cardBorder },
        ]}
      >
        <Search size={18} color={theme.textMuted} strokeWidth={2.5} />
        <TextInput
          placeholder="Buscar entre todos los ingredientes..."
          placeholderTextColor={theme.textMuted}
          value={busqueda}
          onChangeText={setBusqueda}
          style={[styles.searchInput, { color: theme.text }]}
          autoCorrect={false}
        />
        {busqueda.length > 0 && (
          <TouchableOpacity
            onPress={() => setBusqueda('')}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <X size={18} color={theme.textMuted} strokeWidth={2.5} />
          </TouchableOpacity>
        )}
      </View>

      {/* TOGGLE CATÁLOGO / DESPENSA */}
      <View style={styles.scopeRow}>
        <TouchableOpacity
          style={[
            styles.scopePill,
            {
              backgroundColor: !soloDespensa ? theme.accent : theme.card,
              borderColor: !soloDespensa ? theme.accent : theme.cardBorder,
            },
          ]}
          onPress={() => setSoloDespensa(false)}
          activeOpacity={0.8}
        >
          <AppText
            style={{
              color: !soloDespensa ? theme.primaryText : theme.textMuted,
              fontSize: 11,
              fontWeight: '900',
            }}
          >
            Todo el catálogo
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.scopePill,
            {
              backgroundColor: soloDespensa ? theme.accent : theme.card,
              borderColor: soloDespensa ? theme.accent : theme.cardBorder,
            },
          ]}
          onPress={() => setSoloDespensa(true)}
          activeOpacity={0.8}
        >
          <AppText
            style={{
              color: soloDespensa ? theme.primaryText : theme.textMuted,
              fontSize: 11,
              fontWeight: '900',
            }}
          >
            Mi despensa ({idsDespensa.length})
          </AppText>
        </TouchableOpacity>
      </View>

      {/* FILTROS DE CATEGORÍA */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catRow}
      >
        {FILTROS.map((f) => {
          const activo = catFiltro === f.key;
          return (
            <TouchableOpacity
              key={f.key}
              style={[
                styles.catPill,
                {
                  backgroundColor: activo ? theme.iconBg : theme.card,
                  borderColor: activo ? theme.accent : theme.cardBorder,
                },
              ]}
              onPress={() => setCatFiltro(f.key)}
              activeOpacity={0.8}
            >
              <AppText style={{ fontSize: 13 }}>{f.emoji}</AppText>
              <AppText
                style={{
                  color: activo ? theme.accent : theme.textMuted,
                  fontSize: 11,
                  fontWeight: '900',
                }}
              >
                {f.label}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* LISTA DE INGREDIENTES (TODOS) */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <View style={styles.cardHeader}>
          <AppText style={[styles.cardTitle, { color: theme.text }]}>
            {busqueda.trim()
              ? 'Resultados'
              : soloDespensa
              ? 'Ingredientes de tu despensa'
              : 'Todos los ingredientes'}
          </AppText>
          <AppText style={[styles.cardSub, { color: theme.textMuted }]}>
            {totalMostrados}
          </AppText>
        </View>

        {totalMostrados === 0 ? (
          <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
            No se encontraron ingredientes con esos filtros.
          </AppText>
        ) : (
          grupos.map((grupo) => (
            <View key={grupo.key} style={{ marginTop: 6 }}>
              <View style={styles.grupoHeader}>
                <AppText style={{ fontSize: 16 }}>{grupo.emoji}</AppText>
                <AppText style={[styles.grupoLabel, { color: theme.accent }]}>
                  {grupo.label}
                </AppText>
                <AppText style={{ color: theme.textMuted, fontSize: 10, fontWeight: '800' }}>
                  {grupo.items.length}
                </AppText>
              </View>

              {grupo.items.map((info, idx) => (
                <IngredientePrecioRow
                  key={info.id}
                  info={info}
                  aprendido={precios[info.id]}
                  esDeDespensa={setDespensa.has(info.id)}
                  theme={theme}
                  styles={styles}
                  first={idx === 0}
                  onSave={(precio) => {
                    aprenderPrecio({
                      ingredienteId: info.id,
                      precioPorUnidad: precio,
                      unidad: info.unidad,
                      fuente: 'manual',
                    });
                  }}
                  onForget={() => olvidarPrecio(info.id)}
                />
              ))}
            </View>
          ))
        )}
      </View>

      {/* DÓNDE SE TE VA EL DINERO */}
      {top.length > 0 && (
        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <View style={styles.cardHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <TrendingUp size={18} color={theme.accent} strokeWidth={2.5} />
              <AppText style={[styles.cardTitle, { color: theme.text }]}>
                Dónde se te va el dinero
              </AppText>
            </View>
          </View>
          {top.map((t, i) => {
            const info = obtenerIngrediente(t.ingredienteId);
            const pct =
              stats.gastoTotal > 0
                ? Math.round((t.gastoTotal / stats.gastoTotal) * 100)
                : 0;
            return (
              <View
                key={t.ingredienteId}
                style={[
                  styles.topRow,
                  i > 0 && { borderTopWidth: 1, borderTopColor: theme.divider },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <AppText style={[styles.rowNombre, { color: theme.text }]}>
                    {info?.nombre ?? t.ingredienteId}
                  </AppText>
                  <View style={[styles.barTrack, { backgroundColor: theme.divider }]}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          width: `${Math.max(6, pct)}%`,
                          backgroundColor: theme.accent,
                        },
                      ]}
                    />
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end', marginLeft: 12 }}>
                  <AppText style={[styles.rowValor, { color: theme.text }]}>
                    {formatearPrecio(t.gastoTotal)}
                  </AppText>
                  <AppText style={[styles.rowUnidad, { color: theme.textMuted }]}>
                    {pct}% del gasto
                  </AppText>
                </View>
              </View>
            );
          })}
        </View>
      )}

      {/* COMPRAS RECIENTES */}
      {compras.length > 0 && (
        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <View style={styles.cardHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <ShoppingBasket size={18} color={theme.accent} strokeWidth={2.5} />
              <AppText style={[styles.cardTitle, { color: theme.text }]}>
                Últimas compras
              </AppText>
            </View>
          </View>
          {compras.slice(0, 5).map((c, i) => (
            <View
              key={c.id}
              style={[
                styles.topRow,
                i > 0 && { borderTopWidth: 1, borderTopColor: theme.divider },
              ]}
            >
              <View style={{ flex: 1 }}>
                <AppText style={[styles.rowNombre, { color: theme.text }]}>
                  {c.ingredientes.length}{' '}
                  {c.ingredientes.length === 1 ? 'ingrediente' : 'ingredientes'}
                </AppText>
                <AppText style={[styles.rowUnidad, { color: theme.textMuted }]}>
                  {new Date(c.fecha).toLocaleDateString('es-MX')}
                </AppText>
              </View>
              <AppText style={[styles.rowValor, { color: theme.text }]}>
                {formatearPrecio(c.total)}
              </AppText>
            </View>
          ))}
        </View>
      )}

      <View style={{ height: 40 }} />
    </Screen>
  );
}

// ======================================================
// FILA CON INPUT INLINE
// ======================================================

const IngredientePrecioRow = React.memo(function IngredientePrecioRow({
  info,
  aprendido,
  esDeDespensa,
  theme,
  styles,
  first,
  onSave,
  onForget,
}: {
  info: IngredienteCatalogo;
  aprendido?: PrecioAprendido;
  esDeDespensa: boolean;
  theme: ThemeColors;
  styles: ReturnType<typeof createStyles>;
  first: boolean;
  onSave: (precio: number) => void;
  onForget: () => void;
}) {
  const [texto, setTexto] = useState(
    aprendido ? String(aprendido.precioPorUnidad) : '',
  );
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) {
      setTexto(aprendido ? String(aprendido.precioPorUnidad) : '');
    }
  }, [aprendido?.precioPorUnidad, focused]);

  const guardar = () => {
    const trimmed = texto.trim();
    if (!trimmed) {
      setTexto(aprendido ? String(aprendido.precioPorUnidad) : '');
      return;
    }
    const num = parseFloat(trimmed.replace(',', '.'));
    if (Number.isFinite(num) && num > 0) {
      if (!aprendido || aprendido.precioPorUnidad !== num) {
        onSave(num);
      } else {
        setTexto(String(num));
      }
    } else {
      setTexto(aprendido ? String(aprendido.precioPorUnidad) : '');
    }
  };

  const unidad = unidadCorta(info.unidad);
  const estimado = Number(info.precioUnitario) || 0;

  return (
    <View
      style={[
        styles.precioRow,
        {
          borderTopWidth: first ? 0 : 1,
          borderTopColor: theme.divider,
        },
      ]}
    >
      <View style={{ flex: 1, paddingRight: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          <AppText
            style={[styles.rowNombre, { color: theme.text }]}
            numberOfLines={1}
          >
            {info.nombre}
          </AppText>
          {esDeDespensa && (
            <View
              style={[
                styles.pantryDot,
                { backgroundColor: theme.accent },
              ]}
            />
          )}
        </View>

        {aprendido ? (
          <View
            style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}
          >
            <Check size={12} color={theme.success} strokeWidth={3} />
            <AppText style={{ color: theme.success, fontSize: 10, fontWeight: '800' }}>
              Real · {etiquetaConfianza(aprendido.confianza).label}
            </AppText>
          </View>
        ) : (
          <AppText style={[styles.rowUnidad, { color: theme.textMuted }]}>
            {estimado > 0
              ? `Estimado: ${formatearPrecio(estimado)} / ${unidad}`
              : `Sin estimado · ${unidad}`}
          </AppText>
        )}
      </View>

      {/* Input de precio */}
      <View
        style={[
          styles.priceField,
          {
            backgroundColor: theme.inputBg,
            borderColor: focused
              ? theme.accent
              : aprendido
              ? theme.success
              : theme.cardBorder,
          },
        ]}
      >
        <AppText style={{ color: theme.textMuted, fontWeight: '900', fontSize: 13 }}>
          $
        </AppText>
        <TextInput
          value={texto}
          onChangeText={setTexto}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            guardar();
          }}
          onSubmitEditing={guardar}
          keyboardType="decimal-pad"
          placeholder={estimado > 0 ? String(Math.round(estimado)) : '0'}
          placeholderTextColor={theme.textMuted}
          style={[styles.priceInput, { color: theme.text }]}
          returnKeyType="done"
          selectTextOnFocus
        />
        <AppText style={{ color: theme.textMuted, fontWeight: '800', fontSize: 11 }}>
          /{unidad}
        </AppText>
      </View>

      {aprendido && (
        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              'Quitar precio real',
              `¿Quitar el precio de ${info.nombre}? Volverá a usar el estimado.`,
              [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Quitar', style: 'destructive', onPress: onForget },
              ],
            )
          }
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{ paddingLeft: 6 }}
        >
          <Trash2 size={15} color={theme.textMuted} strokeWidth={2.5} />
        </TouchableOpacity>
      )}
    </View>
  );
});

// ======================================================
// HEADER
// ======================================================

function Header({ theme }: { theme: ThemeColors }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
      <TouchableOpacity
        onPress={() => router.back()}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        style={{ padding: 8, marginLeft: -8 }}
      >
        <ArrowLeft size={24} color={theme.text} strokeWidth={2.5} />
      </TouchableOpacity>
      <View style={{ flex: 1 }}>
        <AppText
          style={{
            color: theme.accent,
            fontSize: 10,
            fontWeight: '900',
            letterSpacing: 1.8,
          }}
        >
          TU DESPENSA
        </AppText>
        <AppText style={{ color: theme.text, fontSize: 26, fontWeight: '900' }}>
          Precios reales
        </AppText>
      </View>
    </View>
  );
}

// ======================================================
// ESTILOS
// ======================================================

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: Spacing.xl,
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
      paddingBottom: 100,
    },
    infoCard: {
      padding: 12,
      borderRadius: 14,
      borderWidth: 1,
      marginBottom: 12,
      gap: 5,
    },
    infoTitle: { fontSize: 13, fontWeight: '900' },
    infoText: { fontSize: 11, fontWeight: '700', lineHeight: 16 },
    actionsRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
    actionBtn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 46,
      borderRadius: 14,
    },
    actionBtnText: { fontSize: 13, fontWeight: '900' },
    actionBtnOutline: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      minHeight: 46,
      paddingHorizontal: 14,
      borderRadius: 14,
      borderWidth: 1,
    },
    actionBtnOutlineText: { fontSize: 12, fontWeight: '900' },
    kpiRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
    kpiBox: {
      flex: 1,
      padding: 10,
      borderRadius: 12,
      borderWidth: 1,
      alignItems: 'center',
    },
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      borderWidth: 1,
      borderRadius: 14,
      paddingHorizontal: 12,
      marginBottom: 10,
    },
    searchInput: {
      flex: 1,
      paddingVertical: 11,
      fontSize: 14,
      fontWeight: '700',
    },
    scopeRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 10,
    },
    scopePill: {
      flex: 1,
      paddingVertical: 8,
      borderRadius: 999,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    catRow: {
      gap: 8,
      paddingBottom: 12,
      paddingRight: 8,
    },
    catPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 11,
      paddingVertical: 7,
      borderRadius: 999,
      borderWidth: 1,
    },
    card: { padding: 14, borderRadius: 18, borderWidth: 1, marginBottom: 14 },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 6,
    },
    cardTitle: { fontSize: 14, fontWeight: '900' },
    cardSub: { fontSize: 12, fontWeight: '800' },
    grupoHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 10,
      marginBottom: 4,
      paddingBottom: 4,
      borderBottomWidth: 1,
      borderBottomColor: theme.divider,
    },
    grupoLabel: {
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 0.8,
      textTransform: 'uppercase',
      flex: 1,
    },
    emptyText: {
      fontSize: 12,
      fontWeight: '700',
      textAlign: 'center',
      paddingVertical: 20,
    },
    precioRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 9,
      gap: 6,
    },
    rowNombre: { fontSize: 13, fontWeight: '800', flexShrink: 1 },
    rowUnidad: { fontSize: 10, fontWeight: '700', marginTop: 2 },
    rowValor: { fontSize: 14, fontWeight: '900' },
    pantryDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
    },
    priceField: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.5,
      borderRadius: 10,
      paddingHorizontal: 6,
      minWidth: 96,
      maxWidth: 122,
    },
    priceInput: {
      flex: 1,
      paddingVertical: 6,
      paddingHorizontal: 4,
      fontSize: 14,
      fontWeight: '900',
      textAlign: 'right',
    },
    topRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
    barTrack: {
      height: 6,
      borderRadius: 999,
      overflow: 'hidden',
      marginTop: 6,
      width: '100%',
    },
    barFill: { height: '100%', borderRadius: 999 },
    lockedBox: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 24,
      gap: 14,
    },
    lockedIcon: {
      width: 100,
      height: 100,
      borderRadius: 50,
      borderWidth: 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    lockedTitle: { fontSize: 22, fontWeight: '900', textAlign: 'center' },
    lockedDesc: {
      fontSize: 13,
      fontWeight: '700',
      textAlign: 'center',
      lineHeight: 19,
    },
    ctaBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      minHeight: 54,
      borderRadius: 18,
      marginTop: 6,
      paddingHorizontal: 24,
    },
    ctaBtnText: { fontSize: 15, fontWeight: '900' },
  });