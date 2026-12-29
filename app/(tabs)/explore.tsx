// app/(tabs)/explore.tsx
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput,
  FlatList,
} from 'react-native';
import {
  Banknote,
  TrendingUp,
  Clock,
  Search,
  XCircle,
  SearchX,
  Users,
  Crown,
  ChevronRight,
  Globe,
  Sparkles,
  Flame,
  Lock,
  ChefHat,
  Zap,
  ArrowUpDown,
} from 'lucide-react-native';
import Animated, {
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '@/components/ui/AppText';
import { useCiudad } from '@/hooks/use-ciudad';
import { formatearPrecio, formatearTiempo } from '@/data/recetas';
import { Spacing } from '@/constants/theme';
import { useTheme, type ThemeColors } from '@/context/ThemeContext';
import { useUserPreferences } from '@/context/UserPreferencesContext';
import { usePremium } from '@/context/PremiumContext';
import { RecipeCardSkeleton } from '@/components/recipe/RecipeCardSkeleton';
import { Image } from 'expo-image';
import { aplicarPreferenciasAlimenticias } from '@/utils/preferenciasAlimenticias';
import { LinearGradient } from 'expo-linear-gradient';
// ======================================================
// 🌍 CONSTANTES DE COCINA DEL MUNDO
// ======================================================


const REGION_FLAG: Record<string, string> = {
  // América
  mexicana: '🇲🇽',
  mexico: '🇲🇽',
  mexicana_cocina: '🇲🇽',
  americana: '🇺🇸',
  estadounidense: '🇺🇸',
  usa: '🇺🇸',
  canadiense: '🇨🇦',
  argentina: '🇦🇷',
  brasileña: '🇧🇷',
  brasilena: '🇧🇷',
  peruana: '🇵🇪',
  colombiana: '🇨🇴',
  chilena: '🇨🇱',

  // Europa
  italiana: '🇮🇹',
  italia: '🇮🇹',
  francesa: '🇫🇷',
  francia: '🇫🇷',
  española: '🇪🇸',
  espana: '🇪🇸',
  alemana: '🇩🇪',
  alemania: '🇩🇪',
  britanica: '🇬🇧',
  inglesa: '🇬🇧',
  portuguesa: '🇵🇹',
  rusa: '🇷🇺',
  turca: '🇹🇷',
  griega: '🇬🇷',

  // Asia
  japonesa: '🇯🇵',
  japon: '🇯🇵',
  china: '🇨🇳',
  china_cocina: '🇨🇳',
  coreana: '🇰🇷',
  india: '🇮🇳',
  tailandesa: '🇹🇭',
  tailandia: '🇹🇭',
  vietnamita: '🇻🇳',
  indonesia: '🇮🇩',
  filipina: '🇵🇭',
  pakistani: '🇵🇰',

  // Medio Oriente y África
  libanesa: '🇱🇧',
  israeli: '🇮🇱',
  arabe: '🇸🇦',
  persa: '🇮🇷',
  irani: '🇮🇷',
  marroqui: '🇲🇦',
};
const normalizarOrigen = (valor: unknown): string => {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_');
};

const esRecetaMexicana = (receta: any): boolean => {
  const origenes = [
    receta.paisOrigen,
    receta.regionMundo,
    receta.cocina,
  ].map(normalizarOrigen);

  return origenes.some((origen) =>
    ['mexicana', 'mexico', 'mexican'].includes(origen),
  );
};

const obtenerBandera = (receta: any): string | null => {
  const origenes = [
    receta.paisOrigen,
    receta.regionMundo,
    receta.cocina,
  ];

  for (const origen of origenes) {
    const clave = normalizarOrigen(origen);
    if (REGION_FLAG[clave]) return REGION_FLAG[clave];
  }

  return null;
};
const normalizarRegion = (valor: unknown): string => {
  return String(valor ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s-]+/g, '_');
};

const obtenerBanderaReceta = (receta: any): string | null => {
  // Primero intenta identificar el país mediante la cocina.
  const cocina = normalizarRegion(receta.cocina);
  if (REGION_FLAG[cocina]) return REGION_FLAG[cocina];

  // Si no encuentra bandera, intenta con la región.
  const region = normalizarRegion(receta.regionMundo);
  if (REGION_FLAG[region]) return REGION_FLAG[region];

  return null;
};


const DIFICULTAD_LABEL: Record<string, string> = {
  facil: 'Fácil',
  media: 'Media',
  avanzada: 'Avanzada',
  chef: 'Chef',
};

const DIFICULTAD_COLOR: Record<string, string> = {
  facil: '#22c55e',
  media: '#f59e0b',
  avanzada: '#f97316',
  chef: '#ef4444',
};

type RegionChip = {
  key: string;
  label: string;
  flag: string;
  regions: string[] | null;
};

const REGIONES_MUNDO: RegionChip[] = [
  { key: 'all', label: 'Todas', flag: '🌍', regions: null },
  { key: 'italiana', label: 'Italia', flag: '🇮🇹', regions: ['italiana'] },
  { key: 'francesa', label: 'Francia', flag: '🇫🇷', regions: ['francesa'] },
  { key: 'india', label: 'India', flag: '🇮🇳', regions: ['india'] },
  { key: 'tailandesa', label: 'Tailandia', flag: '🇹🇭', regions: ['tailandesa'] },
  { key: 'japonesa', label: 'Japón', flag: '🇯🇵', regions: ['japonesa'] },
  {
    key: 'mediterranea',
    label: 'Mediterránea',
    flag: '🫒',
    regions: ['mediterranea', 'italiana', 'francesa'],
  },
];

// ======================================================
// 🗂 CATEGORÍAS
// ======================================================

const CATEGORIAS_MAP: Record<string, string[]> = {
  'Todas': [],
  'Mundo': [],
  'Premium': [],
  'Desayunos': [
    'huevo', 'chilaquil', 'mollete', 'tamal', 'ranchero', 'enfrijolada',
    'motuleno', 'tlayoyo', 'memela', 'gordita', 'chalupa', 'molote', 'pan',
    'picada', 'bocol', 'picte', 'arroz', 'papa', 'sincronizada', 'guajolota', 'tlacoyo',
  ],
  'Comidas': [
    'tinga', 'chile', 'birria', 'aguachile', 'taco', 'caldo', 'pozole',
    'sopa', 'quesadilla', 'mole', 'cochinita', 'carnita', 'barbacoa',
    'burrito', 'tostada', 'pasta', 'lasagna', 'crema', 'quiche', 'huitlacoche',
  ],
  'Bebidas': [
    'agua', 'licuado', 'cafe', 'horchata', 'limonada', 'jugo',
    'te-helado', 'smoothie', 'bebida',
  ],
  'Ensaladas': ['ensalada', 'aguacate-relleno'],
  'Postres': ['postre', 'flan', 'pastel', 'cocada', 'gelatina', 'buñuelo', 'jericalla'],
  'Snacks': ['snack', 'botana', 'guacamole', 'alitas', 'papas', 'nachos', 'boneless', 'dedos'],
  'Vegetarianos': ['vegetariano', 'vegano'],
};

const CATEGORIAS_KEYS = Object.keys(CATEGORIAS_MAP);

type OrdenRecetas = 'normal' | 'barata' | 'rapida';
type QuickFilter = 'rapida' | 'economica' | 'chef' | 'mundo' | null;

type StatsMundo = {
  paises: number;
  premium: number;
  nivelProm: string;
};

// ======================================================
// 🔥 CARRUSEL DE DESTACADAS
// ======================================================

type FeaturedCardProps = {
  receta: any;
  theme: ThemeColors;
  styles: ReturnType<typeof createStyles>;
};

const FeaturedCard = React.memo(({ receta, theme, styles }: FeaturedCardProps) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

 const flag = obtenerBanderaReceta(receta);
  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={() => {
          scale.value = withSpring(0.96, { damping: 15, stiffness: 200 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 15, stiffness: 200 });
        }}
        onPress={() => router.push({ pathname: '/receta/[id]', params: { id: receta.id } })}
        style={[styles.featuredCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
      >
        <Image
          source={typeof receta.imagen === 'string' ? { uri: receta.imagen } : receta.imagen}
          style={styles.featuredImage}
        />
       <LinearGradient
  colors={['transparent', 'rgba(0,0,0,0.85)']}
  locations={[0.25, 1]}
  style={styles.featuredGradient}
/>
        {receta.esPremium && (
          <View style={styles.featuredBadge}>
            <Flame size={10} color={theme.primaryText} strokeWidth={2.5} />
            <AppText style={styles.featuredBadgeText}>DESTACADA</AppText>
          </View>
        )}
        {flag && (
          <View style={styles.featuredFlag}>
            <AppText style={styles.featuredFlagText}>{flag}</AppText>
          </View>
        )}
        <View style={styles.featuredInfo}>
          <AppText style={styles.featuredTitle} numberOfLines={2}>
            {receta.titulo}
          </AppText>
          <View style={styles.featuredMeta}>
            <Clock size={11} color="rgba(255,255,255,0.85)" strokeWidth={2.5} />
            <AppText style={styles.featuredMetaText}>
              {formatearTiempo(receta.tiempoMinutos)}
            </AppText>
            <AppText style={styles.featuredMetaDot}>·</AppText>
            <AppText style={styles.featuredMetaText}>
              {formatearPrecio(receta.costoTotal)}
            </AppText>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
});

// ======================================================
// 🃏 CARD DE RECETA
// ======================================================

type CardProps = {
  receta: any;
  index: number;
  cardColor: string;
  borderColor: string;
  textColor: string;
  mutedColor: string;
};

const AnimatedRecipeCard = React.memo(
  ({ receta, cardColor, borderColor, textColor, mutedColor }: CardProps) => {
    const { colors: theme } = useTheme();
    const styles = useMemo(() => createStyles(theme), [theme]);
    const scale = useSharedValue(1);
    const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

    const flag = obtenerBanderaReceta(receta);
    const esMundo = receta.esPremium && flag;
    const nivel = typeof receta.nivelChef === 'number' ? receta.nivelChef : null;
    const difLabel = receta.dificultad ? DIFICULTAD_LABEL[receta.dificultad] : null;
    const difColor = receta.dificultad ? DIFICULTAD_COLOR[receta.dificultad] : null;

    return (
      <Animated.View style={{ width: '100%' }}>
        <Animated.View style={[{ width: '100%' }, animatedStyle]}>
          <TouchableOpacity
            activeOpacity={1}
            onPressIn={() => {
              scale.value = withSpring(0.97, { damping: 15, stiffness: 200 });
            }}
            onPressOut={() => {
              scale.value = withSpring(1, { damping: 15, stiffness: 200 });
            }}
            onPress={() => router.push({ pathname: '/receta/[id]', params: { id: receta.id } })}
            style={[styles.recipeCard, { backgroundColor: cardColor, borderColor }]}
          >
            <Image
              source={typeof receta.imagen === 'string' ? { uri: receta.imagen } : receta.imagen}
              style={styles.recipeImage}
            />

            {receta.esPremium && (
              <View style={styles.premiumBadge}>
                <Crown size={11} color={theme.primaryText} strokeWidth={2.5} />
                <AppText style={styles.premiumBadgeText}>
                  {esMundo ? 'MUNDO' : 'PREMIUM'}
                </AppText>
              </View>
            )}

            {flag && (
              <View style={styles.flagBadge}>
                <AppText style={styles.flagBadgeText}>{flag}</AppText>
              </View>
            )}

           


<View style={styles.recipeInfo}>
  <AppText
    style={[styles.recipeTitle, { color: textColor }]}
    numberOfLines={2}
  >
    {receta.titulo}
  </AppText>

  {(receta.cocina || difLabel || nivel !== null) && (
    <View style={styles.recipeSubline}>
      {receta.cocina && (
        <AppText style={[styles.recipeCocina, { color: theme.accent }]}>
          {receta.cocina.charAt(0).toUpperCase() + receta.cocina.slice(1)}
        </AppText>
      )}

      {difLabel && (
        <View
          style={[
            styles.difficultyChip,
            { borderColor: (difColor || theme.cardBorder) + '88' },
          ]}
        >
          <View
            style={[
              styles.difficultyDot,
              { backgroundColor: difColor || theme.accent },
            ]}
          />
          <AppText
            style={[
              styles.difficultyChipText,
              { color: difColor || mutedColor },
            ]}
          >
            {difLabel}
          </AppText>
        </View>
      )}

      {nivel !== null && (
        <View
          style={[
            styles.difficultyChip,
            { borderColor: theme.accent + '88' },
          ]}
        >
          <AppText style={[styles.difficultyChipText, { color: theme.accent }]}>
            👨‍🍳 Nivel {nivel}
          </AppText>
        </View>
      )}
    </View>
  )}

  <View style={styles.recipeMeta}>
    <View style={styles.priceContainer}>
      <AppText style={[styles.recipePrice, { color: theme.success }]}>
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
          {formatearTiempo(receta.tiempoMinutos)}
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
  },
);

// ======================================================
// 📌 HEADER (memoizado, TextInput estable)
// ======================================================

type HeaderProps = {
  theme: ThemeColors;
  masBarata: any;
  promedio: number;
  masRapida: any;
  statsMundo: StatsMundo | null;
  destacadas: any[];
  busqueda: string;
  setBusqueda: (v: string) => void;
  categoriaActiva: string;
  setCategoriaActiva: (c: string) => void;
  regionActiva: string;
  setRegionActiva: (r: string) => void;
  orden: OrdenRecetas;
  setOrden: (o: OrdenRecetas) => void;
  quickFilter: QuickFilter;
  setQuickFilter: (q: QuickFilter) => void;
  filtroExterno: string | null;
  limpiarFiltroExterno: () => void;
};

const RecetasHeader = React.memo(
  ({
    theme,
    masBarata,
    promedio,
    masRapida,
    statsMundo,
    destacadas,
    busqueda,
    setBusqueda,
    categoriaActiva,
    setCategoriaActiva,
    regionActiva,
    setRegionActiva,
    orden,
    setOrden,
    quickFilter,
    setQuickFilter,
    filtroExterno,
    limpiarFiltroExterno,
  }: HeaderProps) => {
    const styles = useMemo(() => createStyles(theme), [theme]);
    const toggleOrden = (nuevo: OrdenRecetas) => {
      setOrden(orden === nuevo ? 'normal' : nuevo);
    };
    const toggleQuick = (q: QuickFilter) => {
      setQuickFilter(quickFilter === q ? null : q);
    };

    const modoMundo = categoriaActiva === 'Mundo';
    const mostrarDestacadas = categoriaActiva === 'Todas' && busqueda.trim() === '' && destacadas.length > 0;

    return (
      <View style={{ width: '100%' }}>
        <View style={styles.header}>
          <AppText style={[styles.eyebrow, { color: theme.accent }]}>CATÁLOGO</AppText>
          <AppText style={[styles.title, { color: theme.text }]}>Recetas</AppText>
          <AppText style={[styles.subtitle, { color: theme.textMuted }]}>
            Encuentra la receta perfecta para hoy
          </AppText>
        </View>

        {modoMundo && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              setCategoriaActiva('Todas');
              setRegionActiva('all');
              setQuickFilter(null);
              setBusqueda('');
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              alignSelf: 'flex-start',
              paddingVertical: 10,
              paddingHorizontal: 16,
              marginBottom: 20,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: theme.accent + '66',
              backgroundColor: theme.card,
              gap: 8,
            }}
          >
            <AppText style={{ color: theme.accent, fontSize: 20, fontWeight: '900' }}>
              ←
            </AppText>
            <AppText style={{ color: theme.accent, fontSize: 14, fontWeight: '800' }}>
              Volver a Recetas
            </AppText>
          </TouchableOpacity>
        )}

       {!modoMundo && (
  <View style={{ gap: 10, marginBottom: 16 }}>

   <TouchableOpacity
  activeOpacity={0.9}
  onPress={() => {
    setCategoriaActiva('Mundo');
    setRegionActiva('all');
    setQuickFilter(null);
    setBusqueda('');
  }}
  style={[
    styles.worldHero,
    {
      backgroundColor: theme.card,
      borderColor: theme.cardBorder,
    },
  ]}
>
  <View
    style={[
      styles.worldHeroIcon,
      { backgroundColor: theme.accent + '20' },
    ]}
  >
    <Globe size={22} color={theme.accent} />
  </View>

  <View style={{ flex: 1 }}>
    <AppText style={[styles.worldHeroEyebrow, { color: theme.accent }]}>
      COLECCIÓN PREMIUM
    </AppText>

    <AppText style={[styles.worldHeroTitle, { color: theme.text }]}>
      Cocina del Mundo
    </AppText>

    <AppText style={[styles.worldHeroSub, { color: theme.textMuted }]}>
      Italia · Francia · India · Tailandia · Japón
    </AppText>
  </View>

  <ChevronRight size={22} color={theme.accent} />
</TouchableOpacity>

  </View>
)}
        

        {mostrarDestacadas && (
          <View style={styles.featuredSection}>
            <View style={styles.featuredHeader}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Flame size={14} color={theme.accent} strokeWidth={2.5} />
                <AppText style={[styles.featuredSectionTitle, { color: theme.text }]}>
                Lo mejor de la cocina mexicana
                </AppText>
              </View>
              <TouchableOpacity
                onPress={() => {
                  setCategoriaActiva('Mundo');
                  setRegionActiva('all');
                }}
                style={styles.featuredLink}
              >
                <AppText style={[styles.featuredLinkText, { color: theme.accent }]}>
                  Ver todas
                </AppText>
                <ChevronRight size={12} color={theme.accent} strokeWidth={3} />
              </TouchableOpacity>
            </View>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={destacadas}
              keyExtractor={(item) => String(item.id)}
              contentContainerStyle={{ gap: 12, paddingRight: 8 }}
              renderItem={({ item }) => (
                <FeaturedCard receta={item} theme={theme} styles={styles} />
              )}
            />
          </View>
        )}

        {modoMundo && statsMundo ? (
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
              <AppText style={[styles.statLabel, { color: theme.textMuted }]}>PAÍSES</AppText>
              <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                {statsMundo.paises}
              </AppText>
              <AppText style={[styles.statSubLabel, { color: theme.textMuted }]}>regiones</AppText>
            </View>
            <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
              <AppText style={[styles.statLabel, { color: theme.textMuted }]}>PREMIUM</AppText>
              <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                {statsMundo.premium}
              </AppText>
              <AppText style={[styles.statSubLabel, { color: theme.textMuted }]}>recetas</AppText>
            </View>
            <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
              <AppText style={[styles.statLabel, { color: theme.textMuted }]}>NIVEL</AppText>
              <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                {statsMundo.nivelProm}
              </AppText>
              <AppText style={[styles.statSubLabel, { color: theme.textMuted }]}>chef prom.</AppText>
            </View>
          </View>
        ) : (
          <View style={styles.statsRow}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => toggleOrden('barata')}
              style={[
                styles.statCard,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
                orden === 'barata' && { borderColor: theme.accent, borderWidth: 2 },
              ]}
            >
              <Banknote size={20} color={theme.success} strokeWidth={2.5} />
              <AppText style={[styles.statLabel, { color: theme.textMuted }]}>MÁS BARATA</AppText>
              <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                {masBarata ? formatearPrecio(masBarata.costoTotal) : '—'}
              </AppText>
            </TouchableOpacity>

            <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
              <TrendingUp size={20} color={theme.accent} strokeWidth={2.5} />
              <AppText style={[styles.statLabel, { color: theme.textMuted }]}>PROMEDIO</AppText>
              <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                {masBarata ? formatearPrecio(promedio) : '—'}
              </AppText>
              <AppText style={[styles.statSubLabel, { color: theme.textMuted }]}>por receta</AppText>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => toggleOrden('rapida')}
              style={[
                styles.statCard,
                { backgroundColor: theme.card, borderColor: theme.cardBorder },
                orden === 'rapida' && { borderColor: theme.accent, borderWidth: 2 },
              ]}
            >
              <Clock size={20} color={theme.accent} strokeWidth={2.5} />
              <AppText style={[styles.statLabel, { color: theme.textMuted }]}>MÁS RÁPIDA</AppText>
              <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
                {masRapida ? formatearTiempo(masRapida.tiempoMinutos) : '—'}
              </AppText>
            </TouchableOpacity>
          </View>
        )}

        <View style={[styles.searchContainer, { backgroundColor: theme.inputBg, borderColor: theme.cardBorder }]}>
          <Search size={20} color={theme.textMuted} strokeWidth={2.5} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder='Busca "risotto", "francés" o "pasta"...'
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

        {/* Quick filters */}
        <View style={styles.quickRow}>
          <TouchableOpacity
            onPress={() => toggleQuick('rapida')}
            style={[
              styles.quickPill,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
              quickFilter === 'rapida' && { backgroundColor: theme.accent, borderColor: theme.accent },
            ]}
          >
            <Zap
              size={12}
              color={quickFilter === 'rapida' ? theme.primaryText : theme.accent}
              strokeWidth={2.5}
            />
            <AppText
              style={[
                styles.quickPillText,
                { color: theme.textMuted },
                quickFilter === 'rapida' && { color: theme.primaryText, fontWeight: '900' },
              ]}
            >
              Rápida
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleQuick('economica')}
            style={[
              styles.quickPill,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
              quickFilter === 'economica' && { backgroundColor: theme.accent, borderColor: theme.accent },
            ]}
          >
            <Banknote
              size={12}
              color={quickFilter === 'economica' ? theme.primaryText : theme.success}
              strokeWidth={2.5}
            />
            <AppText
              style={[
                styles.quickPillText,
                { color: theme.textMuted },
                quickFilter === 'economica' && { color: theme.primaryText, fontWeight: '900' },
              ]}
            >
              Económica
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleQuick('chef')}
            style={[
              styles.quickPill,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
              quickFilter === 'chef' && { backgroundColor: theme.accent, borderColor: theme.accent },
            ]}
          >
            <ChefHat
              size={12}
              color={quickFilter === 'chef' ? theme.primaryText : theme.accent}
              strokeWidth={2.5}
            />
            <AppText
              style={[
                styles.quickPillText,
                { color: theme.textMuted },
                quickFilter === 'chef' && { color: theme.primaryText, fontWeight: '900' },
              ]}
            >
              Chef
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleQuick('mundo')}
            style={[
              styles.quickPill,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
              quickFilter === 'mundo' && { backgroundColor: theme.accent, borderColor: theme.accent },
            ]}
          >
            <Globe
              size={12}
              color={quickFilter === 'mundo' ? theme.primaryText : theme.accent}
              strokeWidth={2.5}
            />
            <AppText
              style={[
                styles.quickPillText,
                { color: theme.textMuted },
                quickFilter === 'mundo' && { color: theme.primaryText, fontWeight: '900' },
              ]}
            >
              Mundo
            </AppText>
          </TouchableOpacity>
        </View>

        {/* Active filter banner (viene de nutrición) */}
        {filtroExterno && (
          <View style={[styles.activeFilterBanner, { backgroundColor: theme.accent + '18', borderColor: theme.accent + '55' }]}>
            <Sparkles size={14} color={theme.accent} strokeWidth={2.5} />
            <AppText style={[styles.activeFilterText, { color: theme.accent }]}>
              {filtroExterno === 'alta-proteina'
                ? 'Mostrando recetas altas en proteína'
                : filtroExterno === 'alta-fibra'
                ? 'Mostrando recetas altas en fibra'
                : `Filtro: ${filtroExterno}`}
            </AppText>
            <TouchableOpacity onPress={limpiarFiltroExterno} style={styles.activeFilterClear}>
              <XCircle size={16} color={theme.accent} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>
        )}

        {/* Categorías */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIAS_KEYS}
          keyExtractor={(item) => item}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContainer}
          renderItem={({ item: cat }) => {
            const activa = categoriaActiva === cat;
            const esMundo = cat === 'Mundo';
            const esPremium = cat === 'Premium';
            return (
              <TouchableOpacity
                onPress={() => setCategoriaActiva(cat)}
                style={[
                  styles.categoryPill,
                  { backgroundColor: theme.card, borderColor: theme.cardBorder },
                  activa && { backgroundColor: theme.accent, borderColor: theme.accent },
                  esPremium && !activa && { borderColor: theme.accent + '55' },
                  esMundo && !activa && { borderColor: theme.accent + '55' },
                ]}
              >
                {esPremium && (
                  <Crown size={11} color={activa ? theme.primaryText : theme.accent} strokeWidth={2.5} />
                )}
                {esMundo && (
                  <Globe size={11} color={activa ? theme.primaryText : theme.accent} strokeWidth={2.5} />
                )}
                <AppText
                  style={[
                    styles.categoryText,
                    { color: theme.textMuted },
                    (esMundo || esPremium) && !activa && { color: theme.accent, fontWeight: '800' },
                    activa && { color: theme.primaryText, fontWeight: '900' },
                  ]}
                >
                  {cat}
                </AppText>
              </TouchableOpacity>
            );
          }}
        />

        {modoMundo && (
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={REGIONES_MUNDO}
            keyExtractor={(r) => r.key}
            style={styles.regionesScroll}
            contentContainerStyle={styles.categoriesContainer}
            renderItem={({ item: reg }) => {
              const activa = regionActiva === reg.key;
              return (
                <TouchableOpacity
                  onPress={() => setRegionActiva(reg.key)}
                  style={[
                    styles.regionPill,
                    { backgroundColor: theme.card, borderColor: theme.cardBorder },
                    activa && { backgroundColor: theme.accent, borderColor: theme.accent },
                  ]}
                >
                  <AppText style={styles.regionFlag}>{reg.flag}</AppText>
                  <AppText
                    style={[
                      styles.regionPillText,
                      { color: theme.textMuted },
                      activa && { color: theme.primaryText, fontWeight: '900' },
                    ]}
                  >
                    {reg.label}
                  </AppText>
                </TouchableOpacity>
              );
            }}
          />
        )}
      </View>
    );
  },
);

// ======================================================
// 🍳 PANTALLA PRINCIPAL
// ======================================================

export default function RecetasScreen() {
  const insets = useSafeAreaInsets();
  const { recetasConCosto, cargando } = useCiudad();
  const { colors: theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { preferences } = useUserPreferences();
  const { isPremium, esBeta } = usePremium();
  const efectivoPremium = isPremium || esBeta;

  const params = useLocalSearchParams<{ filtro?: string }>();

  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');
  const [regionActiva, setRegionActiva] = useState('all');
  const [orden, setOrden] = useState<OrdenRecetas>('normal');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>(null);
  const [filtroExterno, setFiltroExterno] = useState<string | null>(null);

  useEffect(() => {
    if (params.filtro) {
      setFiltroExterno(params.filtro);
      setCategoriaActiva('Todas');
      setRegionActiva('all');
      setQuickFilter(null);
      setBusqueda('');
    }
  }, [params.filtro]);

  const handleSetCategoria = useCallback((c: string) => {
    setCategoriaActiva(c);
    if (c !== 'Mundo') setRegionActiva('all');
    if (filtroExterno) {
      setFiltroExterno(null);
      router.setParams({ filtro: undefined as any });
    }
  }, [filtroExterno]);

  const limpiarFiltroExterno = useCallback(() => {
    setFiltroExterno(null);
    router.setParams({ filtro: undefined as any });
  }, []);

  // ======================================================
  // BASE: aplicar preferencias
  // ======================================================
  const recetasBase = useMemo(() => {
    return aplicarPreferenciasAlimenticias(recetasConCosto as any[], preferences);
  }, [recetasConCosto, preferences]);

  // ======================================================
  // DESTACADAS (para el carrusel)
  // ======================================================
const destacadas = useMemo(() => {
  return recetasBase
    .filter((r: any) => !r.esPremium && esRecetaMexicana(r))
    .slice(0, 6);
}, [recetasBase]);

  // ======================================================
  // FILTRADO FINAL
  // ======================================================
  const recetasFiltradas = useMemo(() => {
    let resultado = recetasBase;

    // Filtro externo (desde nutrición)
    if (filtroExterno) {
      if (filtroExterno === 'alta-proteina') {
        resultado = resultado.filter((r: any) => {
          const tags = (r.tags || []).join(' ').toLowerCase();
          return (
            tags.includes('proteina') ||
            tags.includes('proteína') ||
            tags.includes('pollo') ||
            tags.includes('res') ||
            tags.includes('huevo') ||
            tags.includes('carne')
          );
        });
      } else if (filtroExterno === 'alta-fibra') {
        resultado = resultado.filter((r: any) => {
          const tags = (r.tags || []).join(' ').toLowerCase();
          return (
            tags.includes('fibra') ||
            tags.includes('verduras') ||
            tags.includes('leguminosa') ||
            tags.includes('ensalada') ||
            tags.includes('vegetariano')
          );
        });
      }
    }

    // Búsqueda extendida
    if (busqueda.trim() !== '') {
      const q = busqueda.toLowerCase();
      resultado = resultado.filter((r: any) => {
        const haystack = [
          r.titulo,
          r.cocina,
          r.regionMundo,
          r.tecnicaPrincipal,
          ...(r.tags || []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    // Quick filters
    if (quickFilter === 'rapida') {
      resultado = resultado.filter((r: any) => r.tiempoMinutos <= 30);
    } else if (quickFilter === 'economica') {
      resultado = resultado.filter((r: any) => r.costoTotal <= 50);
    } else if (quickFilter === 'chef') {
      resultado = resultado.filter((r: any) => (r.nivelChef ?? 0) >= 4);
    } else if (quickFilter === 'mundo') {
      resultado = resultado.filter((r: any) => !!r.regionMundo && r.regionMundo !== 'latina');
    }

  
// Modo MUNDO
if (categoriaActiva === 'Mundo') {
  resultado = resultado.filter((r: any) => {
    const cocina = normalizarRegion(r.cocina);
    const region = normalizarRegion(r.regionMundo);

    // Las recetas mexicanas gratuitas también aparecen.
    const esMexicana =
      cocina === 'mexicana' ||
      cocina === 'mexico' ||
      region === 'mexicana' ||
      region === 'mexico';

    // Las recetas internacionales conservan el requisito Premium.
    const esInternacionalPremium =
      !!r.regionMundo && !!r.esPremium;

    return esMexicana || esInternacionalPremium;
  });

  if (regionActiva !== 'all') {
    const reg = REGIONES_MUNDO.find((x) => x.key === regionActiva);

    if (reg?.regions) {
      resultado = resultado.filter((r: any) => {
        const region = normalizarRegion(r.regionMundo);
        return reg.regions!.some(
          (item) => normalizarRegion(item) === region
        );
      });
    }
  }

  return resultado;
}


    return resultado;
  }, [recetasBase, busqueda, categoriaActiva, regionActiva, quickFilter, filtroExterno]);

 
const recetasOrdenadas = useMemo(() => {
  let copia = [...recetasFiltradas];

  // COCINA DEL MUNDO:
  // Mostrar únicamente recetas internacionales Premium.
  if (categoriaActiva === 'Mundo') {
    copia = copia.filter(
      (receta) => receta.esPremium && !esRecetaMexicana(receta)
    );
  }

  copia.sort((a, b) => {
    // Dar prioridad a las recetas mexicanas gratuitas
    // cuando estamos fuera de Cocina del Mundo.
    if (categoriaActiva !== 'Mundo') {
      const prioridadA =
        !a.esPremium && esRecetaMexicana(a) ? 1 : 0;
      const prioridadB =
        !b.esPremium && esRecetaMexicana(b) ? 1 : 0;

      if (prioridadA !== prioridadB) {
        return prioridadB - prioridadA;
      }
    }

    if (orden === 'barata') {
      return a.costoTotal - b.costoTotal;
    }

    if (orden === 'rapida') {
      return a.tiempoMinutos - b.tiempoMinutos;
    }

    return 0;
  });

  return copia;
}, [recetasFiltradas, orden, categoriaActiva]);

  const { masBarata, promedio, masRapida } = useMemo(() => {
    if (recetasFiltradas.length === 0) {
      return { masBarata: null, promedio: 0, masRapida: null };
    }
    let barata = recetasFiltradas[0];
    let rapida = recetasFiltradas[0];
    let total = 0;
    recetasFiltradas.forEach((receta) => {
      total += receta.costoTotal;
      if (receta.costoTotal < barata.costoTotal) barata = receta;
      if (receta.tiempoMinutos < rapida.tiempoMinutos) rapida = receta;
    });
    return { masBarata: barata, promedio: total / recetasFiltradas.length, masRapida: rapida };
  }, [recetasFiltradas]);

 
const statsMundo = useMemo<StatsMundo | null>(() => {
  if (categoriaActiva !== 'Mundo') return null;

  const paises = new Set(
    recetasOrdenadas
      .map((r: any) => r.regionMundo)
      .filter(Boolean)
  ).size;

  const premium = recetasOrdenadas.filter(
    (r: any) => r.esPremium
  ).length;

  const niveles = recetasOrdenadas
    .map((r: any) => r.nivelChef)
    .filter((n: any) => typeof n === 'number') as number[];

  const nivelProm =
    niveles.length > 0
      ? (niveles.reduce((s, n) => s + n, 0) / niveles.length).toFixed(1)
      : '—';

  return { paises, premium, nivelProm };
}, [categoriaActiva, recetasOrdenadas]);


  const renderItem = useCallback(
    ({ item, index }: { item: any; index: number }) => (
      <AnimatedRecipeCard
        receta={item}
        index={index}
        cardColor={theme.card}
        borderColor={theme.cardBorder}
        textColor={theme.text}
        mutedColor={theme.textMuted}
      />
    ),
    [theme.card, theme.cardBorder, theme.text, theme.textMuted],
  );

  const keyExtractor = useCallback((item: any) => String(item.id), []);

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
        <AppText style={[styles.emptyTitle, { color: theme.text }]}>
          Sin resultados
        </AppText>
        <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
          No encontramos recetas con estos filtros. Prueba limpiar la búsqueda o cambiar de categoría.
        </AppText>
        {(busqueda || quickFilter || filtroExterno || categoriaActiva !== 'Todas') && (
          <TouchableOpacity
            onPress={() => {
              setBusqueda('');
              setQuickFilter(null);
              setCategoriaActiva('Todas');
              setRegionActiva('all');
              if (filtroExterno) limpiarFiltroExterno();
            }}
            style={[styles.emptyCta, { backgroundColor: theme.accent }]}
          >
            <AppText style={[styles.emptyCtaText, { color: theme.primaryText }]}>
              Limpiar filtros
            </AppText>
          </TouchableOpacity>
        )}
      </Animated.View>
    );
  }, [cargando, theme, styles, busqueda, quickFilter, filtroExterno, categoriaActiva, limpiarFiltroExterno]);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={recetasOrdenadas}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListHeaderComponent={
          <RecetasHeader
            theme={theme}
            masBarata={masBarata}
            promedio={promedio}
            masRapida={masRapida}
            statsMundo={statsMundo}
            destacadas={destacadas}
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            categoriaActiva={categoriaActiva}
            setCategoriaActiva={handleSetCategoria}
            regionActiva={regionActiva}
            setRegionActiva={setRegionActiva}
            orden={orden}
            setOrden={setOrden}
            quickFilter={quickFilter}
            setQuickFilter={setQuickFilter}
            filtroExterno={filtroExterno}
            limpiarFiltroExterno={limpiarFiltroExterno}
          />
        }
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={{
          padding: Spacing.xl,
          paddingTop: insets.top + 45,
          paddingBottom: 220,
        }}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={5}
        updateCellsBatchingPeriod={50}
      />
    </View>
  );
}

// ======================================================
// 🎨 ESTILOS
// ======================================================

const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: { flex: 1 },

    header: { marginBottom: 20 },
    eyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
    title: { fontSize: 32, fontWeight: '900', marginTop: 3 },
    subtitle: { fontSize: 13, fontWeight: '700', marginTop: 6 },

    // Hero Mundo
    worldHero: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 14,
      borderRadius: 16,
      borderWidth: 1,
      marginBottom: 16,
      gap: 12,
    },
    worldHeroIcon: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
    },
    worldHeroEyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
    worldHeroTitle: { fontSize: 18, fontWeight: '900', marginTop: 2 },
    worldHeroSub: { fontSize: 12, fontWeight: '600', marginTop: 3 },

    // Destacadas
    featuredSection: { marginBottom: 20 },
    featuredHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    featuredSectionTitle: { fontSize: 14, fontWeight: '800' },
    featuredLink: { flexDirection: 'row', alignItems: 'center', gap: 2 },
    featuredLinkText: { fontSize: 12, fontWeight: '800' },

    featuredCard: {
      width: 220,
      height: 160,
      borderRadius: 16,
      overflow: 'hidden',
      borderWidth: 1,
    },
    featuredImage: {
      width: '100%',
      height: '100%',
      backgroundColor: theme.inputBg,
    },
 featuredGradient: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '75%',
},
    featuredBadge: {
      position: 'absolute',
      top: 10,
      left: 10,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: theme.accent,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 999,
    },
    featuredBadgeText: {
      color: theme.primaryText,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    featuredFlag: {
      position: 'absolute',
      top: 10,
      right: 10,
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: 'rgba(0,0,0,0.55)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    featuredFlagText: { fontSize: 16 },
    featuredInfo: {
      position: 'absolute',
      bottom: 10,
      left: 12,
      right: 12,
    },
    featuredTitle: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '900',
      lineHeight: 18,
    },
    featuredMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginTop: 4,
    },
    featuredMetaText: {
      color: 'rgba(255,255,255,0.9)',
      fontSize: 11,
      fontWeight: '700',
    },
    featuredMetaDot: {
      color: 'rgba(255,255,255,0.5)',
      fontSize: 11,
      fontWeight: '700',
    },

    // Stats
    statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
    statCard: {
      flex: 1,
      padding: 12,
      borderRadius: 16,
      borderWidth: 1,
      alignItems: 'center',
    },
    statLabel: {
      fontSize: 9,
      fontWeight: '900',
      marginTop: 6,
      marginBottom: 2,
      textAlign: 'center',
    },
    statValue: { fontSize: 13, fontWeight: '900', textAlign: 'center' },
    statSubLabel: { fontSize: 8, fontWeight: '700', marginTop: 2, textAlign: 'center' },

    // Search
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 14,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderWidth: 1,
      gap: 8,
      marginBottom: 12,
    },
    searchInput: { flex: 1, fontSize: 14, fontWeight: '600', padding: 0 },

    // Quick filters
    quickRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 16,
      flexWrap: 'wrap',
    },
    quickPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
    },
    quickPillText: { fontSize: 12, fontWeight: '700' },

    // Banner filtro externo
    activeFilterBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      padding: 10,
      borderRadius: 12,
      borderWidth: 1,
      marginBottom: 12,
    },
    activeFilterText: { fontSize: 12, fontWeight: '700', flex: 1 },
    activeFilterClear: { padding: 2 },

    // Categorías
    categoriesScroll: { marginBottom: 12, marginHorizontal: -Spacing.xl },
    categoriesContainer: { paddingHorizontal: Spacing.xl, gap: 8 },
    categoryPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
      borderWidth: 1,
    },
    categoryText: { fontSize: 13, fontWeight: '700' },

    // Regiones
    regionesScroll: { marginBottom: 16, marginHorizontal: -Spacing.xl },
    regionPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 14,
      borderWidth: 1,
    },
    regionFlag: { fontSize: 14 },
    regionPillText: { fontSize: 12, fontWeight: '700' },

    // Empty
    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 40,
      gap: 10,
      paddingHorizontal: 20,
    },
    emptyTitle: { fontSize: 16, fontWeight: '800', textAlign: 'center' },
    emptyText: {
      fontSize: 13,
      fontWeight: '600',
      textAlign: 'center',
      lineHeight: 19,
    },
    emptyCta: {
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 12,
      marginTop: 8,
    },
    emptyCtaText: { fontSize: 13, fontWeight: '800' },

    // Recipe card
    recipeCard: {
      width: '100%',
      borderRadius: 16,
      borderWidth: 1,
      overflow: 'hidden',
      marginBottom: 16,
    },
    recipeImage: { width: '100%', height: 200, backgroundColor: theme.inputBg },
    recipeInfo: { padding: 16 },
    recipeTitle: { fontSize: 18, fontWeight: '900', lineHeight: 22, marginBottom: 6 },

    premiumBadge: {
      position: 'absolute',
      top: 10,
      left: 10,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: theme.accent,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 999,
      zIndex: 10,
    },
    premiumBadgeText: {
      color: theme.primaryText,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.5,
    },

    flagBadge: {
      position: 'absolute',
      top: 10,
      right: 10,
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: 'rgba(0,0,0,0.55)',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10,
    },
    flagBadgeText: { fontSize: 18 },

    chefBadge: {
      position: 'absolute',
      top: 50,
      right: 10,
      backgroundColor: 'rgba(0,0,0,0.75)',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 999,
      zIndex: 10,
    },
    chefBadgeText: {
      fontSize: 10,
      fontWeight: '900',
      color: '#FCD34D',
      letterSpacing: 0.3,
    },

    recipeSubline: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 10,
      flexWrap: 'wrap',
    },
    recipeCocina: { fontSize: 12, fontWeight: '800' },
    difficultyChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 6,
      borderWidth: 1,
    },
    difficultyDot: { width: 6, height: 6, borderRadius: 3 },
    difficultyChipText: { fontSize: 10, fontWeight: '700' },

    recipeMeta: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    recipePrice: { fontSize: 16, fontWeight: '900' },
    priceContainer: { flexShrink: 1, marginRight: 8 },
    recipePricePortion: { fontSize: 11, fontWeight: '600', marginTop: 3 },
  });