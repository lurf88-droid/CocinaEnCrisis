// hooks/use-ciudad.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  startTransition,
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
  // 👇 NUNCA null. Devuelve [] mientras carga.
  buscarRecetas: (
    ingredientes: string[],
    presupuesto?: number,
  ) => ResultadoBusqueda[];
  fuentePrecios: string;
  cargando: boolean;
};

const CiudadContext = createContext<CiudadContextValue | null>(null);

// ======================================================
// 🧠 Caché de costos por región
// ======================================================

const COSTOS_CACHE = new Map<RegionId, RecetaConCosto[]>();

// ======================================================
// ⏱️ Helper: diferir trabajo sin bloquear la UI
// ======================================================

type IdleHandle = { cancel: () => void };

function runWhenIdle(callback: () => void): IdleHandle {
  // React Native 0.88: requestIdleCallback reemplaza a InteractionManager
  if (
    typeof (globalThis as any).requestIdleCallback === 'function'
  ) {
    const id = (globalThis as any).requestIdleCallback(callback, {
      timeout: 1000,
    });
    return {
      cancel: () => (globalThis as any).cancelIdleCallback?.(id),
    };
  }

  // Fallback para entornos sin requestIdleCallback
  const timer = setTimeout(callback, 0);
  return {
    cancel: () => clearTimeout(timer),
  };
}

// ======================================================
// 🌙 Provider
// ======================================================

export function CiudadProvider({ children }: React.PropsWithChildren) {
  const [regionId, setRegionIdState] = useState<RegionId | null>(null);
  const [recetasConCosto, setRecetasConCosto] = useState<RecetaConCosto[]>([]);
  const [cargando, setCargando] = useState(true);

  // 📥 Cargar región guardada
  useEffect(() => {
    let activo = true;

    AsyncStorage.getItem(STORAGE_KEY_REGION)
      .then((guardado) => {
        if (!activo) return;

        let region: RegionId = REGION_NACIONAL_ID;
        try {
          region = guardado
            ? obtenerRegion(guardado as RegionId).id
            : REGION_NACIONAL_ID;
        } catch {
          region = REGION_NACIONAL_ID;
        }

        setRegionIdState(region);
      })
      .catch(() => {
        if (!activo) return;
        setRegionIdState(REGION_NACIONAL_ID);
      });

    return () => {
      activo = false;
    };
  }, []);

  // 💰 Calcular costos (solo cuando regionId está listo)
  useEffect(() => {
    if (!regionId) return;

    // Si ya está en caché, usarlo al instante
    const cacheado = COSTOS_CACHE.get(regionId);
    if (cacheado) {
      setRecetasConCosto(cacheado);
      setCargando(false);
      return;
    }

    let activo = true;
    setCargando(true);

    const handle = runWhenIdle(() => {
      if (!activo) return;

      try {
        let calculadas = COSTOS_CACHE.get(regionId);
        if (!calculadas) {
          calculadas = obtenerRecetasConCosto(regionId);
          COSTOS_CACHE.set(regionId, calculadas);
        }

        if (!activo) return;

        const lista = calculadas ?? [];

        startTransition(() => {
          setRecetasConCosto(lista);
          setCargando(false);
        });
      } catch (e) {
        console.error('[Ciudad] Error calculando costos:', e);
        if (activo) {
          setRecetasConCosto([]);
          setCargando(false);
        }
      }
    });

    return () => {
      activo = false;
      handle.cancel();
    };
  }, [regionId]);

  // 🔄 Cambiar región
  const setRegionId = useCallback(async (id: RegionId) => {
    let regionValida: RegionId = REGION_NACIONAL_ID;
    try {
      regionValida = obtenerRegion(id).id;
    } catch {
      regionValida = REGION_NACIONAL_ID;
    }

    // La UI cambia aunque falle el guardado
    setRegionIdState(regionValida);

    try {
      await AsyncStorage.setItem(STORAGE_KEY_REGION, regionValida);
    } catch (e) {
      if (__DEV__) {
        console.warn('[Ciudad] No se pudo persistir region:', e);
      }
    }
  }, []);

  // 🔎 Búsqueda
  const buscarRecetas = useCallback(
    (ingredientes: string[], presupuesto = 0): ResultadoBusqueda[] => {
      // 👇 Devuelve [] mientras carga (no null)
      if (cargando || recetasConCosto.length === 0) {
        return [];
      }
      return buscarRecetasEnCatalogo(
        ingredientes,
        presupuesto,
        recetasConCosto,
        regionId ?? REGION_NACIONAL_ID,
      );
    },
    [recetasConCosto, regionId, cargando],
  );

  // 🧩 Value memoizado
  const value = useMemo<CiudadContextValue>(() => {
    const id = regionId ?? REGION_NACIONAL_ID;
    let region: RegionConfig;
    try {
      region = obtenerRegion(id);
    } catch {
      region = obtenerRegion(REGION_NACIONAL_ID);
    }

    return {
      region,
      regionId: id,
      setRegionId,
      recetasConCosto,
      cargando,
      buscarRecetas,
      fuentePrecios: `Precios estimados para ${etiquetaRegion(region)}`,
    };
  }, [regionId, recetasConCosto, cargando, setRegionId, buscarRecetas]);

  return (
    <CiudadContext.Provider value={value}>{children}</CiudadContext.Provider>
  );
}

// ======================================================
// 🪝 Hook
// ======================================================

export function useCiudad() {
  const context = useContext(CiudadContext);
  if (!context) {
    throw new Error('useCiudad debe usarse dentro de CiudadProvider');
  }
  return context;
}