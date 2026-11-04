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
      {/* 👇 Agregamos screenOptions para ocultar headers por defecto */}
      <Stack screenOptions={{ headerShown: false }}>
        {/* 👇 Declaramos la pantalla index explícitamente */}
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
  if (__DEV__) {
    validarCatalogo();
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