import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useTheme } from '@/context/ThemeContext';
import { useIngredientes } from '@/context/IngredientesContext';
import {
  LOGROS,
  LogroDefinicion,
  LogroId,
  ProgresoUsuario,
  ThemeId,
  calcularLogrosCompletados,
  obtenerLogro,
} from '@/services/logros';

const KEY_PROGRESO = '@chef_luna_progreso';

type RecompensaPendiente = {
  logro: LogroDefinicion;
  temaDesbloqueado?: ThemeId;
};

type LogrosContextType = {
  progreso: ProgresoUsuario;
  logrosCompletados: LogroId[];
  recompensaPendiente: RecompensaPendiente | null;

  registrarRecetaCocinada: (recetaId: string) => Promise<void>;
  registrarUsoCarrito: () => Promise<void>;
  limpiarRecompensa: () => void;
  recargarProgreso: () => Promise<void>;
};

const progresoInicial: ProgresoUsuario = {
  recetasCocinadas: [],
  fechasCocinadas: [],
  usosCarrito: 0,
  recetasFavoritas: [],
};

const LogrosContext = createContext<LogrosContextType>({
  progreso: progresoInicial,
  logrosCompletados: [],
  recompensaPendiente: null,
  registrarRecetaCocinada: async () => {},
  registrarUsoCarrito: async () => {},
  limpiarRecompensa: () => {},
  recargarProgreso: async () => {},
});

export const LogrosProvider = ({ children }: { children: React.ReactNode }) => {
  const { unlockTheme } = useTheme();
  const { favoritos } = useIngredientes();

  const [progreso, setProgreso] = useState<ProgresoUsuario>(progresoInicial);
  const [recompensaPendiente, setRecompensaPendiente] =
    useState<RecompensaPendiente | null>(null);

  // 1) Cargar de AsyncStorage
  useEffect(() => {
    const cargar = async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY_PROGRESO);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<ProgresoUsuario>;
          setProgreso({
            recetasCocinadas: Array.isArray(parsed.recetasCocinadas)
              ? parsed.recetasCocinadas
              : [],
            fechasCocinadas: Array.isArray(parsed.fechasCocinadas)
              ? parsed.fechasCocinadas
              : [],
            usosCarrito: typeof parsed.usosCarrito === 'number' ? parsed.usosCarrito : 0,
            recetasFavoritas: Array.isArray(parsed.recetasFavoritas)
              ? parsed.recetasFavoritas
              : [],
          });
        }
      } catch (e) {
        console.warn('No se pudo cargar progreso', e);
      }
    };
    cargar();
  }, []);

  // 2) Sincronizar favoritos desde IngredientesContext
  useEffect(() => {
    setProgreso((prev) => {
      if (
        prev.recetasFavoritas.length === favoritos.length &&
        prev.recetasFavoritas.every((f) => favoritos.includes(f))
      ) {
        return prev;
      }

      // 🐛 FIX: protección contra race condition al cargar.
      // Si `favoritos` viene vacío pero `progreso` ya tiene datos del storage,
      // probablemente `IngredientesContext` aún se está cargando.
      // No sobreescribas o pierdes los favoritos guardados.
      if (favoritos.length === 0 && prev.recetasFavoritas.length > 0) {
        return prev;
      }

      const next = { ...prev, recetasFavoritas: favoritos };
      AsyncStorage.setItem(KEY_PROGRESO, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, [favoritos]);

  // 3) Evaluar y desbloquear temas automáticamente cuando cambia el progreso
  useEffect(() => {
    const evaluar = async () => {
      const completados = calcularLogrosCompletados(progreso);

      for (const logro of LOGROS) {
        if (!completados.includes(logro.id)) continue;
        if (!logro.desbloqueaTema) continue;

        await unlockTheme(logro.desbloqueaTema);
      }
    };
    evaluar();
  }, [progreso, unlockTheme]);

  const guardarProgreso = useCallback(async (next: ProgresoUsuario) => {
    setProgreso(next);
    try {
      await AsyncStorage.setItem(KEY_PROGRESO, JSON.stringify(next));
    } catch (e) {
      console.warn('No se pudo guardar progreso', e);
    }
  }, []);

  const registrarRecetaCocinada = useCallback(
    async (recetaId: string) => {
      if (!recetaId) return;

      const yaEstaba = progreso.recetasCocinadas.includes(recetaId);
      const hoy = new Date().toISOString().slice(0, 10);

      const next: ProgresoUsuario = {
        recetasCocinadas: yaEstaba
          ? progreso.recetasCocinadas
          : [...progreso.recetasCocinadas, recetaId],
        fechasCocinadas: progreso.fechasCocinadas.includes(hoy)
          ? progreso.fechasCocinadas
          : [...progreso.fechasCocinadas, hoy],
        usosCarrito: progreso.usosCarrito,
        recetasFavoritas: progreso.recetasFavoritas,
      };

      await guardarProgreso(next);

      // Detectar si se desbloqueó algún logro nuevo
      const antes = new Set(calcularLogrosCompletados(progreso));
      const despues = calcularLogrosCompletados(next);
      const nuevos = despues.filter((id) => !antes.has(id));

      if (nuevos.length > 0) {
        const logro = obtenerLogro(nuevos[0]);
        if (logro) {
          setRecompensaPendiente({
            logro,
            temaDesbloqueado: logro.desbloqueaTema,
          });
        }
      }
    },
    [progreso, guardarProgreso]
  );

  const registrarUsoCarrito = useCallback(async () => {
    const next: ProgresoUsuario = {
      ...progreso,
      usosCarrito: progreso.usosCarrito + 1,
    };
    await guardarProgreso(next);
  }, [progreso, guardarProgreso]);

  const limpiarRecompensa = useCallback(() => {
    setRecompensaPendiente(null);
  }, []);

  const recargarProgreso = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(KEY_PROGRESO);
      if (raw) {
        setProgreso(JSON.parse(raw));
      }
    } catch {}
  }, []);

  const logrosCompletados = useMemo(
    () => calcularLogrosCompletados(progreso),
    [progreso]
  );

  const value = useMemo(
    () => ({
      progreso,
      logrosCompletados,
      recompensaPendiente,
      registrarRecetaCocinada,
      registrarUsoCarrito,
      limpiarRecompensa,
      recargarProgreso,
    }),
    [
      progreso,
      logrosCompletados,
      recompensaPendiente,
      registrarRecetaCocinada,
      registrarUsoCarrito,
      limpiarRecompensa,
      recargarProgreso,
    ]
  );

  return (
    <LogrosContext.Provider value={value}>
      {children}
    </LogrosContext.Provider>
  );
};

export const useLogros = () => useContext(LogrosContext);