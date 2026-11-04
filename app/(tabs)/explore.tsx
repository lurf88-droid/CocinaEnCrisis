import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput,
  Image,
  ScrollView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useCiudad } from '@/hooks/use-ciudad';
import { formatearPrecio } from '@/data/recetas';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

// 1. Mapa de categorías
const CATEGORIAS_MAP: Record<string, string[]> = {
  'Todas': [],
  'Desayunos': ['huevo', 'chilaquil', 'mollete', 'tamal', 'ranchero', 'enfrijolada', 'motuleno', 'tlayoyo', 'memela', 'gordita', 'chalupa', 'molote', 'pan', 'picada', 'bocol', 'picte', 'arroz', 'papa', 'sincronizada', 'guajolota', 'tlacoyo'],
  'Comidas': ['tinga', 'chile', 'birria', 'aguachile', 'taco', 'caldo', 'pozole', 'sopa', 'quesadilla', 'mole', 'cochinita', 'carnita', 'barbacoa', 'burrito', 'tostada', 'pasta', 'lasagna', 'crema', 'quiche', 'huitlacoche'],
  'Bebidas': ['agua', 'licuado', 'cafe', 'horchata', 'limonada', 'jugo', 'te-helado', 'smoothie', 'bebida'],
  'Ensaladas': ['ensalada', 'aguacate-relleno'],
  'Postres': ['postre', 'platano', 'flan', 'pastel'], // Solo cosas dulces de verdad
  'Snacks': ['snack', 'botana', 'guacamole'],
  'Vegetarianos': ['vegetariano', 'vegano', 'nopal', 'lenteja', 'brocoli', 'champinon', 'calabacita', 'espinaca']
};

const CATEGORIAS_KEYS = Object.keys(CATEGORIAS_MAP);

export default function RecetasScreen() {
  const { recetasConCosto } = useCiudad();
  const { colors: theme } = useTheme();
  
  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');

  // Lógica de filtrado (Búsqueda + Categoría estricta)
  const recetasFiltradas = useMemo(() => {
    let resultado = recetasConCosto;

    // 1. Filtrar por búsqueda de texto
    if (busqueda.trim() !== '') {
      const q = busqueda.toLowerCase();
      resultado = resultado.filter(r => r.titulo.toLowerCase().includes(q));
    }

    // 2. Filtrar por categoría
    if (categoriaActiva !== 'Todas') {
      const palabrasClave = CATEGORIAS_MAP[categoriaActiva] || [];
      
      resultado = resultado.filter(r => {
        // 👇 LA MAGIA ESTÁ AQUÍ: 
        // Para Vegetarianos SÍ leemos las etiquetas (tags).
        // Para las demás categorías, IGNORAMOS los tags para evitar que el Tamal salga en Postres.
        const esCategoriaDietetica = categoriaActiva === 'Vegetarianos';
        const textoBusqueda = esCategoriaDietetica
          ? `${r.id} ${r.titulo} ${(r.tags || []).join(' ')}`.toLowerCase()
          : `${r.id} ${r.titulo}`.toLowerCase();
        
        return palabrasClave.some(palabra => {
          const regex = new RegExp(`(^|[\\s-])${palabra}($|[\\s-])`, 'i');
          return regex.test(textoBusqueda);
        });
      });
    }

    return resultado;
  }, [recetasConCosto, busqueda, categoriaActiva]);

  // Estadísticas (Mas barata, promedio, rápida)
  const { masBarata, promedio, masRapida } = useMemo(() => {
    if (recetasConCosto.length === 0) return { masBarata: null, promedio: 0, masRapida: null };
    
    let barata = recetasConCosto[0];
    let rapida = recetasConCosto[0];
    let total = 0;

    recetasConCosto.forEach(r => {
      total += r.costoTotal;
      if (r.costoTotal < barata.costoTotal) barata = r;
      if (r.tiempoMinutos < rapida.tiempoMinutos) rapida = r;
    });

    return { masBarata: barata, promedio: total / recetasConCosto.length, masRapida: rapida };
  }, [recetasConCosto]);

  return (
    <Screen style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <AppText style={[styles.eyebrow, { color: theme.accent }]}>CATÁLOGO</AppText>
        <AppText style={[styles.title, { color: theme.text }]}>Recetas</AppText>
        <AppText style={[styles.subtitle, { color: theme.textMuted }]}>
          Encuentra la receta perfecta para hoy
        </AppText>
      </View>

      {/* STATS */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <MaterialCommunityIcons name="cash" size={20} color="#8FB276" />
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>MÁS BARATA</AppText>
          <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
            {masBarata ? formatearPrecio(masBarata.costoTotal) : '—'}
          </AppText>
        </View>

        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <MaterialCommunityIcons name="chart-line" size={20} color={theme.accent} />
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>PROMEDIO</AppText>
          <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
            {formatearPrecio(promedio)}
          </AppText>
        </View>

        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <MaterialCommunityIcons name="clock-fast" size={20} color="#D7A86E" />
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>MÁS RÁPIDA</AppText>
          <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
            {masRapida ? `${masRapida.tiempoMinutos} min` : '—'}
          </AppText>
        </View>
      </View>

      {/* BUSCADOR */}
      <View style={[styles.searchContainer, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
        <MaterialCommunityIcons name="magnify" size={20} color={theme.textMuted} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Buscar receta..."
          placeholderTextColor={theme.textMuted}
          value={busqueda}
          onChangeText={setBusqueda}
        />
        {busqueda.length > 0 && (
          <TouchableOpacity onPress={() => setBusqueda('')}>
            <MaterialCommunityIcons name="close-circle" size={18} color={theme.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* CATEGORÍAS */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContainer}
      >
        {CATEGORIAS_KEYS.map((cat) => {
          const activa = categoriaActiva === cat;
          return (
            <TouchableOpacity
              key={cat}
              activeOpacity={0.8}
              onPress={() => setCategoriaActiva(cat)}
              style={[
                styles.categoryPill,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
                activa && { backgroundColor: theme.accent, borderColor: theme.accent }
              ]}
            >
              <AppText style={[
                styles.categoryText,
                { color: theme.textMuted },
                activa && { color: theme.primaryText, fontWeight: '900' }
              ]}>
                {cat}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* LISTA DE RECETAS */}
      <View style={styles.recipeList}>
        {recetasFiltradas.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="magnify-close" size={40} color={theme.textMuted} />
            <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
              No encontramos recetas para esta categoría.
            </AppText>
          </View>
        ) : (
          recetasFiltradas.map((receta) => (
            <TouchableOpacity
              key={receta.id}
              style={[styles.recipeCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
              onPress={() => router.push({ pathname: '/receta/[id]', params: { id: receta.id } })}
            >
              <Image
                source={typeof receta.imagen === 'string' ? { uri: receta.imagen } : receta.imagen}
                style={styles.recipeImage}
              />
              <View style={styles.recipeInfo}>
                <AppText style={[styles.recipeTitle, { color: theme.text }]} numberOfLines={2}>
                  {receta.titulo}
                </AppText>
                <View style={styles.recipeMeta}>
                  <AppText style={[styles.recipePrice, { color: '#8FB276' }]}>
                    {formatearPrecio(receta.costoTotal)}
                  </AppText>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <MaterialCommunityIcons name="clock-outline" size={14} color={theme.textMuted} />
                    <AppText style={{ color: theme.textMuted, fontSize: 12, fontWeight: '700' }}>
                      {receta.tiempoMinutos} min
                    </AppText>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>

      <View style={{ height: 120 }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
    paddingTop: 60,
    paddingBottom: 120,
  },
  header: { marginBottom: 20 },
  eyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
  title: { fontSize: 32, fontWeight: '900', marginTop: 3 },
  subtitle: { fontSize: 13, fontWeight: '700', marginTop: 6 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCard: { flex: 1, padding: 12, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  statLabel: { fontSize: 9, fontWeight: '900', marginTop: 6, marginBottom: 2, textAlign: 'center' },
  statValue: { fontSize: 13, fontWeight: '900', textAlign: 'center' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    gap: 8,
    marginBottom: 16,
  },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '600', padding: 0 },
  categoriesScroll: { marginBottom: 20, marginHorizontal: -Spacing.xl },
  categoriesContainer: { paddingHorizontal: Spacing.xl, gap: 8 },
  categoryPill: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  categoryText: { fontSize: 13, fontWeight: '700' },
  recipeList: { gap: 16 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40, gap: 10 },
  emptyText: { fontSize: 14, fontWeight: '600', textAlign: 'center', paddingHorizontal: 20 },
  recipeCard: { width: '100%', borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  recipeImage: { width: '100%', height: 160, backgroundColor: '#333' },
  recipeInfo: { padding: 16 },
  recipeTitle: { fontSize: 18, fontWeight: '900', lineHeight: 22, marginBottom: 10 },
  recipeMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  recipePrice: { fontSize: 16, fontWeight: '900' },
});