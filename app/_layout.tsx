// app/_layout.tsx
import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-reanimated';
import { ChefModeProvider } from '@/context/ChefModeContext';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { IngredientesProvider } from '@/context/IngredientesContext';
import { LogrosProvider } from '@/context/LogrosContext';
import { UserPreferencesProvider } from '@/context/UserPreferencesContext';
import { WeeklyMenuProvider } from '@/context/WeeklyMenuContext';
import { PremiumProvider } from '@/context/PremiumContext';
import { CiudadProvider } from '@/hooks/use-ciudad';
import { SemanaProProvider } from '@/context/SemanaProContext';
import { SesionCompraProvider } from '@/context/SesionCompraContext';
import { PerfilNutricionalProvider } from '@/context/PerfilNutricionalContext';
import { MiNegocioProvider } from '@/context/MiNegocioContext';
import { PreciosAprendidosProvider } from '@/context/PreciosAprendidosContext';

import { LogroUnlockModal } from '@/components/logros/LogroUnlockModal';
import { validarCatalogo } from '@/data/validadores/validarCatalogo';
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'https://4ba2299a6d40bf47d5656d7e8d453759@o4512564174913536.ingest.us.sentry.io/4512689854742528',

  // Solo enviar en builds reales, no en desarrollo
  enabled: !__DEV__,
  environment: __DEV__ ? 'development' : 'production',

  // No capturar IP, cookies ni datos personales por defecto
  sendDefaultPii: false,

  // Muestreo de rendimiento en producción (20%)
  tracesSampleRate: 0.2,
  profilesSampleRate: 0.2,

  // Logs de Sentry (puedes desactivarlo si no los usas)
  enableLogs: true,

  // Replays: 5% de sesiones normales, 100% si hay error
  replaysSessionSampleRate: 0.05,
  replaysOnErrorSampleRate: 1,

  integrations: [
    Sentry.mobileReplayIntegration({
      // Enmascara textos para no filtrar datos del usuario en replays
      maskAllText: true,
    }),
    Sentry.feedbackIntegration(),
    Sentry.expoRouterIntegration({
      enableTimeToInitialDisplay: true,
    }),
  ],
});

SplashScreen.preventAutoHideAsync();

function RootLayoutContent() {
  const { isDark } = useTheme();
  const statusBarStyle = isDark ? 'light' : 'dark';

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="intro" options={{ headerShown: false }} />
        <Stack.Screen name="bienvenida" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="receta/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="cooking/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="favoritos" options={{ headerShown: false }} />
        <Stack.Screen name="carrito" options={{ headerShown: false }} />

        <Stack.Screen name="temas" options={{ headerShown: false }} />
        <Stack.Screen name="academia/index" options={{ headerShown: false }} />
        <Stack.Screen name="academia/[id]" options={{ headerShown: false }} />

        {/* 🆕 Premium + Mi Negocio + Precios reales + Lista de compras */}
        <Stack.Screen
          name="premium"
          options={{ presentation: 'modal', headerShown: false }}
        />
        <Stack.Screen name="mi-negocio" options={{ headerShown: false }} />
        <Stack.Screen name="precios-reales" options={{ headerShown: false }} />
        <Stack.Screen name="lista-compras" options={{ headerShown: false }} />

        <Stack.Screen
          name="scanner"
          options={{ presentation: 'modal', headerShown: false }}
        />

        {/* 🆕 Sesión de compra */}
        <Stack.Screen name="sesion-compra" options={{ headerShown: false }} />
        <Stack.Screen name="revisar-ticket" options={{ headerShown: false }} />
        <Stack.Screen name="packs-sesion" options={{ headerShown: false }} />
        <Stack.Screen name="momento-chef-luna" options={{ headerShown: false }} />
        <Stack.Screen name="historial-compras" options={{ headerShown: false }} />
      </Stack>

      <LogroUnlockModal />
      <StatusBar style={statusBarStyle} />
    </>
  );
}

export default Sentry.wrap(function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepararApp() {
      try {
        if (__DEV__) validarCatalogo();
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
    if (appIsReady) SplashScreen.hideAsync();
  }, [appIsReady]);

  if (!appIsReady) return null;

  return (
    <SafeAreaProvider>
      <ChefModeProvider>
        <PremiumProvider>
          <ThemeProvider>
            <CiudadProvider>
              <IngredientesProvider>
                <LogrosProvider>
                  <UserPreferencesProvider>
                    <WeeklyMenuProvider>
                      <SemanaProProvider>
                        <SesionCompraProvider>
                          <PerfilNutricionalProvider>
                            <MiNegocioProvider>
                              <PreciosAprendidosProvider>
                                <RootLayoutContent />
                              </PreciosAprendidosProvider>
                            </MiNegocioProvider>
                          </PerfilNutricionalProvider>
                        </SesionCompraProvider>
                      </SemanaProProvider>
                    </WeeklyMenuProvider>
                  </UserPreferencesProvider>
                </LogrosProvider>
              </IngredientesProvider>
            </CiudadProvider>
          </ThemeProvider>
        </PremiumProvider>
      </ChefModeProvider>
    </SafeAreaProvider>
  );
});