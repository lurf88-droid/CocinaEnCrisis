import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { 
  Package, Drumstick, Beef, Milk, Carrot, Apple, FlaskConical, 
  BottleWine, Flame, Croissant, CakeSlice, GlassWater, Refrigerator, 
  Popcorn, Sprout, CookingPot, Soup, Search, X, Plus, Check, 
  Database, Lightbulb, ShoppingBasket
} from 'lucide-react-native';

import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { AppText } from '@/components/ui/AppText';
import { IngredientIcon } from '@/components/ingredients/IngredientIcon';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

import { agruparDespensa } from '@/utils/agruparDespensa';
import { CATALOGO_INGREDIENTES, obtenerIngrediente, type IngredienteCatalogo } from '@/data/catalogo-ingredientes';

type Props = {
  ingredientesRapidos: string[];
  ingredientes: string[];
  ingrediente: string;
  setIngrediente: (valor: string) => void;
  agregarIngrediente: (valorRaw?: string) => void;
  eliminarIngrediente: (ingrediente: string) => void;
};

type CategoriaConfig = {
  key: string;
  titulo: string;
  descripcion: string;
  icon: React.ElementType;
};

const CATEGORIAS: CategoriaConfig[] = [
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

function normalizarBusqueda(texto: string): string {
  return texto.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[_-]+/g, ' ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function calcularScoreBusqueda(item: IngredienteCatalogo, consulta: string): number {
  const query = normalizarBusqueda(consulta);
  if (!query) return -1;

  const id = normalizarBusqueda(item.id);
  const nombre = normalizarBusqueda(item.nombre);
  const aliases = item.aliases.map(alias => normalizarBusqueda(alias));

  if (id === query) return 1000;
  if (nombre === query) return 980;
  if (aliases.some(alias => alias === query)) return 960;
  if (nombre.startsWith(query)) return 850;
  if (id.startsWith(query)) return 820;
  if (aliases.some(alias => alias.startsWith(query))) return 800;
  if (nombre.includes(query)) return 700;
  if (id.includes(query)) return 680;
  if (aliases.some(alias => alias.includes(query))) return 660;

  const palabras = query.split(' ').filter(Boolean);
  const universoTexto = [id, nombre, ...aliases].join(' ');
  if (palabras.every(palabra => universoTexto.includes(palabra))) {
    return 500 + palabras.length;
  }
  return -1;
}

function buscarIngredientesCatalogo(consulta: string): IngredienteCatalogo[] {
  const query = normalizarBusqueda(consulta);
  if (!query) return [];

  return CATALOGO_INGREDIENTES
    .map(item => ({ item, score: calcularScoreBusqueda(item, query) }))
    .filter(res => res.score >= 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (a.item.nombre.length !== b.item.nombre.length) return a.item.nombre.length - b.item.nombre.length;
      return a.item.nombre.localeCompare(b.item.nombre, 'es');
    })
    .map(res => res.item);
}

export function PantrySection({
  ingredientesRapidos,
  ingredientes,
  ingrediente,
  setIngrediente,
  agregarIngrediente,
  eliminarIngrediente,
}: Props) {
  const { colors: theme } = useTheme();
  const [categoriaActiva, setCategoriaActiva] = useState<string | null>(null);

  const despensaAgrupada = agruparDespensa(ingredientes);

  const catalogoAgrupado = useMemo(() => {
    const grupos: Record<string, IngredienteCatalogo[]> = {};
    CATALOGO_INGREDIENTES.forEach(item => {
      const cat = item.categoria || 'otros';
      if (!grupos[cat]) grupos[cat] = [];
      grupos[cat].push(item);
    });
    Object.keys(grupos).forEach(key => {
      grupos[key].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    });
    return grupos;
  }, []);

  const resultadosBusqueda = useMemo(() => buscarIngredientesCatalogo(ingrediente), [ingrediente]);

  const agregarDesdeResultado = (item: IngredienteCatalogo) => {
    agregarIngrediente(item.id);
    setIngrediente('');
  };

  const handleAgregar = () => {
    const valor = ingrediente.trim();
    if (!valor) return;

    const normalizado = normalizarBusqueda(valor);
    const coincidenciaExacta = CATALOGO_INGREDIENTES.find(item => {
      if (normalizarBusqueda(item.id) === normalizado) return true;
      if (normalizarBusqueda(item.nombre) === normalizado) return true;
      return item.aliases.some(alias => normalizarBusqueda(alias) === normalizado);
    });

    if (coincidenciaExacta) {
      agregarDesdeResultado(coincidenciaExacta);
      return;
    }

    if (resultadosBusqueda.length === 1) {
      agregarDesdeResultado(resultadosBusqueda[0]);
    }
  };

  const rapidosDisponibles = ingredientesRapidos.filter(entrada => {
    const normalizado = normalizarBusqueda(entrada);
    const candidato = CATALOGO_INGREDIENTES.find(item => {
      if (normalizarBusqueda(item.id) === normalizado) return true;
      if (normalizarBusqueda(item.nombre) === normalizado) return true;
      return item.aliases.some(alias => normalizarBusqueda(alias) === normalizado);
    });
    if (candidato) return !ingredientes.includes(candidato.id);
    return !ingredientes.includes(entrada);
  });

  const agregarRapido = (entrada: string) => {
    const normalizado = normalizarBusqueda(entrada);
    const candidato = CATALOGO_INGREDIENTES.find(item => {
      if (normalizarBusqueda(item.id) === normalizado) return true;
      if (normalizarBusqueda(item.nombre) === normalizado) return true;
      return item.aliases.some(alias => normalizarBusqueda(alias) === normalizado);
    });
    agregarIngrediente(candidato?.id ?? entrada);
  };

  const renderCategoria = (categoria: CategoriaConfig, lista: string[] = []) => {
    if (lista.length === 0) return null;
    const Icon = categoria.icon;

    return (
      <View style={styles.categoryBlock}>
        <View style={styles.categoryHeader}>
          <View style={[styles.categoryIcon, { backgroundColor: theme.iconBg, borderColor: theme.cardBorder }]}>
            <Icon size={18} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.categoryHeaderText}>
            <AppText style={[styles.categoryTitle, { color: theme.text }]}>{categoria.titulo}</AppText>
            <AppText style={[styles.categoryDescription, { color: theme.textMuted }]}>{categoria.descripcion}</AppText>
          </View>
          <View style={[styles.categoryCount, { backgroundColor: theme.iconBg }]}>
            <AppText style={[styles.categoryCountText, { color: theme.accent }]}>{lista.length}</AppText>
          </View>
        </View>

        {/* 👇 AHORA ES UNA LISTA VERTICAL (1 COLUMNA) PARA QUE NO SE CORTE EL TEXTO */}
        <View style={styles.ingredientsList}>
          {lista.map(id => {
            const datos = obtenerIngrediente(id);
            return (
              <Pressable
                key={id}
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
          })}
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: 'transparent' }]}>
      
      <View style={[styles.header, { borderBottomColor: theme.divider }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.headerIcon, { backgroundColor: theme.iconBg, borderColor: theme.cardBorder }]}>
            <ShoppingBasket size={24} color={theme.accent} strokeWidth={2} />
          </View>
          <View>
            <AppText style={[styles.kicker, { color: theme.accent }]}>INVENTARIO ACTUAL</AppText>
            <AppText style={[styles.title, { color: theme.text }]}>Lo que tienes hoy</AppText>
          </View>
        </View>
        <View style={[styles.counter, { backgroundColor: theme.iconBg, borderColor: theme.cardBorder }]}>
          <AppText style={[styles.counterValue, { color: theme.accent }]}>{ingredientes.length}</AppText>
          <AppText style={[styles.counterLabel, { color: theme.textMuted }]}>TOTAL</AppText>
        </View>
      </View>

      <View style={[styles.addCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        <View style={styles.addCardHeader}>
          <View style={[styles.addIconBox, { backgroundColor: theme.iconBg }]}>
            <Search size={20} color={theme.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.addHeaderContent}>
            <AppText style={[styles.addTitle, { color: theme.text }]}>Buscar ingrediente</AppText>
            <AppText style={[styles.addSubtitle, { color: theme.textMuted }]}>Busca en todo el catálogo.</AppText>
          </View>
        </View>

        <View style={styles.inputBlock}>
          <AppInput
            value={ingrediente}
            onChangeText={setIngrediente}
            placeholder="Ej. queso, chile, pollo..."
            onSubmitEditing={handleAgregar}
          />

          {ingrediente.trim().length > 0 && (
            <View style={[styles.searchResults, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
              <View style={[styles.searchResultsHeader, { borderBottomColor: theme.divider }]}>
                <AppText style={[styles.searchResultsKicker, { color: theme.accent }]}>RESULTADOS</AppText>
              </View>
              {resultadosBusqueda.length === 0 ? (
                <View style={styles.noResults}>
                  <X size={24} color={theme.textMuted} strokeWidth={2} />
                  <AppText style={[styles.noResultsTitle, { color: theme.text }]}>No encontré ese ingrediente</AppText>
                </View>
              ) : (
                resultadosBusqueda.map(item => {
                  const yaAgregado = ingredientes.includes(item.id);
                  return (
                    <Pressable
                      key={item.id}
                      disabled={yaAgregado}
                      onPress={() => agregarDesdeResultado(item)}
                      style={[styles.searchResultItem, { borderBottomColor: theme.divider }, yaAgregado && { opacity: 0.5 }]}
                    >
                      <IngredientIcon id={item.id} size={32} />
                      <AppText style={[styles.searchResultName, { color: theme.text }]} numberOfLines={1}>{item.nombre}</AppText>
                      <View style={[styles.searchResultAction, { backgroundColor: yaAgregado ? theme.iconBg : theme.accent }]}>
                        {yaAgregado ? <Check size={14} color="#8FB276" /> : <Plus size={14} color={theme.primaryText} />}
                      </View>
                    </Pressable>
                  );
                })
              )}
            </View>
          )}

          <AppButton variant="rustic" onPress={handleAgregar} style={{ height: 44, marginTop: 10 }}>
            Agregar coincidencia
          </AppButton>
        </View>
      </View>

      {rapidosDisponibles.length > 0 && (
        <View style={styles.quickSection}>
          <View style={styles.quickHeader}>
            <AppText style={[styles.quickKicker, { color: theme.accent }]}>ACCESO RÁPIDO</AppText>
            <Plus size={20} color={theme.textMuted} strokeWidth={2.5} />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickRow}>
            {rapidosDisponibles.map(item => {
              const encontrado = buscarIngredientesCatalogo(item)[0];
              const id = encontrado?.id ?? item;
              const nombre = encontrado?.nombre ?? item;
              return (
                <Pressable key={item} onPress={() => agregarRapido(item)} style={[styles.quickChip, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                  <IngredientIcon id={id} size={30} />
                  <AppText numberOfLines={1} style={[styles.quickItem, { color: theme.text }]}>{nombre}</AppText>
                  <Plus size={13} color={theme.accent} strokeWidth={3} />
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}

      {ingredientes.length > 0 && (
        <View style={styles.inventoryDivider}>
          <View style={[styles.inventoryDividerLine, { backgroundColor: theme.divider }]} />
          <AppText style={[styles.inventoryDividerText, { color: theme.textMuted }]}>TU INVENTARIO</AppText>
          <View style={[styles.inventoryDividerLine, { backgroundColor: theme.divider }]} />
        </View>
      )}

      {CATEGORIAS.map(categoria => {
        const lista = despensaAgrupada[categoria.key as keyof typeof despensaAgrupada] ?? [];
        return <View key={categoria.key}>{renderCategoria(categoria, lista)}</View>;
      })}

      {ingredientes.length === 0 && (
        <View style={[styles.emptyInventory, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Refrigerator size={32} color={theme.accent} strokeWidth={2} />
          <AppText style={[styles.emptyInventoryTitle, { color: theme.text }]}>Despensa vacía</AppText>
          <AppText style={[styles.emptyInventoryText, { color: theme.textMuted }]}>Busca ingredientes arriba para empezar.</AppText>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: 24 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 18, borderBottomWidth: 1 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  headerIcon: { width: 45, height: 45, borderRadius: 15, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  kicker: { fontSize: 9, fontWeight: '900', letterSpacing: 1.6 },
  title: { fontSize: 21, fontWeight: '900', marginTop: 3 },
  counter: { minWidth: 54, height: 54, borderRadius: 17, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  counterValue: { fontSize: 20, fontWeight: '900' },
  counterLabel: { fontSize: 7, fontWeight: '900', letterSpacing: 1, marginTop: 1 },
  addCard: { marginTop: 18, padding: 16, borderRadius: 24, borderWidth: 1 },
  addCardHeader: { flexDirection: 'row', alignItems: 'center' },
  addIconBox: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  addHeaderContent: { flex: 1 },
  addTitle: { fontSize: 15, fontWeight: '900' },
  addSubtitle: { fontSize: 11, marginTop: 2 },
  inputBlock: { marginTop: 15, gap: 10 },
  searchResults: { borderRadius: 18, borderWidth: 1, overflow: 'hidden' },
  searchResultsHeader: { paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  searchResultsKicker: { fontSize: 8, fontWeight: '900', letterSpacing: 1.4 },
  searchResultItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: 1, gap: 10 },
  searchResultName: { flex: 1, fontSize: 13, fontWeight: '900' },
  searchResultAction: { width: 26, height: 26, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
  noResults: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 11 },
  noResultsTitle: { fontSize: 12, fontWeight: '900' },
  quickSection: { marginTop: 22 },
  quickHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  quickKicker: { fontSize: 8, fontWeight: '900', letterSpacing: 1.5 },
  quickRow: { paddingTop: 13, paddingRight: 20, gap: 9 },
  quickChip: { minWidth: 130, height: 50, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 16, paddingHorizontal: 10, gap: 8 },
  quickItem: { flex: 1, fontSize: 11, fontWeight: '800' },
  inventoryDivider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 26, marginBottom: 22 },
  inventoryDividerLine: { flex: 1, height: 1 },
  inventoryDividerText: { fontSize: 8, fontWeight: '900', letterSpacing: 1.6 },
  categoryBlock: { marginBottom: 25 },
  categoryHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 11 },
  categoryIcon: { width: 34, height: 34, borderRadius: 11, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  categoryHeaderText: { flex: 1 },
  categoryTitle: { fontSize: 14, fontWeight: '900' },
  categoryDescription: { fontSize: 9, marginTop: 1 },
  categoryCount: { minWidth: 28, height: 28, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
  categoryCountText: { fontSize: 10, fontWeight: '900' },
  

  ingredientsList: {
    gap: 8,
  },
  ingredientCard: {
    width: '100%',
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    padding: 10,
  },
   ingredientCardPressed: {
    opacity: 0.72,
    transform: [{ scale: 0.98 }],
  },
  ingredientIconWrap: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    borderWidth: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginRight: 12 
  },

  ingredientInfo: { flex: 1 },
  ingredientName: { fontSize: 14, fontWeight: '900' },
  ingredientStatusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  availableDot: { width: 6, height: 6, borderRadius: 99, backgroundColor: '#8FB276', marginRight: 5 },
  availableText: { color: '#8FB276', fontSize: 9, fontWeight: '800' },
  removeButton: { width: 28, height: 28, borderRadius: 99, alignItems: 'center', justifyContent: 'center' },
  
  emptyInventory: { marginTop: 25, borderRadius: 20, borderWidth: 1, padding: 24, alignItems: 'center' },
  emptyInventoryTitle: { fontSize: 18, fontWeight: '900', textAlign: 'center', marginTop: 15 },
  emptyInventoryText: { fontSize: 12, lineHeight: 19, textAlign: 'center', marginTop: 7 },
});