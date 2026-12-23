import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ======================================================
// 🎨 TIPOS DE TEMA
// ======================================================

export type ThemeId =
  | 'dark'
  | 'cream'
  | 'brasa'
  | 'neon'
  | 'jade'
  | 'vitral'
  | 'cyber'
  | 'aurora'
  | 'obsidiana'
    | 'kintsugi'
     | 'eclipse';

export type ThemeColors = {
  label: string;
  emoji: string;
  isDark: boolean;

  background: string;
  card: string;
  cardBorder: string;
  text: string;
  textMuted: string;
  accent: string;
  accent2: string;
  accent3: string;
  iconBg: string;
  primary: string;
  primaryText: string;
  inputBg: string;
  divider: string;

  success: string;
  successBg: string;
  danger: string;
};

// ======================================================
// 🧁 TINTS EXACTOS DE LA CAPTURA (OBSIDIANA BOUTIQUE)
// ======================================================

export const OBSIDIANA_TINTS = {
  pastelesGrandes: {
    bg: '#261C33',
    border: '#3E2E54',
    iconBg: '#382952',
    accent: '#A78BFA', // lavanda
  },
  pastelesMedianos: {
    bg: '#331C27',
    border: '#4D2B3B',
    iconBg: '#462638',
    accent: '#E86A97', // rosa vino
  },
  panDulce: {
    bg: '#2D2317',
    border: '#473723',
    iconBg: '#42311C',
    accent: '#DFA046', // ámbar dorado
  },
  ceroAzucar: {
    bg: '#172D24',
    border: '#23473A',
    iconBg: '#1F3F32',
    accent: '#4DC98B', // verde menta
  },
  postresIndividuales: {
    bg: '#162A38',
    border: '#254155',
    iconBg: '#1E3749',
    accent: '#52A9E6', // azul pizarra
  },
  otrosPostres: {
    bg: '#2B1D35',
    border: '#432B52',
    iconBg: '#3A2648',
    accent: '#A96BE2', // ciruela
  },
} as const;

export type ObsidianaTintKey = keyof typeof OBSIDIANA_TINTS;

export const OBSIDIANA_QUICK_ACTIONS = {
  inventario: { bg: '#2C2115', border: '#4A3722', iconBg: '#3B2B1A', accent: '#DDA95A' },
  nuevo:      { bg: '#2C2115', border: '#4A3722', iconBg: '#3B2B1A', accent: '#E5B85B' },
  venta:      { bg: '#2C1821', border: '#4B2837', iconBg: '#3D2030', accent: '#E25B8D' },
  entrada:    { bg: '#162A22', border: '#244538', iconBg: '#1E3B2F', accent: '#4DC98B' },
  merma:      { bg: '#2B1818', border: '#472828', iconBg: '#3A2020', accent: '#E56B62' },
} as const;

export type ObsidianaQuickActionKey = keyof typeof OBSIDIANA_QUICK_ACTIONS;

// ======================================================
// 🎨 PALETA DE TEMAS
// ======================================================

export const THEMES: Record<ThemeId, ThemeColors> = {
  // 🌙 Chef Luna (default, gratis)
  dark: {
    label: 'Chef Luna',
    emoji: '🌙',
    isDark: true,
    background: '#1D1410',
    card: '#251A14',
    cardBorder: '#493126',
    text: '#FFF3DD',
    textMuted: '#9D806B',
    accent: '#F2B35B',
    accent2: '#E88D67',
    accent3: '#9BC78A',
    iconBg: '#2A1D15',
    primary: '#F2B35B',
    primaryText: '#1D1410',
    inputBg: '#211510',
    divider: '#33231C',
    success: '#9BC78A',
    successBg: '#1D291D',
    danger: '#FF9A6A',
  },

  // ☀️ Cocina de Día (gratis)
  cream: {
    label: 'Cocina de Día',
    emoji: '☀️',
    isDark: false,
    background: '#FDF8F2',
    card: '#FFFFFF',
    cardBorder: '#E8D3BE',
    text: '#2B1D14',
    textMuted: '#7A6352',
    accent: '#C17D48',
    accent2: '#D96B52',
    accent3: '#4F7D45',
    iconBg: '#F2E4D5',
    primary: '#C17D48',
    primaryText: '#FFFFFF',
    inputBg: '#F5EDE3',
    divider: '#EDD9C3',
    success: '#4F7D45',
    successBg: '#E6F0E1',
    danger: '#C0563A',
  },

  // 🔥 Brasa (logro 10 recetas o compra $29)
  brasa: {
    label: 'Brasa',
    emoji: '🔥',
    isDark: true,
    background: '#0E0C0B',
    card: '#1A1614',
    cardBorder: '#2E2320',
    text: '#FFF1E6',
    textMuted: '#9A8578',
    accent: '#FF6B35',
    accent2: '#E63946',
    accent3: '#F4A261',
    iconBg: '#221815',
    primary: '#FF6B35',
    primaryText: '#0E0C0B',
    inputBg: '#15110F',
    divider: '#2A1F1C',
    success: '#7FD18B',
    successBg: '#122016',
    danger: '#F87171',
  },

  // 🌌 Medianoche Neón (logro 25 recetas o compra $39)
  neon: {
    label: 'Medianoche Neón',
    emoji: '🌌',
    isDark: true,
    background: '#070B14',
    card: '#101726',
    cardBorder: '#1E2A40',
    text: '#E6EDF7',
    textMuted: '#8A94A8',
    accent: '#8B5CF6',
    accent2: '#22D3EE',
    accent3: '#FACC15',
    iconBg: '#141D30',
    primary: '#8B5CF6',
    primaryText: '#FFFFFF',
    inputBg: '#0C1220',
    divider: '#1A2438',
    success: '#34D399',
    successBg: '#0E1F19',
    danger: '#F87171',
  },

  // 🌿 Cenote Jade (logro 50 recetas o compra $39)
  jade: {
    label: 'Cenote Jade',
    emoji: '🌿',
    isDark: true,
    background: '#0B1A13',
    card: '#10241A',
    cardBorder: '#1C3527',
    text: '#EAF5EE',
    textMuted: '#7E9C8B',
    accent: '#3DDC97',
    accent2: '#D9B26F',
    accent3: '#60A5FA',
    iconBg: '#122A1F',
    primary: '#3DDC97',
    primaryText: '#0B1A13',
    inputBg: '#0E2018',
    divider: '#173022',
    success: '#3DDC97',
    successBg: '#0F2A1E',
    danger: '#F87171',
  },

  // 🔮 Vitral Nocturno (compra $39)
  vitral: {
    label: 'Vitral Nocturno',
    emoji: '🔮',
    isDark: true,
    background: '#110B16',
    card: '#1E1428',
    cardBorder: '#3D2654',
    text: '#F9F1FC',
    textMuted: '#A98BB8',
    accent: '#C084FC',
    accent2: '#F472B6',
    accent3: '#FBBF24',
    iconBg: '#2A1B3B',
    primary: '#A855F7',
    primaryText: '#FFFFFF',
    inputBg: '#181020',
    divider: '#2D1F3D',
    success: '#34D399',
    successBg: '#0F2920',
    danger: '#FB7185',
  },

  // ⚡ Neón Futurista Cyber (compra $49)
  cyber: {
    label: 'Neón Futurista',
    emoji: '⚡',
    isDark: true,
    background: '#03050B',
    card: '#0A0F1E',
    cardBorder: '#1B2A4A',
    text: '#ECFEFF',
    textMuted: '#7A93B8',
    accent: '#00F5FF',
    accent2: '#FF2A85',
    accent3: '#B4FF39',
    iconBg: '#0F1A33',
    primary: '#00F5FF',
    primaryText: '#03050B',
    inputBg: '#070C18',
    divider: '#13203C',
    success: '#00E676',
    successBg: '#06261C',
    danger: '#FF3B5C',
  },

  // ✨ Aurora Boreal (compra $49)
  aurora: {
    label: 'Aurora Boreal',
    emoji: '✨',
    isDark: true,
    background: '#05101A',
    card: '#0B1B2B',
    cardBorder: '#1C3A54',
    text: '#F0FDFA',
    textMuted: '#84A9C0',
    accent: '#2DD4BF',
    accent2: '#A78BFA',
    accent3: '#FCD34D',
    iconBg: '#10283E',
    primary: '#2DD4BF',
    primaryText: '#05101A',
    inputBg: '#081522',
    divider: '#163047',
    success: '#34D399',
    successBg: '#0A2924',
    danger: '#FB7185',
  },

  // 🧁 Obsidiana Boutique (colores exactos de la captura)
  obsidiana: {
    label: 'Obsidiana Boutique',
    emoji: '🧁',
    isDark: true,

    // Base de la pantalla
    background: '#110C0D',
    card: '#1B1316',
    cardBorder: '#332428',
    divider: '#2B1F22',

    // Textos
    text: '#F6F1ED',
    textMuted: '#918286',

    // Acentos principales
    accent: '#DDA95A',   // dorado viejo ("Ver todo", lupa)
    accent2: '#A78BFA',  // lavanda / Pasteles grandes
    accent3: '#E56B96',  // rosa / Pasteles medianos

    // Superficies e inputs
    iconBg: '#281C2D',
    inputBg: '#1A1214',
    primary: '#DDA95A',
    primaryText: '#120D0E',

    // Estados
    success: '#4DC98B',  // verde menta / Cero azúcar / Entrada
    successBg: '#162C23',
    danger: '#E56B62',   // coral rojizo / Merma
  },
    // 🏮 Kintsugi Imperial (laca, oro líquido, carmesí y jade)
  kintsugi: {
    label: 'Kintsugi Imperial',
    emoji: '🏮',
    isDark: true,

    background: '#0F0708',   // laca negra cálida
    card: '#1C0E11',         // laca profunda
    cardBorder: '#3A1D24',   // borde lacado carmesí
    divider: '#30161C',

    text: '#FFF5EB',         // marfil cálido
    textMuted: '#A98A8E',    // rosa ceniza

    accent: '#F6C358',       // oro líquido (kintsugi)
    accent2: '#E83D5B',      // carmesí imperial
    accent3: '#45C99E',      // jade celadón

    iconBg: '#2B1419',
    inputBg: '#150A0C',
    primary: '#F6C358',
    primaryText: '#160809',

    success: '#45C99E',
    successBg: '#0E2A21',
    danger: '#FF5E75',
  },
    // ☄️ Eclipse Fénix (vacío real, oro solar, plasma y cian cuántico)
  eclipse: {
    label: 'Eclipse Fénix',
    emoji: '☄️',
    isDark: true,

    background: '#060409',   // vacío negro con subtono ametista
    card: '#130C1A',         // obsidiana real profunda
    cardBorder: '#352047',   // borde ametista eléctrico
    divider: '#261634',

    text: '#FFFDF9',         // marfil puro
    textMuted: '#A393B5',    // ceniza lavanda

    accent: '#FFB703',       // oro solar incandescente
    accent2: '#FF2A6D',      // magenta plasma / rubí neón
    accent3: '#00F0FF',      // cian cuántico / llamarada
    iconBg: '#20132E',
    inputBg: '#0C0712',
    primary: '#FFB703',
    primaryText: '#0A050F',

    success: '#00E6A8',      // esmeralda radiactivo
    successBg: '#082E27',
    danger: '#FF3B5C',       // rojo eclipse
  },
};

// ⚠️ Cambia a true mientras estés en fase de testers.
// Antes de publicar en tiendas, ponlo en false.
const MODO_TESTERS = false;

const TEMAS_TODOS: ThemeId[] = [
  'dark',
  'cream',
  'brasa',
  'neon',
  'jade',
  'vitral',
  'cyber',
  'aurora',
  'obsidiana',
  'kintsugi',
  'eclipse',
];

const TEMAS_BASE: ThemeId[] = MODO_TESTERS
  ? TEMAS_TODOS
  : ['dark', 'cream'];

const KEY_THEME = '@chef_luna_theme';
const KEY_UNLOCKED = '@chef_luna_unlocked_themes';

// ======================================================
// 🧩 CONTEXTO
// ======================================================

interface ThemeContextType {
  mode: ThemeId;
  colors: ThemeColors;
  isDark: boolean;

  unlockedThemes: ThemeId[];

  setTheme: (id: ThemeId) => void;
  unlockTheme: (id: ThemeId) => Promise<void>;
  purchaseTheme: (id: ThemeId) => Promise<void>;

  toggleTheme: (isCream: boolean) => void;

  allThemes: { id: ThemeId; label: string; emoji: string }[];
}

const ThemeContext = createContext<ThemeContextType>({
  mode: 'dark',
  colors: THEMES.dark,
  isDark: true,
  unlockedThemes: TEMAS_BASE,
  setTheme: () => {},
  unlockTheme: async () => {},
  purchaseTheme: async () => {},
  toggleTheme: () => {},
  allThemes: [],
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<ThemeId>('dark');
  const [unlockedThemes, setUnlockedThemes] = useState<ThemeId[]>(TEMAS_BASE);

  useEffect(() => {
    const cargar = async () => {
      try {
        const [savedTheme, savedUnlocked] = await Promise.all([
          AsyncStorage.getItem(KEY_THEME),
          AsyncStorage.getItem(KEY_UNLOCKED),
        ]);

        let unlocked: ThemeId[] = [...TEMAS_BASE];

        if (savedUnlocked) {
          try {
            const parsed = JSON.parse(savedUnlocked);
            if (Array.isArray(parsed)) {
              unlocked = Array.from(
                new Set([...TEMAS_BASE, ...(parsed as ThemeId[])])
              );
            }
          } catch {
            // JSON corrupto → nos quedamos con los base
          }
        }

        setUnlockedThemes(unlocked);

        if (savedTheme && unlocked.includes(savedTheme as ThemeId)) {
          setMode(savedTheme as ThemeId);
        }
      } catch (e) {
        console.warn('No se pudo cargar tema/logros', e);
      }
    };
    cargar();
  }, []);

  const setTheme = useCallback(
    (id: ThemeId) => {
      if (!unlockedThemes.includes(id)) return;
      setMode(id);
      AsyncStorage.setItem(KEY_THEME, id).catch(() => {});
    },
    [unlockedThemes]
  );

  const unlockTheme = useCallback(async (id: ThemeId) => {
    setUnlockedThemes((prev) => {
      if (prev.includes(id)) return prev;
      const next: ThemeId[] = [...prev, id];
      AsyncStorage.setItem(KEY_UNLOCKED, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const purchaseTheme = useCallback(async (id: ThemeId) => {
    setUnlockedThemes((prev) => {
      if (prev.includes(id)) return prev;
      const next: ThemeId[] = [...prev, id];
      AsyncStorage.setItem(KEY_UNLOCKED, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const toggleTheme = useCallback(
    (isCream: boolean) => {
      const target: ThemeId = isCream ? 'cream' : 'dark';
      if (!unlockedThemes.includes(target)) return;
      setMode(target);
      AsyncStorage.setItem(KEY_THEME, target).catch(() => {});
    },
    [unlockedThemes]
  );

  const allThemes = useMemo(
    () =>
      (Object.keys(THEMES) as ThemeId[]).map((id) => ({
        id,
        label: THEMES[id].label,
        emoji: THEMES[id].emoji,
      })),
    []
  );

  const value = useMemo(
    () => ({
      mode,
      colors: THEMES[mode],
      isDark: THEMES[mode].isDark,
      unlockedThemes,
      setTheme,
      unlockTheme,
      purchaseTheme,
      toggleTheme,
      allThemes,
    }),
    [
      mode,
      unlockedThemes,
      setTheme,
      unlockTheme,
      purchaseTheme,
      toggleTheme,
      allThemes,
    ]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);