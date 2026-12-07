import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';

import { validarCatalogo } from '@/data/validadores/validarCatalogo';
import { CiudadProvider } from '@/hooks/use-ciudad';
import { IngredientesProvider } from '@/context/IngredientesContext';
import { UserPreferencesProvider } from '@/context/UserPreferencesContext';
import { WeeklyMenuProvider } from '@/context/WeeklyMenuContext';
import { ThemeProvider as AppThemeProvider, useTheme } from '@/context/ThemeContext';

// 👇 MANTIENE EL SPLASH VISIBLE MIENTRAS LA APP CARGA
SplashScreen.preventAutoHideAsync();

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
      <Stack.Screen name="scanner" options={{ presentation: 'modal', headerShown: false }} />
      </Stack>
      <StatusBar style={statusBarStyle} />
    </>
  );
}

export default function RootLayout() {
  // Estado para controlar la carga
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepararApp() {
      try {
        // 👇 VALIDACIÓN DEL CATÁLOGO (solo en desarrollo)
        if (__DEV__) {
          validarCatalogo();
        }
        
        // Simulamos un pequeño delay para que el splash se sienta intencional
        // (en producción puedes quitar esto)
        await new Promise(resolve => setTimeout(resolve, 500));
        
      } catch (e) {
        console.warn('Error al preparar la app:', e);
      } finally {
        // 👇 INDICAMOS QUE LA APP ESTÁ LISTA
        setAppIsReady(true);
      }
    }
    prepararApp();
  }, []);

  // 👇 OCULTAMOS EL SPLASH CUANDO TODO ESTÉ LISTO
  useEffect(() => {
    if (appIsReady) {
      SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  // Mientras la app carga, no renderizamos nada
  // (el splash nativo sigue visible)
  if (!appIsReady) {
    return null;
  }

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