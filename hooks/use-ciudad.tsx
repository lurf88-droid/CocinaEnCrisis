import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Platform } from 'react-native';

import {
  REGION_NACIONAL_ID,
  STORAGE_KEY_REGION,
  etiquetaRegion,
  obtenerRegion,
  type RegionConfig,
  type RegionId,
} from '@/data/regiones-mexico';
import { obtenerRecetasConCosto } from '@/services/costos.service';
import { buscarRecetas as buscarRecetasEnCatalogo } from '@/services/recetas.service';
import type { RecetaConCosto, ResultadoBusqueda } from '@/types/receta';

// ======================================================
// 🧩 Tipos
// ======================================================

type CiudadContextValue = {
  region: RegionConfig;
  regionId: RegionId;
  setRegionId: (id: RegionId) => Promise<void>;
  recetasConCosto: RecetaConCosto[];
  buscarRecetas: (ingredientes: string[], presupuesto?: number) => ResultadoBusqueda[];
  fuentePrecios: string;
  cargando: boolean;
};

const CiudadContext = createContext<CiudadContextValue | null>(null);

// ======================================================
// ⏱️ Helper: diferir trabajo sin bloquear la UI
//    (reemplaza InteractionManager eliminado de RN)
// ======================================================

type IdleHandle = { cancel: () => void };

function runWhenIdle(callback: () => void): IdleHandle {
  // Web: requestIdleCallback (nativo del navegador)
  if (Platform.OS === 'web' && typeof (globalThis as any).requestIdleCallback === 'function') {
    const id = (globalThis as any).requestIdleCallback(callback, { timeout: 1000 });
    return {
      cancel: () => (globalThis as any).cancelIdleCallback?.(id),
    };
  }

  // React Native / fallback: setTimeout(0) libera el frame actual
  const timer = setTimeout(callback, 0);
  return {
    cancel: () => clearTimeout(timer),
  };
}

// ======================================================
// 🌙 Provider
// ======================================================

export function CiudadProvider({ children }: React.PropsWithChildren) {
  const [regionId, setRegionIdState] = useState<RegionId>(REGION_NACIONAL_ID);
  const [recetasConCosto, setRecetasConCosto] = useState<RecetaConCosto[]>([]);
  const [cargando, setCargando] = useState(true);

  // ----------------------------------------------
  // 📥 Cargar región guardada (no bloquea UI)
  // ----------------------------------------------
  useEffect(() => {
    let activo = true;

    AsyncStorage.getItem(STORAGE_KEY_REGION)
      .then((guardado) => {
        if (!activo || !guardado) return;
        try {
          setRegionIdState(obtenerRegion(guardado as RegionId).id);
        } catch {
          setRegionIdState(REGION_NACIONAL_ID);
        }
      })
      .catch(() => undefined);

    return () => {
      activo = false;
    };
  }, []);

  // ----------------------------------------------
  // 💰 Calcular costos diferido (no bloquea el primer render)
  // ----------------------------------------------
  useEffect(() => {
    let activo = true;
    setCargando(true);

    const handle = runWhenIdle(() => {
      if (!activo) return;
      const calculadas = obtenerRecetasConCosto(regionId);
      if (!activo) return;
      setRecetasConCosto(calculadas);
      setCargando(false);
    });

    return () => {
      activo = false;
      handle.cancel();
    };
  }, [regionId]);

  // ----------------------------------------------
  // 🔄 Cambiar región (estable)
  // ----------------------------------------------
  const setRegionId = useCallback(async (id: RegionId) => {
    const regionValida = obtenerRegion(id).id;
    setRegionIdState(regionValida);
    try {
      await AsyncStorage.setItem(STORAGE_KEY_REGION, regionValida);
    } catch {
      // silencioso
    }
  }, []);

  // ----------------------------------------------
  // 🔎 Búsqueda (estable mientras no cambien sus deps)
  // ----------------------------------------------
  const buscarRecetas = useCallback(
    (ingredientes: string[], presupuesto = 0) =>
      buscarRecetasEnCatalogo(ingredientes, presupuesto, recetasConCosto, regionId),
    [recetasConCosto, regionId],
  );

  // ----------------------------------------------
  // 🧩 Value memoizado (evita re-render en cascada)
  // ----------------------------------------------
  const value = useMemo<CiudadContextValue>(() => {
    const region = obtenerRegion(regionId);
    return {
      region,
      regionId,
      setRegionId,
      recetasConCosto,
      cargando,
      buscarRecetas,
      fuentePrecios: `Precios estimados para ${etiquetaRegion(region)}`,
    };
  }, [regionId, recetasConCosto, cargando, setRegionId, buscarRecetas]);

  return <CiudadContext.Provider value={value}>{children}</CiudadContext.Provider>;
}

// ======================================================
// 🪝 Hook
// ======================================================

export function useCiudad() {
  const context = useContext(CiudadContext);
  if (!context) throw new Error('useCiudad debe usarse dentro de CiudadProvider');
  return context;
}