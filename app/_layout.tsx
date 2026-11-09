import { useEffect } from 'react'; // 👈 Importamos useEffect
import { validarCatalogo } from '@/data/validadores/validarCatalogo';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { CiudadProvider } from '@/hooks/use-ciudad';
import { IngredientesProvider } from '@/context/IngredientesContext';
import { UserPreferencesProvider } from '@/context/UserPreferencesContext';
import { WeeklyMenuProvider } from '@/context/WeeklyMenuContext';
import { ThemeProvider as AppThemeProvider, useTheme } from '@/context/ThemeContext';

function RootLayoutContent() {
  const { mode } = useTheme();
  const statusBarStyle = mode === 'cream' ? 'dark' : 'light';

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="intro" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="receta/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="cooking/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="favoritos" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style={statusBarStyle} />
    </>
  );
}

export default function RootLayout() {
  // 👇 Movemos la validación a un useEffect con retraso
  useEffect(() => {
    if (__DEV__) {
      const timer = setTimeout(() => {
        validarCatalogo();
      }, 2000); // Espera 2 segundos después de abrir la app
      
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AppThemeProvider>
      <CiudadProvider>
        <IngredientesProvider>
          <UserPreferencesProvider>
            <WeeklyMenuProvider>
              <RootLayoutContent />
            </WeeklyMenuProvider>
          </UserPreferencesProvider>
        </IngredientesProvider>
      </CiudadProvider>
    </AppThemeProvider>
  );
}