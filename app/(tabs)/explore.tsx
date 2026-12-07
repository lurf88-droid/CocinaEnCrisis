import React, { useState, useMemo, useCallback } from 'react';
import { StyleSheet, TouchableOpacity, View, TextInput,FlatList } from 'react-native';
import { Banknote, TrendingUp, Clock, Search, XCircle, SearchX, Users } from 'lucide-react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '@/components/ui/AppText';
import { useCiudad } from '@/hooks/use-ciudad';
import { formatearPrecio } from '@/data/recetas';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { useUserPreferences } from '@/context/UserPreferencesContext';
import { RecipeCardSkeleton } from '@/components/recipe/RecipeCardSkeleton';
import { Image } from 'expo-image';
const CATEGORIAS_MAP: Record<string, string[]> = {
  'Todas': [],
  'Desayunos': ['huevo', 'chilaquil', 'mollete', 'tamal', 'ranchero', 'enfrijolada', 'motuleno', 'tlayoyo', 'memela', 'gordita', 'chalupa', 'molote', 'pan', 'picada', 'bocol', 'picte', 'arroz', 'papa', 'sincronizada', 'guajolota', 'tlacoyo'],
  'Comidas': ['tinga', 'chile', 'birria', 'aguachile', 'taco', 'caldo', 'pozole', 'sopa', 'quesadilla', 'mole', 'cochinita', 'carnita', 'barbacoa', 'burrito', 'tostada', 'pasta', 'lasagna', 'crema', 'quiche', 'huitlacoche'],
  'Bebidas': ['agua', 'licuado', 'cafe', 'horchata', 'limonada', 'jugo', 'te-helado', 'smoothie', 'bebida'],
  'Ensaladas': ['ensalada', 'aguacate-relleno'],
  'Postres': ['postre', 'flan', 'pastel', 'cocada', 'gelatina', 'buñuelo', 'jericalla'],
  'Snacks': ['snack', 'botana', 'guacamole', 'alitas', 'papas', 'nachos', 'boneless', 'dedos'],
  'Vegetarianos': ['vegetariano', 'vegano']
};
const CATEGORIAS_KEYS = Object.keys(CATEGORIAS_MAP);

// 👇 CARD MEMOIZADO (recibe solo los colores que necesita, no todo el theme)
type CardProps = {
  receta: any;
  index: number;
  cardColor: string;
  borderColor: string;
  textColor: string;
  mutedColor: string;
};

const AnimatedRecipeCard = React.memo(({ receta, index, cardColor, borderColor, textColor, mutedColor }: CardProps) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
 <Animated.View style={{ width: '100%' }}>
    
      <Animated.View style={[{ width: '100%' }, animatedStyle]}>
        <TouchableOpacity
          activeOpacity={1}
          onPressIn={() => { scale.value = withSpring(0.97, { damping: 15, stiffness: 200 }); }}
          onPressOut={() => { scale.value = withSpring(1, { damping: 15, stiffness: 200 }); }}
          onPress={() => router.push({ pathname: '/receta/[id]', params: { id: receta.id } })}
          style={[styles.recipeCard, { backgroundColor: cardColor, borderColor }]}
        >
          <Image
            source={typeof receta.imagen === 'string' ? { uri: receta.imagen } : receta.imagen}
            style={styles.recipeImage}
          />
          <View style={styles.recipeInfo}>
            <AppText style={[styles.recipeTitle, { color: textColor }]} numberOfLines={2}>
              {receta.titulo}
            </AppText>
            <View style={styles.recipeMeta}>
  <View style={styles.priceContainer}>
    <AppText style={[styles.recipePrice, { color: '#8FB276' }]}>
      {formatearPrecio(receta.costoTotal)}
    </AppText>

    <AppText style={[styles.recipePricePortion, { color: mutedColor }]}>
      {formatearPrecio(receta.costoPorPorcion)} por porción
    </AppText>
  </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Clock size={14} color={mutedColor} strokeWidth={2.5} />
                  <AppText style={{ color: mutedColor, fontSize: 12, fontWeight: '700' }}>
                    {receta.tiempoMinutos} min
                  </AppText>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Users size={14} color={mutedColor} strokeWidth={2.5} />
                  <AppText style={{ color: mutedColor, fontSize: 12, fontWeight: '700' }}>
                    {receta.porciones} pers.
                  </AppText>
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
});
export default function RecetasScreen() {
  const insets = useSafeAreaInsets();
  const { recetasConCosto, cargando } = useCiudad();
  const { colors: theme } = useTheme();
  const { preferences } = useUserPreferences();

  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');

  const recetasFiltradas = useMemo(() => {
    let resultado = recetasConCosto;

    if (preferences.vegetariano) resultado = resultado.filter(r => r.tags?.includes('vegetariano'));
    if (preferences.vegano) resultado = resultado.filter(r => r.tags?.includes('vegano'));
    if (preferences.sinGluten) resultado = resultado.filter(r => r.tags?.includes('sin_gluten'));
    if (preferences.sinLacteos) resultado = resultado.filter(r => r.tags?.includes('sin_lacteos'));

    if (busqueda.trim() !== '') {
      const q = busqueda.toLowerCase();
      resultado = resultado.filter(r => r.titulo.toLowerCase().includes(q));
    }

    if (categoriaActiva !== 'Todas') {
      resultado = resultado.filter(r => {
        const cat = (r.categoria || '').toLowerCase();
        const titulo = (r.titulo || '').toLowerCase();
        const tags = (r.tags || []).join(' ').toLowerCase();

        if (categoriaActiva === 'Vegetarianos') {
          if (cat === 'bebida' || cat === 'postre' || cat === 'snack') return false;
          return tags.includes('vegetariano') || tags.includes('vegano');
        }
        if (categoriaActiva === 'Postres') return cat === 'postre';
        if (categoriaActiva === 'Bebidas') return cat === 'bebida';
        if (categoriaActiva === 'Snacks') return cat === 'snack';
        if (categoriaActiva === 'Ensaladas') return cat === 'ensalada' || titulo.includes('ensalada');

        const palabrasClave = CATEGORIAS_MAP[categoriaActiva] || [];
        const textoBusqueda = `${r.id} ${r.titulo}`.toLowerCase();
        return palabrasClave.some(palabra =>
          new RegExp(`(^|[\\s-])${palabra}($|[\\s-])`, 'i').test(textoBusqueda)
        );
      });
    }

    return resultado;
  }, [recetasConCosto, busqueda, categoriaActiva, preferences]);

 const { masBarata, promedio, masRapida } = useMemo(() => {
  if (recetasFiltradas.length === 0) {
    return {
      masBarata: null,
      promedio: 0,
      masRapida: null,
    };
  }

  let barata = recetasFiltradas[0];
  let rapida = recetasFiltradas[0];
  let total = 0;

  recetasFiltradas.forEach((receta) => {
    total += receta.costoTotal;

    if (receta.costoTotal < barata.costoTotal) {
      barata = receta;
    }

    if (receta.tiempoMinutos < rapida.tiempoMinutos) {
      rapida = receta;
    }
  });

  return {
    masBarata: barata,
    promedio: total / recetasFiltradas.length,
    masRapida: rapida,
  };
}, [recetasFiltradas]);
  // 👇 renderItem MEMOIZADO
  const renderItem = useCallback(({ item, index }: { item: any; index: number }) => (
    <AnimatedRecipeCard
      receta={item}
      index={index}
      cardColor={theme.card}
      borderColor={theme.cardBorder}
      textColor={theme.text}
      mutedColor={theme.textMuted}
    />
  ), [theme.card, theme.cardBorder, theme.text, theme.textMuted]);

  // 👇 keyExtractor ESTABLE
  const keyExtractor = useCallback((item: any) => String(item.id), []);

  // 👇 renderHeader MEMOIZADO
  const renderHeader = useCallback(() => (
    <View style={{ width: '100%' }}>
      <View style={styles.header}>
        <AppText style={[styles.eyebrow, { color: theme.accent }]}>CATÁLOGO</AppText>
        <AppText style={[styles.title, { color: theme.text }]}>Recetas</AppText>
        <AppText style={[styles.subtitle, { color: theme.textMuted }]}>Encuentra la receta perfecta para hoy</AppText>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Banknote size={20} color="#8FB276" strokeWidth={2.5} />
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>MÁS BARATA</AppText>
          <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
            {masBarata ? formatearPrecio(masBarata.costoTotal) : '—'}
          </AppText>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <TrendingUp size={20} color={theme.accent} strokeWidth={2.5} />
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>PROMEDIO</AppText>
          <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
            {recetasFiltradas.length > 0 ? formatearPrecio(promedio) : '—'}
          </AppText>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Clock size={20} color="#D7A86E" strokeWidth={2.5} />
          <AppText style={[styles.statLabel, { color: theme.textMuted }]}>MÁS RÁPIDA</AppText>
          <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
            {masRapida ? `${masRapida.tiempoMinutos} min` : '—'}
          </AppText>
        </View>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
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
            <XCircle size={18} color={theme.textMuted} strokeWidth={2.5} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={CATEGORIAS_KEYS}
        keyExtractor={(item) => item}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContainer}
        renderItem={({ item: cat }) => {
          const activa = categoriaActiva === cat;
          return (
            <TouchableOpacity
              onPress={() => setCategoriaActiva(cat)}
              style={[
                styles.categoryPill,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
                activa && { backgroundColor: theme.accent, borderColor: theme.accent },
              ]}
            >
              <AppText style={[
                styles.categoryText,
                { color: theme.textMuted },
                activa && { color: theme.primaryText, fontWeight: '900' },
              ]}>
                {cat}
              </AppText>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  ), [theme, masBarata, promedio, masRapida, busqueda, categoriaActiva]);

  // 👇 ListEmptyComponent MEMOIZADO
  const renderEmpty = useCallback(() => {
    if (cargando) {
      return (
        <View>
          <RecipeCardSkeleton />
          <RecipeCardSkeleton />
          <RecipeCardSkeleton />
        </View>
      );
    }
    return (
      <Animated.View entering={FadeIn.duration(400)} style={styles.emptyState}>
        <SearchX size={40} color={theme.textMuted} strokeWidth={1.5} />
        <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
          No encontramos recetas con estos filtros.
        </AppText>
      </Animated.View>
    );
  }, [cargando, theme.textMuted]);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
           <FlatList
        data={recetasFiltradas}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
       ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={{
          padding: Spacing.xl,
          paddingTop: insets.top + 45,
          paddingBottom: 220,
        }}
        showsVerticalScrollIndicator={false}
        // 👇 PROPS DE RENDIMIENTO PARA FLATLIST
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={5}
        updateCellsBatchingPeriod={50}
        removeClippedSubviews={true}
      
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { marginBottom: 20 },
  eyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
  title: { fontSize: 32, fontWeight: '900', marginTop: 3 },
  subtitle: { fontSize: 13, fontWeight: '700', marginTop: 6 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCard: { flex: 1, padding: 12, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  statLabel: { fontSize: 9, fontWeight: '900', marginTop: 6, marginBottom: 2, textAlign: 'center' },
  statValue: { fontSize: 13, fontWeight: '900', textAlign: 'center' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, gap: 8, marginBottom: 16 },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '600', padding: 0 },
  categoriesScroll: { marginBottom: 20, marginHorizontal: -Spacing.xl },
  categoriesContainer: { paddingHorizontal: Spacing.xl, gap: 8 },
  categoryPill: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  categoryText: { fontSize: 13, fontWeight: '700' },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40, gap: 10 },
  emptyText: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  recipeCard: { width: '100%', borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginBottom: 16 },
  recipeImage: { width: '100%', height: 200, backgroundColor: '#333' },
  recipeInfo: { padding: 16 },
  recipeTitle: { fontSize: 18, fontWeight: '900', lineHeight: 22, marginBottom: 10 },
  recipeMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  recipePrice: { fontSize: 16, fontWeight: '900' },
  priceContainer: {
  flexShrink: 1,
  marginRight: 8,
},

recipePricePortion: {
  fontSize: 11,
  fontWeight: '600',
  marginTop: 3,
},
});