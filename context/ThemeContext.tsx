import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const THEMES = {
  dark: {
    background: '#1D1410',
    card: '#251A14',
    cardBorder: '#493126',
    text: '#FFF3DD',
    textMuted: '#9D806B',
    accent: '#F2B35B',
    iconBg: '#2A1D15',
    primary: '#F2B35B',
    primaryText: '#1D1410',
    inputBg: '#211510',
    divider: '#33231C',
  },
  cream: {
    background: '#FDF8F2',
    card: '#FFFFFF',
    cardBorder: '#E8D3BE',
    text: '#2B1D14',
    textMuted: '#7A6352',
    accent: '#C17D48',
    iconBg: '#F2E4D5',
    primary: '#C17D48',
    primaryText: '#FFFFFF',
    inputBg: '#F5EDE3',
    divider: '#EDD9C3',
  },
};

type ThemeMode = 'dark' | 'cream';
type ThemeColors = typeof THEMES.dark;

interface ThemeContextType {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: (isCream: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  mode: 'dark',
  colors: THEMES.dark,
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<ThemeMode>('dark');

  useEffect(() => {
    const cargarTema = async () => {
      try {
        const saved = await AsyncStorage.getItem('@chef_luna_theme');
        if (saved === 'cream' || saved === 'dark') {
          setMode(saved);
        }
      } catch (e) {
        console.warn('No se pudo cargar el tema guardado', e);
      }
    };
    cargarTema();
  }, []);

  // 👇 useCallback para que la función no cambie de referencia
  const toggleTheme = useCallback((isCream: boolean) => {
    const newMode: ThemeMode = isCream ? 'cream' : 'dark';
    setMode(newMode);
    try {
      AsyncStorage.setItem('@chef_luna_theme', newMode);
    } catch (e) {
      console.warn('No se pudo guardar el tema', e);
    }
  }, []);

  // 👇 useMemo para que el objeto "value" solo se recree cuando "mode" cambie
  const value = useMemo(
    () => ({
      mode,
      colors: THEMES[mode],
      toggleTheme,
    }),
    [mode, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);