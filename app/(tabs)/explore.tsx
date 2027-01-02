// app/(tabs)/explore.tsx
// ======================================================
// 📚 CATÁLOGO DE RECETAS · CHEF LUNA
// ======================================================
import React, {
  useState,
  useMemo,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput,
  FlatList,
  type ImageSourcePropType,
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
  ChefHat,
  Zap,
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
import { Image, type ImageSource } from 'expo-image';
import { aplicarPreferenciasAlimenticias } from '@/utils/preferenciasAlimenticias';
import { LinearGradient } from 'expo-linear-gradient';

// ======================================================
// 🧬 TIPOS
// ======================================================

type Dificultad = 'facil' | 'media' | 'avanzada' | 'chef';

interface Receta {
  id: string | number;
  titulo: string;
  descripcion?: string;
  cocina?: string;
  regionMundo?: string;
  paisOrigen?: string;
  categoria?: string;
  imagen?: string | ImageSourcePropType;
  tiempoMinutos: number;
  costoTotal: number;
  costoPorPorcion: number;
  porciones: number;
  esPremium?: boolean;
  nivelChef?: number;
  dificultad?: Dificultad;
  tags?: string[];
  tecnicaPrincipal?: string;
  ingredientes?: Array<string | Record<string, any>> | string;
}

interface IndexedReceta {
  receta: Receta;
  tituloNorm: string;
  tituloTokens: string[];
  tagsNorm: string;
  tagsTokens: string[];
  catNorm: string;
  catTokens: string[];
  origenNorm: string;
  origenTokens: string[];
  ingNorm: string;
  ingTokens: string[];
  descNorm: string;
  descTokens: string[];
  difNorm: string;
  textoCompletoNorm: string;
  categoriasMask: number;
  esMexicana: boolean;
}

type OrdenRecetas = 'normal' | 'barata' | 'rapida';
type QuickFilter = 'rapida' | 'economica' | 'chef' | 'mundo' | null;

interface StatsMundo {
  regiones: number;
  premium: number;
  nivelProm: string;
}

// ======================================================
// 🌍 BANDERAS
// ======================================================

const REGION_FLAG: Record<string, string> = {
  mexicana: '🇲🇽', mexico: '🇲🇽', mexicana_cocina: '🇲🇽',
  americana: '🇺🇸', estadounidense: '🇺🇸', usa: '🇺🇸',
  canadiense: '🇨🇦', argentina: '🇦🇷',
  brasileña: '🇧🇷', brasilena: '🇧🇷',
  peruana: '🇵🇪', colombiana: '🇨🇴', chilena: '🇨🇱', latina: '🌎',
  italiana: '🇮🇹', italia: '🇮🇹',
  francesa: '🇫🇷', francia: '🇫🇷',
  española: '🇪🇸', espana: '🇪🇸',
  alemana: '🇩🇪', alemania: '🇩🇪',
  britanica: '🇬🇧', inglesa: '🇬🇧',
  portuguesa: '🇵🇹', rusa: '🇷🇺',
  turca: '🇹🇷', griega: '🇬🇷', mediterranea: '🫒',
  japonesa: '🇯🇵', japon: '🇯🇵',
  china: '🇨🇳', china_cocina: '🇨🇳',
  coreana: '🇰🇷', india: '🇮🇳',
  tailandesa: '🇹🇭', tailandia: '🇹🇭',
  vietnamita: '🇻🇳', indonesia: '🇮🇩',
  filipina: '🇵🇭', pakistani: '🇵🇰', asiatica: '🌏',
  libanesa: '🇱🇧', israeli: '🇮🇱', arabe: '🇸🇦',
  persa: '🇮🇷', irani: '🇮🇷', marroqui: '🇲🇦', medio_oriente: '🧆',
};

// ======================================================
// 🛠 UTILIDADES
// ======================================================

const normalizarClave = (valor: unknown): string =>
  String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');

const normalizarTexto = (valor: unknown): string =>
  String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const normalizarTokens = (valor: unknown): string[] =>
  normalizarTexto(valor)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

// Búsqueda: coincidencia por token, plural y prefijo largo
const tokenCoincide = (a: string, b: string): boolean => {
  if (!a || !b) return false;
  if (a === b) return true;

  const strip = (t: string): string => {
    if (t.endsWith('ces') || t.endsWith('nes') || t.endsWith('res')) {
      return t.slice(0, -2);
    }
    if (t.endsWith('es')) return t.slice(0, -2);
    if (t.endsWith('s')) return t.slice(0, -1);
    return t;
  };

  if (strip(a) === strip(b)) return true;

  if (a.length >= 4 && b.length >= 4) {
    if (a.startsWith(b) || b.startsWith(a)) return true;
  }
  return false;
};

// Categorías: coincidencia estricta, sin includes de palabras cortas
const tokenExactOrPlural = (token: string, aliasToken: string): boolean => {
  if (token === aliasToken) return true;
  if (aliasToken.length <= 3) {
    return token === `${aliasToken}s` || token === `${aliasToken}es`;
  }
  if (token === `${aliasToken}s` || token === `${aliasToken}es`) return true;
  if (aliasToken.endsWith('s') && token === aliasToken.slice(0, -1)) return true;
  if (aliasToken.endsWith('es') && token === aliasToken.slice(0, -2)) return true;
  return false;
};

const variantesToken = (token: string): string[] => {
  const set = new Set<string>();
  const add = (t: string) => {
    if (t) set.add(t);
  };
  add(token);
  if (token.endsWith('ces')) add(token.slice(0, -2) + 'z');
  if (token.endsWith('es')) add(token.slice(0, -2));
  if (token.endsWith('s')) add(token.slice(0, -1));
  add(`${token}s`);
  add(`${token}es`);
  return Array.from(set);
};

const esRecetaMexicana = (receta: Receta): boolean => {
  const origenes = [receta.paisOrigen, receta.regionMundo, receta.cocina].map(
    normalizarClave,
  );
  return origenes.some((o) => ['mexicana', 'mexico', 'mexican'].includes(o));
};

const obtenerBanderaReceta = (receta: Receta): string | null => {
  for (const raw of [receta.cocina, receta.regionMundo, receta.paisOrigen]) {
    const key = normalizarClave(raw);
    if (REGION_FLAG[key]) return REGION_FLAG[key];
  }
  return null;
};

const getImageSource = (imagen: Receta['imagen']): ImageSource | undefined => {
  if (!imagen) return undefined;
  if (typeof imagen === 'string') return { uri: imagen };
  return imagen as unknown as ImageSource;
};

const extraerTextoIngredientes = (receta: Receta): string => {
  const raw = receta.ingredientes;
  if (!raw) return '';
  if (typeof raw === 'string') return raw;
  if (Array.isArray(raw)) {
    return raw
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') {
          return [item.nombre, item.name, item.producto, item.titulo]
            .filter(Boolean)
            .join(' ');
        }
        return '';
      })
      .join(' ');
  }
  return '';
};

// ======================================================
// 🗂 CATEGORÍAS · BITMASK + TOKENS EXACTOS
// ======================================================

const CATEGORIA_BITS = {
  Desayunos: 1 << 0,
  Comidas: 1 << 1,
  Bebidas: 1 << 2,
  Ensaladas: 1 << 3,
  Postres: 1 << 4,
  Snacks: 1 << 5,
  Vegetarianos: 1 << 6,
} as const;

type CategoriaKey = keyof typeof CATEGORIA_BITS;

const CATEGORIAS_ESPECIALES = ['Todas', 'Mexicana', 'Mundo', 'Premium'] as const;

const CATEGORIAS_KEYS: readonly string[] = [
  ...CATEGORIAS_ESPECIALES,
  'Desayunos',
  'Comidas',
  'Bebidas',
  'Ensaladas',
  'Postres',
  'Snacks',
  'Vegetarianos',
];

const ESPECIALES_SET = new Set<string>(CATEGORIAS_ESPECIALES);

const CATEGORIA_ALIASES_RAW: Record<CategoriaKey, string[]> = {
  Desayunos: [
    'desayuno', 'desayunos', 'breakfast', 'huevo', 'huevos', 'chilaquil',
    'chilaquiles', 'mollete', 'molletes', 'tamal', 'tamales', 'ranchero',
    'enfrijolada', 'enfrijoladas', 'hotcake', 'hotcakes', 'avena', 'omelette',
    'omelet', 'fruta', 'yogurt', 'pan dulce',
  ],
  Comidas: [
    'comida', 'comidas', 'plato fuerte', 'platos fuertes', 'almuerzo', 'cena',
    'principal', 'guisado', 'guisados', 'tinga', 'birria', 'aguachile', 'taco',
    'tacos', 'caldo', 'caldos', 'pozole', 'sopa', 'sopas', 'crema',
    'quesadilla', 'quesadillas', 'mole', 'cochinita', 'carnita', 'carnitas',
    'barbacoa', 'burrito', 'burritos', 'tostada', 'tostadas', 'pasta',
    'lasagna', 'quiche', 'huitlacoche', 'arroz', 'pollo', 'carne', 'pescado',
    'milanesa', 'milanesas', 'enchilada', 'enchiladas', 'fajita', 'fajitas',
    'risotto', 'curry', 'ramen', 'pad thai', 'albondiga', 'albondigas',
    'chile relleno', 'chiles rellenos', 'entomatada', 'entomatadas', 'tlayuda',
    'tlayudas', 'pambazo', 'pambazos', 'picadillo',
  ],
  Bebidas: [
    'bebida', 'bebidas', 'agua fresca', 'aguas frescas', 'agua-fresca',
    'licuado', 'licuados', 'cafe', 'horchata', 'limonada', 'jugo', 'jugos',
    'te helado', 'te-helado', 'te', 'smoothie', 'coctel', 'cocteles', 'refresco',
    'batido', 'malteada', 'ponche', 'atole', 'champurrado',
  ],
  Ensaladas: [
    'ensalada', 'ensaladas', 'aguacate relleno', 'aguacate-relleno', 'cesar',
    'griega',
  ],
  Postres: [
    'postre', 'postres', 'flan', 'pastel', 'pasteles', 'cocada', 'gelatina',
    'bunuelo', 'bunuelos', 'jericalla', 'dulce', 'dulces', 'galleta',
    'galletas', 'helado', 'helados', 'churro', 'churros', 'pay', 'tarta',
    'brownie', 'tiramisu', 'crepa', 'crepas', 'arroz con leche',
  ],
  Snacks: [
    'snack', 'snacks', 'botana', 'botanas', 'guacamole', 'alitas',
    'papas fritas', 'nachos', 'boneless', 'dedos de queso', 'antojito',
    'antojitos', 'elote', 'esquites', 'chicharron', 'totopos', 'dip',
  ],
  Vegetarianos: [
    'vegetariano', 'vegetariana', 'vegetarianos', 'vegetarianas', 'vegano',
    'vegana', 'veganos', 'veganas', 'sin carne', 'sin_carne', 'plant based',
    'plant-based', 'tofu', 'falafel', 'hummus', 'champinon', 'champinones',
    'soya', 'quinoa',
  ],
};

const SINGLE_TOKEN_MASK = new Map<string, number>();
const PHRASE_FIRST_MAP = new Map<
  string,
  Array<{ rest: string[]; bit: number }>
>();

for (const cat of Object.keys(CATEGORIA_ALIASES_RAW) as CategoriaKey[]) {
  const bit = CATEGORIA_BITS[cat];
  for (const raw of CATEGORIA_ALIASES_RAW[cat]) {
    const toks = normalizarTokens(raw);
    if (toks.length === 1) {
      for (const v of variantesToken(toks[0])) {
        SINGLE_TOKEN_MASK.set(v, (SINGLE_TOKEN_MASK.get(v) ?? 0) | bit);
      }
    } else if (toks.length > 1) {
      const first = toks[0];
      const rest = toks.slice(1);
      for (const v of variantesToken(first)) {
        const arr = PHRASE_FIRST_MAP.get(v) ?? [];
        arr.push({ rest, bit });
        PHRASE_FIRST_MAP.set(v, arr);
      }
    }
  }
}

const detectarCategoriasMask = (textoRaw: string): number => {
  const tokens = normalizarTokens(textoRaw);
  if (tokens.length === 0) return 0;

  let mask = 0;
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const single = SINGLE_TOKEN_MASK.get(tok);
    if (single) mask |= single;

    const phrases = PHRASE_FIRST_MAP.get(tok);
    if (phrases) {
      for (const ph of phrases) {
        if (i + ph.rest.length >= tokens.length) continue;
        let ok = true;
        for (let j = 0; j < ph.rest.length; j++) {
          if (!tokenExactOrPlural(tokens[i + 1 + j], ph.rest[j])) {
            ok = false;
            break;
          }
        }
        if (ok) mask |= ph.bit;
      }
    }
  }
  return mask;
};

const CARNE_TOKENS = new Set([
  'pollo', 'carne', 'res', 'cerdo', 'pescado', 'atun', 'camaron', 'birria',
  'tinga', 'barbacoa', 'cochinita', 'carnita', 'carnitas', 'chicharron',
  'jamon', 'tocino', 'bistec', 'arrachera', 'chorizo', 'salchicha', 'pavo',
  'cordero', 'marisco', 'mariscos', 'pulpo', 'calamar', 'costilla', 'tasajo',
  'cecina', 'longaniza', 'suadero', 'tripa', 'pastor', 'adobada', 'picadillo',
  'entomatada', 'milanesa',
]);

const buildIndexedReceta = (receta: Receta): IndexedReceta => {
  const tituloNorm = normalizarTexto(receta.titulo ?? '');
  const tagsRaw = (receta.tags ?? []).join(' ');
  const tagsNorm = normalizarTexto(tagsRaw);
  const catNorm = normalizarTexto(receta.categoria ?? '');
  const origenNorm = normalizarTexto(
    `${receta.cocina ?? ''} ${receta.regionMundo ?? ''} ${receta.paisOrigen ?? ''}`,
  );
  const ingNorm = normalizarTexto(extraerTextoIngredientes(receta));
  const descNorm = normalizarTexto(
    `${receta.descripcion ?? ''} ${receta.tecnicaPrincipal ?? ''}`,
  );
  const difNorm = normalizarTexto(receta.dificultad ?? '');

  const textoCompletoNorm = [
    tituloNorm,
    tagsNorm,
    catNorm,
    origenNorm,
    ingNorm,
    descNorm,
    difNorm,
  ]
    .filter(Boolean)
    .join(' ');

  let categoriasMask = detectarCategoriasMask(
    `${receta.categoria ?? ''} ${tagsRaw}`,
  );

  if (categoriasMask === 0) {
    categoriasMask = detectarCategoriasMask(receta.titulo ?? '');
  }

  if ((categoriasMask & CATEGORIA_BITS.Vegetarianos) === 0) {
    const vegTitulo = detectarCategoriasMask(
      `${receta.categoria ?? ''} ${receta.titulo ?? ''}`,
    );
    if ((vegTitulo & CATEGORIA_BITS.Vegetarianos) !== 0) {
      categoriasMask |= CATEGORIA_BITS.Vegetarianos;
    }
  }

  if ((categoriasMask & CATEGORIA_BITS.Vegetarianos) !== 0) {
    const tituloTokens = normalizarTokens(receta.titulo ?? '');
    if (tituloTokens.some((t) => CARNE_TOKENS.has(t))) {
      categoriasMask &= ~CATEGORIA_BITS.Vegetarianos;
    }
  }

  return {
    receta,
    tituloNorm,
    tituloTokens: normalizarTokens(tituloNorm),
    tagsNorm,
    tagsTokens: normalizarTokens(tagsNorm),
    catNorm,
    catTokens: normalizarTokens(catNorm),
    origenNorm,
    origenTokens: normalizarTokens(origenNorm),
    ingNorm,
    ingTokens: normalizarTokens(ingNorm),
    descNorm,
    descTokens: normalizarTokens(descNorm),
    difNorm,
    textoCompletoNorm,
    categoriasMask,
    esMexicana: esRecetaMexicana(receta),
  };
};

// ======================================================
// 🎨 DIFICULTAD
// ======================================================

const DIFICULTAD_META: Record<Dificultad, { label: string; color: string }> = {
  facil: { label: 'Fácil', color: '#22c55e' },
  media: { label: 'Media', color: '#f59e0b' },
  avanzada: { label: 'Avanzada', color: '#f97316' },
  chef: { label: 'Chef', color: '#ef4444' },
};

// ======================================================
// 🌍 REGIONES
// ======================================================

interface RegionChip {
  key: string;
  label: string;
  flag: string;
  regions: string[] | null;
}

const REGIONES_MUNDO: readonly RegionChip[] = [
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
// 🔍 BÚSQUEDA
// ======================================================

const evaluarCampo = (
  texto: string,
  tokens: string[],
  peso: number,
  qt: string,
): number => {
  if (!texto) return 0;
  if (tokens.includes(qt)) return peso * 1.2;
  for (const t of tokens) {
    if (tokenCoincide(t, qt)) return peso;
  }
  if (qt.length >= 3 && texto.includes(qt)) return peso * 0.7;
  return 0;
};

const puntuarIndexed = (
  it: IndexedReceta,
  qTokens: string[],
  qNorm: string,
): number => {
  if (qTokens.length === 0) return 1;

  let total = 0;
  let encontrados = 0;

  for (const qt of qTokens) {
    let mejor = 0;
    mejor = Math.max(mejor, evaluarCampo(it.tituloNorm, it.tituloTokens, 10, qt));
    mejor = Math.max(mejor, evaluarCampo(it.tagsNorm, it.tagsTokens, 6, qt));
    mejor = Math.max(mejor, evaluarCampo(it.catNorm, it.catTokens, 5, qt));
    mejor = Math.max(mejor, evaluarCampo(it.origenNorm, it.origenTokens, 5, qt));
    mejor = Math.max(mejor, evaluarCampo(it.ingNorm, it.ingTokens, 4, qt));
    mejor = Math.max(mejor, evaluarCampo(it.descNorm, it.descTokens, 3, qt));
    mejor = Math.max(mejor, evaluarCampo(it.difNorm, [], 2, qt));

    if (mejor > 0) {
      encontrados++;
      total += mejor;
    }
  }

  if (encontrados < qTokens.length) return 0;
  if (it.tituloNorm.includes(qNorm)) total += 15;
  return total;
};

// ======================================================
// 🃏 CARDS
// ======================================================

interface FeaturedCardProps {
  receta: Receta;
  theme: ThemeColors;
  styles: ReturnType<typeof createStyles>;
}

const FeaturedCard = React.memo(
  ({ receta, theme, styles }: FeaturedCardProps) => {
    const scale = useSharedValue(1);
    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));
    const flag = obtenerBanderaReceta(receta);

    return (
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          activeOpacity={1}
          accessibilityRole="button"
          accessibilityLabel={`Ver receta: ${receta.titulo}`}
          onPressIn={() => {
            scale.value = withSpring(0.96, { damping: 15, stiffness: 200 });
          }}
          onPressOut={() => {
            scale.value = withSpring(1, { damping: 15, stiffness: 200 });
          }}
          onPress={() =>
            router.push({
              pathname: '/receta/[id]',
              params: { id: String(receta.id) },
            })
          }
          style={[
            styles.featuredCard,
            { backgroundColor: theme.card, borderColor: theme.cardBorder },
          ]}
        >
          <Image
            source={getImageSource(receta.imagen)}
            style={styles.featuredImage}
            cachePolicy="memory-disk"
            transition={120}
            contentFit="cover"
            recyclingKey={`featured-${receta.id}`}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.85)']}
            locations={[0.25, 1]}
            style={styles.featuredGradient}
          />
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
  },
);

interface RecipeCardProps {
  receta: Receta;
  theme: ThemeColors;
  styles: ReturnType<typeof createStyles>;
}

const RecipeCard = React.memo(({ receta, theme, styles }: RecipeCardProps) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const flag = obtenerBanderaReceta(receta);
  const esMundo =
    !!receta.esPremium && !!receta.regionMundo && !esRecetaMexicana(receta);

  const nivel = typeof receta.nivelChef === 'number' ? receta.nivelChef : null;
  const difMeta = receta.dificultad ? DIFICULTAD_META[receta.dificultad] : null;

  return (
    <Animated.View style={[{ width: '100%' }, animatedStyle]}>
      <TouchableOpacity
        activeOpacity={1}
        accessibilityRole="button"
        accessibilityLabel={`Ver receta: ${receta.titulo}`}
        onPressIn={() => {
          scale.value = withSpring(0.97, { damping: 15, stiffness: 200 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 15, stiffness: 200 });
        }}
        onPress={() =>
          router.push({
            pathname: '/receta/[id]',
            params: { id: String(receta.id) },
          })
        }
        style={[
          styles.recipeCard,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <Image
          source={getImageSource(receta.imagen)}
          style={styles.recipeImage}
          cachePolicy="memory-disk"
          transition={120}
          contentFit="cover"
          recyclingKey={String(receta.id)}
        />

        {receta.esPremium && (
          <View style={[styles.premiumBadge, { backgroundColor: theme.accent }]}>
            <Crown size={11} color={theme.primaryText} strokeWidth={2.5} />
            <AppText style={[styles.premiumBadgeText, { color: theme.primaryText }]}>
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
            style={[styles.recipeTitle, { color: theme.text }]}
            numberOfLines={2}
          >
            {receta.titulo}
          </AppText>

          {(receta.cocina || difMeta || nivel !== null) && (
            <View style={styles.recipeSubline}>
              {receta.cocina && (
                <AppText style={[styles.recipeCocina, { color: theme.accent }]}>
                  {receta.cocina.charAt(0).toUpperCase() + receta.cocina.slice(1)}
                </AppText>
              )}

              {difMeta && (
                <View
                  style={[
                    styles.difficultyChip,
                    { borderColor: difMeta.color + '88' },
                  ]}
                >
                  <View
                    style={[
                      styles.difficultyDot,
                      { backgroundColor: difMeta.color },
                    ]}
                  />
                  <AppText
                    style={[styles.difficultyChipText, { color: difMeta.color }]}
                  >
                    {difMeta.label}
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
                  <AppText
                    style={[styles.difficultyChipText, { color: theme.accent }]}
                  >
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
              <AppText style={[styles.recipePricePortion, { color: theme.textMuted }]}>
                {formatearPrecio(receta.costoPorPorcion)} por porción
              </AppText>
            </View>

            <View style={styles.metaRight}>
              <View style={styles.metaRightItem}>
                <Clock size={14} color={theme.textMuted} strokeWidth={2.5} />
                <AppText style={[styles.metaRightText, { color: theme.textMuted }]}>
                  {formatearTiempo(receta.tiempoMinutos)}
                </AppText>
              </View>
              <View style={styles.metaRightItem}>
                <Users size={14} color={theme.textMuted} strokeWidth={2.5} />
                <AppText style={[styles.metaRightText, { color: theme.textMuted }]}>
                  {receta.porciones} pers.
                </AppText>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
});

// ======================================================
// 🧩 SUBCOMPONENTES MEMOIZADOS
// ======================================================

type Styles = ReturnType<typeof createStyles>;

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subLabel?: string;
  active?: boolean;
  onPress?: () => void;
  theme: ThemeColors;
  styles: Styles;
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  label,
  value,
  subLabel,
  active,
  onPress,
  theme,
  styles,
}) => {
  const Container: any = onPress ? TouchableOpacity : View;
  return (
    <Container
      activeOpacity={onPress ? 0.8 : undefined}
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={onPress ? { selected: !!active } : undefined}
      style={[
        styles.statCard,
        { backgroundColor: theme.card, borderColor: theme.cardBorder },
        active && { borderColor: theme.accent, borderWidth: 2 },
      ]}
    >
      {icon}
      <AppText style={[styles.statLabel, { color: theme.textMuted }]}>
        {label}
      </AppText>
      <AppText style={[styles.statValue, { color: theme.text }]} numberOfLines={1}>
        {value}
      </AppText>
      {subLabel && (
        <AppText style={[styles.statSubLabel, { color: theme.textMuted }]}>
          {subLabel}
        </AppText>
      )}
    </Container>
  );
};

interface StatsRowProps {
  theme: ThemeColors;
  styles: Styles;
  masBarata: Receta | null;
  promedio: number;
  masRapida: Receta | null;
  orden: OrdenRecetas;
  onToggleOrden: (o: OrdenRecetas) => void;
}

const StatsRow = React.memo(
  ({
    theme,
    styles,
    masBarata,
    promedio,
    masRapida,
    orden,
    onToggleOrden,
  }: StatsRowProps) => (
    <View style={styles.statsRow}>
      <StatCard
        icon={<Banknote size={20} color={theme.success} strokeWidth={2.5} />}
        label="MÁS BARATA"
        value={masBarata ? formatearPrecio(masBarata.costoTotal) : '—'}
        active={orden === 'barata'}
        onPress={() => onToggleOrden('barata')}
        theme={theme}
        styles={styles}
      />
      <StatCard
        icon={<TrendingUp size={20} color={theme.accent} strokeWidth={2.5} />}
        label="PROMEDIO"
        value={promedio > 0 ? formatearPrecio(promedio) : '—'}
        subLabel="por receta"
        theme={theme}
        styles={styles}
      />
      <StatCard
        icon={<Clock size={20} color={theme.accent} strokeWidth={2.5} />}
        label="MÁS RÁPIDA"
        value={masRapida ? formatearTiempo(masRapida.tiempoMinutos) : '—'}
        active={orden === 'rapida'}
        onPress={() => onToggleOrden('rapida')}
        theme={theme}
        styles={styles}
      />
    </View>
  ),
);

interface StatsMundoRowProps {
  theme: ThemeColors;
  styles: Styles;
  statsMundo: StatsMundo;
}

const StatsMundoRow = React.memo(
  ({ theme, styles, statsMundo }: StatsMundoRowProps) => (
    <View style={styles.statsRow}>
      <StatCard
        icon={<Globe size={20} color={theme.accent} strokeWidth={2.5} />}
        label="REGIONES"
        value={String(statsMundo.regiones)}
        subLabel="del mundo"
        theme={theme}
        styles={styles}
      />
      <StatCard
        icon={<Crown size={20} color={theme.accent} strokeWidth={2.5} />}
        label="PREMIUM"
        value={String(statsMundo.premium)}
        subLabel="recetas"
        theme={theme}
        styles={styles}
      />
      <StatCard
        icon={<ChefHat size={20} color={theme.accent} strokeWidth={2.5} />}
        label="NIVEL"
        value={statsMundo.nivelProm}
        subLabel="chef prom."
        theme={theme}
        styles={styles}
      />
    </View>
  ),
);

interface WorldHeroCardProps {
  theme: ThemeColors;
  styles: Styles;
  onPress: () => void;
}

const WorldHeroCard = React.memo(
  ({ theme, styles, onPress }: WorldHeroCardProps) => (
    <View style={{ marginBottom: 16 }}>
      <TouchableOpacity
        activeOpacity={0.9}
        accessibilityRole="button"
        accessibilityLabel="Explorar cocina del mundo"
        onPress={onPress}
        style={[
          styles.worldHero,
          { backgroundColor: theme.card, borderColor: theme.cardBorder },
        ]}
      >
        <View
          style={[styles.worldHeroIcon, { backgroundColor: theme.accent + '20' }]}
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
  ),
);

interface FeaturedSectionProps {
  theme: ThemeColors;
  styles: Styles;
  destacadas: Receta[];
  onVerTodas: () => void;
}

const FeaturedSection = React.memo(
  ({ theme, styles, destacadas, onVerTodas }: FeaturedSectionProps) => {
    if (destacadas.length === 0) return null;
    return (
      <View style={styles.featuredSection}>
        <View style={styles.featuredHeader}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Flame size={14} color={theme.accent} strokeWidth={2.5} />
            <AppText style={[styles.featuredSectionTitle, { color: theme.text }]}>
              Lo mejor de la cocina mexicana
            </AppText>
          </View>
          <TouchableOpacity
            onPress={onVerTodas}
            style={styles.featuredLink}
            accessibilityRole="button"
            accessibilityLabel="Ver todas las recetas mexicanas"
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
          initialNumToRender={2}
          maxToRenderPerBatch={2}
          windowSize={3}
          renderItem={({ item }) => (
            <FeaturedCard receta={item} theme={theme} styles={styles} />
          )}
        />
      </View>
    );
  },
);

interface QuickFilterPillProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onPress: () => void;
  theme: ThemeColors;
  styles: Styles;
}

const QuickFilterPill: React.FC<QuickFilterPillProps> = ({
  icon,
  label,
  active,
  onPress,
  theme,
  styles,
}) => (
  <TouchableOpacity
    accessibilityRole="button"
    accessibilityState={{ selected: active }}
    accessibilityLabel={`Filtro ${label}`}
    onPress={onPress}
    style={[
      styles.quickPill,
      { backgroundColor: theme.card, borderColor: theme.cardBorder },
      active && { backgroundColor: theme.accent, borderColor: theme.accent },
    ]}
  >
    {icon}
    <AppText
      style={[
        styles.quickPillText,
        { color: active ? theme.primaryText : theme.textMuted },
        active && { fontWeight: '900' },
      ]}
    >
      {label}
    </AppText>
  </TouchableOpacity>
);

interface QuickFiltersRowProps {
  theme: ThemeColors;
  styles: Styles;
  quickFilter: QuickFilter;
  onToggle: (q: QuickFilter) => void;
}

const QuickFiltersRow = React.memo(
  ({ theme, styles, quickFilter, onToggle }: QuickFiltersRowProps) => (
    <View style={styles.quickRow}>
      <QuickFilterPill
        icon={
          <Zap
            size={12}
            color={quickFilter === 'rapida' ? theme.primaryText : theme.accent}
            strokeWidth={2.5}
          />
        }
        label="Rápida"
        active={quickFilter === 'rapida'}
        onPress={() => onToggle('rapida')}
        theme={theme}
        styles={styles}
      />
      <QuickFilterPill
        icon={
          <Banknote
            size={12}
            color={quickFilter === 'economica' ? theme.primaryText : theme.success}
            strokeWidth={2.5}
          />
        }
        label="Económica"
        active={quickFilter === 'economica'}
        onPress={() => onToggle('economica')}
        theme={theme}
        styles={styles}
      />
      <QuickFilterPill
        icon={
          <ChefHat
            size={12}
            color={quickFilter === 'chef' ? theme.primaryText : theme.accent}
            strokeWidth={2.5}
          />
        }
        label="Chef"
        active={quickFilter === 'chef'}
        onPress={() => onToggle('chef')}
        theme={theme}
        styles={styles}
      />
      <QuickFilterPill
        icon={
          <Globe
            size={12}
            color={quickFilter === 'mundo' ? theme.primaryText : theme.accent}
            strokeWidth={2.5}
          />
        }
        label="Mundo"
        active={quickFilter === 'mundo'}
        onPress={() => onToggle('mundo')}
        theme={theme}
        styles={styles}
      />
    </View>
  ),
);

interface CategoryPillProps {
  label: string;
  active: boolean;
  highlight?: boolean;
  icon?: React.ReactNode;
  onPress: () => void;
  theme: ThemeColors;
  styles: Styles;
}

const CategoryPill: React.FC<CategoryPillProps> = ({
  label,
  active,
  highlight,
  icon,
  onPress,
  theme,
  styles,
}) => (
  <TouchableOpacity
    accessibilityRole="button"
    accessibilityState={{ selected: active }}
    accessibilityLabel={`Categoría ${label}`}
    onPress={onPress}
    style={[
      styles.categoryPill,
      { backgroundColor: theme.card, borderColor: theme.cardBorder },
      highlight && !active && { borderColor: theme.accent + '55' },
      active && { backgroundColor: theme.accent, borderColor: theme.accent },
    ]}
  >
    {icon}
    <AppText
      style={[
        styles.categoryText,
        { color: highlight && !active ? theme.accent : theme.textMuted },
        highlight && !active && { fontWeight: '800' },
        active && { color: theme.primaryText, fontWeight: '900' },
      ]}
    >
      {label}
    </AppText>
  </TouchableOpacity>
);

interface CategoriesBarProps {
  theme: ThemeColors;
  styles: Styles;
  categoriaActiva: string;
  onSelect: (c: string) => void;
  listRef: React.RefObject<FlatList<string> | null>;
}

const CategoriesBar = React.memo(
  ({ theme, styles, categoriaActiva, onSelect, listRef }: CategoriesBarProps) => {
    const renderCat = useCallback(
      ({ item: cat }: { item: string }) => {
        const activa = categoriaActiva === cat;
        const esMundo = cat === 'Mundo';
        const esPremium = cat === 'Premium';
        return (
          <CategoryPill
            label={cat}
            active={activa}
            highlight={esMundo || esPremium}
            icon={
              esPremium ? (
                <Crown
                  size={11}
                  color={activa ? theme.primaryText : theme.accent}
                  strokeWidth={2.5}
                />
              ) : esMundo ? (
                <Globe
                  size={11}
                  color={activa ? theme.primaryText : theme.accent}
                  strokeWidth={2.5}
                />
              ) : undefined
            }
            onPress={() => onSelect(cat)}
            theme={theme}
            styles={styles}
          />
        );
      },
      [categoriaActiva, onSelect, theme, styles],
    );

    const handleScrollToIndexFailed = useCallback(
      (info: {
        index: number;
        highestMeasuredFrameIndex: number;
        averageItemLength: number;
      }) => {
        setTimeout(() => {
          listRef.current?.scrollToOffset({
            offset: info.averageItemLength * info.index,
            animated: true,
          });
        }, 150);
      },
      [listRef],
    );

    return (
      <FlatList
        ref={listRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        data={CATEGORIAS_KEYS as string[]}
        keyExtractor={(item) => item}
        style={styles.categoriesScroll}
        contentContainerStyle={styles.categoriesContainer}
        onScrollToIndexFailed={handleScrollToIndexFailed}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={3}
        renderItem={renderCat}
      />
    );
  },
);

interface RegionsBarProps {
  theme: ThemeColors;
  styles: Styles;
  regionActiva: string;
  onSelectRegion: (r: string) => void;
}

const RegionsBar = React.memo(
  ({ theme, styles, regionActiva, onSelectRegion }: RegionsBarProps) => (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={REGIONES_MUNDO as RegionChip[]}
      keyExtractor={(r) => r.key}
      style={styles.regionesScroll}
      contentContainerStyle={styles.categoriesContainer}
      renderItem={({ item: reg }) => {
        const activa = regionActiva === reg.key;
        return (
          <TouchableOpacity
            onPress={() => onSelectRegion(reg.key)}
            accessibilityRole="button"
            accessibilityState={{ selected: activa }}
            accessibilityLabel={`Región ${reg.label}`}
            style={[
              styles.regionPill,
              { backgroundColor: theme.card, borderColor: theme.cardBorder },
              activa && {
                backgroundColor: theme.accent,
                borderColor: theme.accent,
              },
            ]}
          >
            <AppText style={styles.regionFlag}>{reg.flag}</AppText>
            <AppText
              style={[
                styles.regionPillText,
                { color: activa ? theme.primaryText : theme.textMuted },
                activa && { fontWeight: '900' },
              ]}
            >
              {reg.label}
            </AppText>
          </TouchableOpacity>
        );
      }}
    />
  ),
);

// ======================================================
// 📌 HEADER
// ======================================================

interface HeaderProps {
  theme: ThemeColors;
  styles: Styles;
  masBarata: Receta | null;
  promedio: number;
  masRapida: Receta | null;
  statsMundo: StatsMundo | null;
  destacadas: Receta[];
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
  totalResultados: number;
}

const RecetasHeader = React.memo(
  ({
    theme,
    styles,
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
    totalResultados,
  }: HeaderProps) => {
    const categoriesRef = useRef<FlatList<string> | null>(null);
    const [searchFocused, setSearchFocused] = useState(false);

    useEffect(() => {
      const idx = CATEGORIAS_KEYS.indexOf(categoriaActiva);
      if (idx < 0) return;
      const t = setTimeout(() => {
        categoriesRef.current?.scrollToIndex({
          index: idx,
          animated: true,
          viewPosition: 0.3,
        });
      }, 120);
      return () => clearTimeout(t);
    }, [categoriaActiva]);

    const modoMundo = categoriaActiva === 'Mundo';

    const onToggleOrden = useCallback(
      (nuevo: OrdenRecetas) => setOrden(orden === nuevo ? 'normal' : nuevo),
      [orden, setOrden],
    );

    const onToggleQuick = useCallback(
      (q: QuickFilter) => setQuickFilter(quickFilter === q ? null : q),
      [quickFilter, setQuickFilter],
    );

    const onWorldPress = useCallback(() => {
      setCategoriaActiva('Mundo');
      setRegionActiva('all');
      setQuickFilter(null);
      setBusqueda('');
    }, [setCategoriaActiva, setRegionActiva, setQuickFilter, setBusqueda]);

    const onVerTodasMexicanas = useCallback(() => {
      setCategoriaActiva('Mexicana');
      setRegionActiva('all');
      setQuickFilter(null);
      setBusqueda('');
    }, [setCategoriaActiva, setRegionActiva, setQuickFilter, setBusqueda]);

    const onBackFromMundo = useCallback(() => {
      setCategoriaActiva('Todas');
      setRegionActiva('all');
      setQuickFilter(null);
      setBusqueda('');
    }, [setCategoriaActiva, setRegionActiva, setQuickFilter, setBusqueda]);

    const onSelectRegion = useCallback(
      (r: string) => setRegionActiva(r),
      [setRegionActiva],
    );

    const mostrarDestacadas =
      categoriaActiva === 'Todas' &&
      busqueda.trim() === '' &&
      destacadas.length > 0;

    const mostrarContador =
      busqueda.trim() !== '' || quickFilter !== null || filtroExterno !== null;

    return (
      <View style={{ width: '100%' }}>
        {/* Título */}
        <View style={styles.header}>
          <AppText style={[styles.eyebrow, { color: theme.accent }]}>
            CATÁLOGO
          </AppText>
          <AppText style={[styles.title, { color: theme.text }]}>Recetas</AppText>
          <AppText style={[styles.subtitle, { color: theme.textMuted }]}>
            Encuentra la receta perfecta para hoy
          </AppText>
        </View>

        {/* Volver (modo Mundo) */}
        {modoMundo && (
          <TouchableOpacity
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Volver a Recetas"
            onPress={onBackFromMundo}
            style={[
              styles.backButton,
              { borderColor: theme.accent + '66', backgroundColor: theme.card },
            ]}
          >
            <AppText style={{ color: theme.accent, fontSize: 20, fontWeight: '900' }}>
              ←
            </AppText>
            <AppText style={{ color: theme.accent, fontSize: 14, fontWeight: '800' }}>
              Volver a Recetas
            </AppText>
          </TouchableOpacity>
        )}

        {/* 1️⃣ STATS ARRIBA */}
        {modoMundo && statsMundo ? (
          <StatsMundoRow theme={theme} styles={styles} statsMundo={statsMundo} />
        ) : (
          <StatsRow
            theme={theme}
            styles={styles}
            masBarata={masBarata}
            promedio={promedio}
            masRapida={masRapida}
            orden={orden}
            onToggleOrden={onToggleOrden}
          />
        )}

        {/* 2️⃣ COLECCIÓN PREMIUM debajo de stats */}
        {!modoMundo && (
          <WorldHeroCard theme={theme} styles={styles} onPress={onWorldPress} />
        )}

        {/* Destacadas */}
        {mostrarDestacadas && (
          <FeaturedSection
            theme={theme}
            styles={styles}
            destacadas={destacadas}
            onVerTodas={onVerTodasMexicanas}
          />
        )}

        {/* Buscador */}
        <View
          style={[
            styles.searchContainer,
            {
              backgroundColor: theme.inputBg,
              borderColor: searchFocused ? theme.accent : theme.cardBorder,
            },
          ]}
        >
          <Search
            size={20}
            color={searchFocused ? theme.accent : theme.textMuted}
            strokeWidth={2.5}
          />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder='Busca "risotto", "frances" o "pasta"...'
            placeholderTextColor={theme.textMuted}
            value={busqueda}
            onChangeText={setBusqueda}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
            accessibilityLabel="Buscar recetas"
          />
          {busqueda.length > 0 && (
            <TouchableOpacity
              onPress={() => setBusqueda('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityRole="button"
              accessibilityLabel="Limpiar búsqueda"
            >
              <XCircle size={18} color={theme.accent} strokeWidth={2.5} />
            </TouchableOpacity>
          )}
        </View>

        {mostrarContador && (
          <View style={styles.resultCountRow}>
            <Sparkles size={12} color={theme.accent} strokeWidth={2.5} />
            <AppText style={[styles.resultCountText, { color: theme.textMuted }]}>
              {totalResultados}{' '}
              {totalResultados === 1 ? 'receta encontrada' : 'recetas encontradas'}
            </AppText>
          </View>
        )}

        {/* Quick filters */}
        <QuickFiltersRow
          theme={theme}
          styles={styles}
          quickFilter={quickFilter}
          onToggle={onToggleQuick}
        />

        {/* Banner filtro externo */}
        {filtroExterno && (
          <View
            style={[
              styles.activeFilterBanner,
              {
                backgroundColor: theme.accent + '18',
                borderColor: theme.accent + '55',
              },
            ]}
          >
            <Sparkles size={14} color={theme.accent} strokeWidth={2.5} />
            <AppText style={[styles.activeFilterText, { color: theme.accent }]}>
              {filtroExterno === 'alta-proteina'
                ? 'Mostrando recetas altas en proteína'
                : filtroExterno === 'alta-fibra'
                  ? 'Mostrando recetas altas en fibra'
                  : `Filtro: ${filtroExterno}`}
            </AppText>
            <TouchableOpacity
              onPress={limpiarFiltroExterno}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityRole="button"
              accessibilityLabel="Quitar filtro"
              style={styles.activeFilterClear}
            >
              <XCircle size={16} color={theme.accent} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>
        )}

        {/* Categorías */}
        <CategoriesBar
          theme={theme}
          styles={styles}
          categoriaActiva={categoriaActiva}
          onSelect={setCategoriaActiva}
          listRef={categoriesRef}
        />

        {/* Regiones (modo Mundo) */}
        {modoMundo && (
          <RegionsBar
            theme={theme}
            styles={styles}
            regionActiva={regionActiva}
            onSelectRegion={onSelectRegion}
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
  const _efectivoPremium = isPremium || esBeta;

  const params = useLocalSearchParams<{ filtro?: string }>();

  const [busquedaInput, setBusquedaInput] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [categoriaActiva, setCategoriaActiva] = useState<string>('Todas');
  const [regionActiva, setRegionActiva] = useState('all');
  const [orden, setOrden] = useState<OrdenRecetas>('normal');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>(null);
  const [filtroExterno, setFiltroExterno] = useState<string | null>(null);

  // Debounce búsqueda: evita filtrar en cada tecla
  useEffect(() => {
    const t = setTimeout(() => {
      setBusqueda(busquedaInput.trim());
    }, 180);
    return () => clearTimeout(t);
  }, [busquedaInput]);

  const handleSetBusqueda = useCallback((v: string) => {
    setBusquedaInput(v);
    if (v === '') setBusqueda('');
  }, []);

  useEffect(() => {
    if (params.filtro) {
      setFiltroExterno(params.filtro);
      setCategoriaActiva('Todas');
      setRegionActiva('all');
      setQuickFilter(null);
      setBusquedaInput('');
      setBusqueda('');
    }
  }, [params.filtro]);

  const handleSetCategoria = useCallback(
    (c: string) => {
      setCategoriaActiva(c);
      if (c !== 'Mundo') setRegionActiva('all');
      if (filtroExterno) {
        setFiltroExterno(null);
        router.setParams({ filtro: undefined as any });
      }
    },
    [filtroExterno],
  );

  const limpiarFiltroExterno = useCallback(() => {
    setFiltroExterno(null);
    router.setParams({ filtro: undefined as any });
  }, []);

  // ─── BASE con filtro de preferencias (sin fallback inseguro) ───
  const recetasBase = useMemo<Receta[]>(() => {
    const original = (recetasConCosto ?? []) as Receta[];
    if (!Array.isArray(original)) return [];

    try {
      const filtradas = aplicarPreferenciasAlimenticias(
        original as any,
        preferences ?? {},
      ) as unknown as Receta[];

      return Array.isArray(filtradas) ? filtradas : original;
    } catch (e) {
      console.error('[Recetas] Error aplicando preferencias:', e);
      return original;
    }
  }, [recetasConCosto, preferences]);

  const hayPreferenciasActivas = useMemo(() => {
    const p = (preferences ?? {}) as {
      vegano?: boolean;
      vegetariano?: boolean;
      sinGluten?: boolean;
      sinLacteos?: boolean;
    };
    return !!(p.vegano || p.vegetariano || p.sinGluten || p.sinLacteos);
  }, [preferences]);

  // ─── ÍNDICE precalculado ───
  const indexedBase = useMemo<IndexedReceta[]>(
    () => recetasBase.map(buildIndexedReceta),
    [recetasBase],
  );

  // ─── DESTACADAS ───
  const destacadas = useMemo<Receta[]>(
    () =>
      indexedBase
        .filter((it) => !it.receta.esPremium && it.esMexicana)
        .slice(0, 6)
        .map((it) => it.receta),
    [indexedBase],
  );

  // ─── FILTRADO ───
  const filtradasIdx = useMemo<IndexedReceta[]>(() => {
    let items = indexedBase;

    if (filtroExterno === 'alta-proteina') {
      items = items.filter((it) => {
        const t = it.textoCompletoNorm;
        return (
          t.includes('proteina') ||
          t.includes('pollo') ||
          t.includes('res') ||
          t.includes('huevo') ||
          t.includes('carne') ||
          t.includes('pescado')
        );
      });
    } else if (filtroExterno === 'alta-fibra') {
      items = items.filter((it) => {
        const t = it.textoCompletoNorm;
        return (
          t.includes('fibra') ||
          t.includes('verdura') ||
          t.includes('leguminosa') ||
          t.includes('ensalada') ||
          t.includes('vegetariano') ||
          t.includes('avena')
        );
      });
    }

    const qNorm = normalizarTexto(busqueda).trim();
    if (qNorm !== '') {
      const qTokens = normalizarTokens(qNorm);
      if (qTokens.length > 0) {
        const scored: Array<{ it: IndexedReceta; score: number }> = [];
        for (const it of items) {
          const s = puntuarIndexed(it, qTokens, qNorm);
          if (s > 0) scored.push({ it, score: s });
        }
        scored.sort((a, b) => b.score - a.score);
        items = scored.map((x) => x.it);
      } else {
        items = [];
      }
    }

    if (quickFilter === 'rapida') {
      items = items.filter((it) => it.receta.tiempoMinutos <= 30);
    } else if (quickFilter === 'economica') {
      items = items.filter((it) => it.receta.costoTotal <= 50);
    } else if (quickFilter === 'chef') {
      items = items.filter((it) => (it.receta.nivelChef ?? 0) >= 4);
    } else if (quickFilter === 'mundo') {
      items = items.filter(
        (it) => !!it.receta.regionMundo && !it.esMexicana,
      );
    }

    if (categoriaActiva === 'Mundo') {
      items = items.filter(
        (it) =>
          !!it.receta.esPremium &&
          !!it.receta.regionMundo &&
          !it.esMexicana,
      );

      if (regionActiva !== 'all') {
        const reg = REGIONES_MUNDO.find((x) => x.key === regionActiva);
        if (reg?.regions) {
          items = items.filter((it) => {
            const region = normalizarClave(it.receta.regionMundo);
            return reg.regions!.some((r) => normalizarClave(r) === region);
          });
        }
      }
      return items;
    }

    if (categoriaActiva === 'Premium') {
      items = items.filter((it) => !!it.receta.esPremium);
    } else if (categoriaActiva === 'Mexicana') {
      items = items.filter((it) => it.esMexicana);
    } else if (!ESPECIALES_SET.has(categoriaActiva)) {
      const bit = (CATEGORIA_BITS as Record<string, number>)[categoriaActiva];
      if (bit) {
        items = items.filter((it) => (it.categoriasMask & bit) !== 0);
      } else {
        items = [];
      }
    }

    return items;
  }, [
    indexedBase,
    busqueda,
    categoriaActiva,
    regionActiva,
    quickFilter,
    filtroExterno,
  ]);

  const recetasFiltradas = useMemo<Receta[]>(
    () => filtradasIdx.map((it) => it.receta),
    [filtradasIdx],
  );

  const hayBusqueda = busqueda.trim() !== '';

  // ─── ORDENACIÓN ───
  const recetasOrdenadas = useMemo<Receta[]>(() => {
    if (hayBusqueda) return recetasFiltradas;

    const indexed = filtradasIdx.map((it, index) => ({ it, index }));
    indexed.sort((a, b) => {
      if (categoriaActiva !== 'Mundo') {
        const prioA = !a.it.receta.esPremium && a.it.esMexicana ? 1 : 0;
        const prioB = !b.it.receta.esPremium && b.it.esMexicana ? 1 : 0;
        if (prioA !== prioB) return prioB - prioA;
      }

      if (orden === 'barata') {
        const diff = a.it.receta.costoTotal - b.it.receta.costoTotal;
        if (diff !== 0) return diff;
      } else if (orden === 'rapida') {
        const diff = a.it.receta.tiempoMinutos - b.it.receta.tiempoMinutos;
        if (diff !== 0) return diff;
      }

      return a.index - b.index;
    });

    return indexed.map((x) => x.it.receta);
  }, [filtradasIdx, recetasFiltradas, orden, categoriaActiva, hayBusqueda]);

  const { masBarata, promedio, masRapida } = useMemo(() => {
    if (recetasFiltradas.length === 0) {
      return { masBarata: null, promedio: 0, masRapida: null };
    }
    let barata = recetasFiltradas[0];
    let rapida = recetasFiltradas[0];
    let total = 0;
    for (const receta of recetasFiltradas) {
      total += receta.costoTotal || 0;
      if (receta.costoTotal < barata.costoTotal) barata = receta;
      if (receta.tiempoMinutos < rapida.tiempoMinutos) rapida = receta;
    }
    return {
      masBarata: barata,
      promedio: total / recetasFiltradas.length,
      masRapida: rapida,
    };
  }, [recetasFiltradas]);

  const statsMundo = useMemo<StatsMundo | null>(() => {
    if (categoriaActiva !== 'Mundo') return null;
    const regiones = new Set(
      filtradasIdx.map((it) => it.receta.regionMundo).filter(Boolean),
    ).size;
    const premium = filtradasIdx.filter((it) => it.receta.esPremium).length;
    const niveles = filtradasIdx
      .map((it) => it.receta.nivelChef)
      .filter((n): n is number => typeof n === 'number');
    const nivelProm =
      niveles.length > 0
        ? (niveles.reduce((s, n) => s + n, 0) / niveles.length).toFixed(1)
        : '—';
    return { regiones, premium, nivelProm };
  }, [categoriaActiva, filtradasIdx]);

  const renderItem = useCallback(
    ({ item }: { item: Receta }) => (
      <RecipeCard receta={item} theme={theme} styles={styles} />
    ),
    [theme, styles],
  );

  const keyExtractor = useCallback((item: Receta) => String(item.id), []);

  const renderEmpty = useCallback(() => {
    if (cargando && indexedBase.length === 0) {
      return (
        <View>
          <RecipeCardSkeleton />
          <RecipeCardSkeleton />
          <RecipeCardSkeleton />
        </View>
      );
    }

    const sinRecetasPorPreferencias =
      hayPreferenciasActivas && indexedBase.length === 0;

    if (sinRecetasPorPreferencias) {
      return (
        <Animated.View entering={FadeIn.duration(400)} style={styles.emptyState}>
          <SearchX size={40} color={theme.textMuted} strokeWidth={1.5} />
          <AppText style={[styles.emptyTitle, { color: theme.text }]}>
            Sin recetas compatibles
          </AppText>
          <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
            Tus preferencias alimenticias están filtrando todo el catálogo.
            Ajusta tus preferencias en Perfil o desactívalas para ver más
            recetas.
          </AppText>
          <TouchableOpacity
            onPress={() => router.push('/perfil' as any)}
            style={[styles.emptyCta, { backgroundColor: theme.accent }]}
            accessibilityRole="button"
            accessibilityLabel="Ir a preferencias"
          >
            <AppText style={[styles.emptyCtaText, { color: theme.primaryText }]}>
              Ir a Preferencias
            </AppText>
          </TouchableOpacity>
        </Animated.View>
      );
    }

    const hayFiltros =
      !!busqueda ||
      !!quickFilter ||
      !!filtroExterno ||
      categoriaActiva !== 'Todas';

    return (
      <Animated.View entering={FadeIn.duration(400)} style={styles.emptyState}>
        <SearchX size={40} color={theme.textMuted} strokeWidth={1.5} />
        <AppText style={[styles.emptyTitle, { color: theme.text }]}>
          Sin resultados
        </AppText>
        <AppText style={[styles.emptyText, { color: theme.textMuted }]}>
          No encontramos recetas con estos filtros. Prueba limpiar la búsqueda o
          cambiar de categoría.
        </AppText>
        {hayFiltros && (
          <TouchableOpacity
            onPress={() => {
              handleSetBusqueda('');
              setQuickFilter(null);
              setCategoriaActiva('Todas');
              setRegionActiva('all');
              if (filtroExterno) limpiarFiltroExterno();
            }}
            style={[styles.emptyCta, { backgroundColor: theme.accent }]}
            accessibilityRole="button"
            accessibilityLabel="Limpiar todos los filtros"
          >
            <AppText style={[styles.emptyCtaText, { color: theme.primaryText }]}>
              Limpiar filtros
            </AppText>
          </TouchableOpacity>
        )}
      </Animated.View>
    );
  }, [
    cargando,
    indexedBase.length,
    hayPreferenciasActivas,
    theme,
    styles,
    busqueda,
    quickFilter,
    filtroExterno,
    categoriaActiva,
    limpiarFiltroExterno,
    handleSetBusqueda,
  ]);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View
        pointerEvents="none"
        style={[
          styles.statusBarBackdrop,
          { height: insets.top, backgroundColor: theme.background },
        ]}
      />

      <FlatList
        data={recetasOrdenadas}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListHeaderComponent={
          <RecetasHeader
            theme={theme}
            styles={styles}
            masBarata={masBarata}
            promedio={promedio}
            masRapida={masRapida}
            statsMundo={statsMundo}
            destacadas={destacadas}
            busqueda={busquedaInput}
            setBusqueda={handleSetBusqueda}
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
            totalResultados={recetasOrdenadas.length}
          />
        }
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={{
          paddingHorizontal: Spacing.xl,
          paddingTop: insets.top + Spacing.xl,
          paddingBottom: insets.bottom + 150,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={4}
        maxToRenderPerBatch={4}
        windowSize={3}
        updateCellsBatchingPeriod={30}
        removeClippedSubviews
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
    statusBarBackdrop: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
    },
    header: { marginBottom: 16 },
    eyebrow: {
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 1.5,
      marginBottom: 4,
    },
    title: {
      fontSize: 32,
      fontWeight: '900',
      letterSpacing: -0.5,
      marginBottom: 4,
    },
    subtitle: { fontSize: 14, fontWeight: '500' },
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      borderWidth: 1,
      borderRadius: 14,
      paddingHorizontal: 14,
      paddingVertical: 10,
      marginBottom: 16,
    },
    statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
    statCard: {
      flex: 1,
      borderWidth: 1,
      borderRadius: 16,
      paddingVertical: 12,
      paddingHorizontal: 8,
      alignItems: 'center',
      gap: 4,
    },
    statLabel: {
      fontSize: 9,
      fontWeight: '800',
      letterSpacing: 0.8,
      textAlign: 'center',
      marginTop: 2,
    },
    statValue: { fontSize: 16, fontWeight: '900' },
    statSubLabel: {
      fontSize: 9,
      fontWeight: '600',
      textAlign: 'center',
    },
    worldHero: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      borderWidth: 1,
      borderRadius: 18,
      padding: 14,
    },
    worldHeroIcon: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
    },
    worldHeroEyebrow: {
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1,
      marginBottom: 2,
    },
    worldHeroTitle: { fontSize: 17, fontWeight: '900', marginBottom: 2 },
    worldHeroSub: { fontSize: 12, fontWeight: '500' },
    featuredSection: { marginBottom: 18 },
    featuredHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    featuredSectionTitle: { fontSize: 13, fontWeight: '800' },
    featuredLink: { flexDirection: 'row', alignItems: 'center', gap: 2 },
    featuredLinkText: { fontSize: 12, fontWeight: '800' },
    featuredCard: {
      width: 210,
      height: 135,
      borderRadius: 18,
      borderWidth: 1,
      overflow: 'hidden',
    },
    featuredImage: { width: '100%', height: '100%' },
    featuredGradient: { ...StyleSheet.absoluteFill },
    featuredFlag: {
      position: 'absolute',
      top: 10,
      left: 10,
      backgroundColor: 'rgba(0,0,0,0.55)',
      borderRadius: 10,
      paddingHorizontal: 7,
      paddingVertical: 3,
    },
    featuredFlagText: { fontSize: 14 },
    featuredInfo: {
      position: 'absolute',
      bottom: 10,
      left: 10,
      right: 10,
    },
    featuredTitle: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '900',
      marginBottom: 4,
    },
    featuredMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    featuredMetaText: {
      color: 'rgba(255,255,255,0.9)',
      fontSize: 11,
      fontWeight: '700',
    },
    featuredMetaDot: {
      color: 'rgba(255,255,255,0.6)',
      fontSize: 11,
      fontWeight: '700',
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      borderWidth: 1.5,
      borderRadius: 16,
      paddingHorizontal: 14,
      paddingVertical: 11,
      marginBottom: 10,
    },
    searchInput: {
      flex: 1,
      fontSize: 14,
      fontWeight: '600',
      padding: 0,
    },
    resultCountRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginBottom: 10,
      paddingHorizontal: 2,
    },
    resultCountText: { fontSize: 11, fontWeight: '700' },
    quickRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 12,
    },
    quickPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      borderWidth: 1,
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 7,
    },
    quickPillText: { fontSize: 12, fontWeight: '700' },
    activeFilterBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      borderWidth: 1,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 8,
      marginBottom: 12,
    },
    activeFilterText: { flex: 1, fontSize: 12, fontWeight: '700' },
    activeFilterClear: { padding: 2 },
    categoriesScroll: { marginBottom: 14 },
    categoriesContainer: { gap: 8, paddingRight: 8 },
    categoryPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      borderWidth: 1,
      borderRadius: 20,
      paddingHorizontal: 14,
      paddingVertical: 8,
    },
    categoryText: { fontSize: 13, fontWeight: '700' },
    regionesScroll: { marginBottom: 14 },
    regionPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      borderWidth: 1,
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 7,
    },
    regionFlag: { fontSize: 14 },
    regionPillText: { fontSize: 12, fontWeight: '700' },
    recipeCard: {
      borderWidth: 1,
      borderRadius: 20,
      overflow: 'hidden',
      marginBottom: 14,
    },
    recipeImage: { width: '100%', height: 160 },
    premiumBadge: {
      position: 'absolute',
      top: 10,
      right: 10,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      borderRadius: 10,
      paddingHorizontal: 8,
      paddingVertical: 4,
    },
    premiumBadgeText: {
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    flagBadge: {
      position: 'absolute',
      top: 10,
      left: 10,
      backgroundColor: 'rgba(0,0,0,0.55)',
      borderRadius: 10,
      paddingHorizontal: 7,
      paddingVertical: 3,
    },
    flagBadgeText: { fontSize: 14 },
    recipeInfo: { padding: 14 },
    recipeTitle: { fontSize: 16, fontWeight: '900', marginBottom: 6 },
    recipeSubline: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 6,
      marginBottom: 10,
    },
    recipeCocina: { fontSize: 11, fontWeight: '800' },
    difficultyChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      borderWidth: 1,
      borderRadius: 10,
      paddingHorizontal: 6,
      paddingVertical: 2,
    },
    difficultyDot: { width: 5, height: 5, borderRadius: 2.5 },
    difficultyChipText: { fontSize: 10, fontWeight: '800' },
    recipeMeta: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
    },
    priceContainer: { gap: 1 },
    recipePrice: { fontSize: 16, fontWeight: '900' },
    recipePricePortion: { fontSize: 10, fontWeight: '600' },
    metaRight: { alignItems: 'flex-end', gap: 4 },
    metaRightItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    metaRightText: { fontSize: 11, fontWeight: '700' },
    emptyState: {
      alignItems: 'center',
      paddingVertical: 40,
      paddingHorizontal: 20,
    },
    emptyTitle: {
      fontSize: 18,
      fontWeight: '900',
      marginTop: 14,
      marginBottom: 6,
    },
    emptyText: {
      fontSize: 13,
      fontWeight: '500',
      textAlign: 'center',
      lineHeight: 19,
      marginBottom: 18,
    },
    emptyCta: {
      borderRadius: 14,
      paddingHorizontal: 20,
      paddingVertical: 12,
    },
    emptyCtaText: { fontSize: 14, fontWeight: '900' },
  });