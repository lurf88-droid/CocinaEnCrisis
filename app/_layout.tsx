// app/_layout.tsx
import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';

// ======================================================
// 🧩 PROVIDERS
// ======================================================

import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { IngredientesProvider } from '@/context/IngredientesContext';
import { LogrosProvider } from '@/context/LogrosContext';
import { UserPreferencesProvider } from '@/context/UserPreferencesContext';
import { WeeklyMenuProvider } from '@/context/WeeklyMenuContext';
import { PremiumProvider } from '@/context/PremiumContext';
import { CiudadProvider } from '@/hooks/use-ciudad';

// ======================================================
// 🎉 MODAL GLOBAL DE LOGRO DESBLOQUEADO
// ======================================================

import { LogroUnlockModal } from '@/components/logros/LogroUnlockModal';

// ======================================================
// ✅ VALIDACIÓN (solo dev)
// ======================================================

import { validarCatalogo } from '@/data/validadores/validarCatalogo';

// 👇 MANTIENE EL SPLASH VISIBLE MIENTRAS LA APP CARGA
SplashScreen.preventAutoHideAsync();

// ======================================================
// 🧱 CONTENIDO DE LA APP
// ======================================================

function RootLayoutContent() {
  const { isDark } = useTheme();

  const statusBarStyle = isDark ? 'light' : 'dark';

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="intro" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="receta/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="cooking/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="favoritos" options={{ headerShown: false }} />
        <Stack.Screen name="carrito" options={{ headerShown: false }} />

        {/* ✅ Pantalla de temas */}
        <Stack.Screen name="temas" options={{ headerShown: false }} />

        {/* ✅ Academia */}
        <Stack.Screen name="academia/index" options={{ headerShown: false }} />
        <Stack.Screen name="academia/[id]" options={{ headerShown: false }} />

        <Stack.Screen name="scanner" options={{ presentation: 'modal', headerShown: false }} />
      </Stack>

      {/* 🎉 Se monta una sola vez y aparece encima de cualquier pantalla */}
      <LogroUnlockModal />

      <StatusBar style={statusBarStyle} />
    </>
  );
}

// ======================================================
// 🚀 ROOT LAYOUT
// ======================================================

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepararApp() {
      try {
        if (__DEV__) {
          validarCatalogo();
        }

        await new Promise((resolve) => setTimeout(resolve, 500));
      } catch (e) {
        console.warn('Error al preparar la app:', e);
      } finally {
        setAppIsReady(true);
      }
    }
    prepararApp();
  }, []);

  useEffect(() => {
    if (appIsReady) {
      SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  return (
    <ThemeProvider>
      <PremiumProvider>
        <CiudadProvider>
          <IngredientesProvider>
            <LogrosProvider>
              <UserPreferencesProvider>
                <WeeklyMenuProvider>
                  <RootLayoutContent />
                </WeeklyMenuProvider>
              </UserPreferencesProvider>
            </LogrosProvider>
          </IngredientesProvider>
        </CiudadProvider>
      </PremiumProvider>
    </ThemeProvider>
  );
}