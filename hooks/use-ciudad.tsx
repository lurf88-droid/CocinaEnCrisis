import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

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

type CiudadContextValue = {
  region: RegionConfig;
  regionId: RegionId;
  setRegionId: (id: RegionId) => Promise<void>;
  recetasConCosto: RecetaConCosto[];
  buscarRecetas: (ingredientes: string[], presupuesto?: number) => ResultadoBusqueda[];
  fuentePrecios: string;
  cargando: boolean; // 👈 NUEVO: Para mostrar spinners
};

const CiudadContext = createContext<CiudadContextValue | null>(null);

export function CiudadProvider({ children }: React.PropsWithChildren) {
  const [regionId, setRegionIdState] = useState<RegionId>(REGION_NACIONAL_ID);
  
  // 👇 NUEVOS ESTADOS
  const [recetasConCosto, setRecetasConCosto] = useState<RecetaConCosto[]>([]);
  const [cargando, setCargando] = useState(true);

  // Cargar la región guardada
  useEffect(() => {
    let activo = true;
    AsyncStorage.getItem(STORAGE_KEY_REGION)
      .then((guardado) => {
        if (activo && guardado) {
          try {
            setRegionIdState(obtenerRegion(guardado as RegionId).id);
          } catch {
            setRegionIdState(REGION_NACIONAL_ID);
          }
        }
      })
      .catch(() => undefined);
    return () => {
      activo = false;
    };
  }, []);

  // 👇 CALCULAMOS LOS COSTOS EN SEGUNDO PLANO (No bloquea la UI)
  useEffect(() => {
    let activo = true;
    setCargando(true);

    // Usamos un setTimeout de 0 para que React pinte la primera pantalla primero
    const timer = setTimeout(() => {
      const calculadas = obtenerRecetasConCosto(regionId);
      if (activo) {
        setRecetasConCosto(calculadas);
        setCargando(false);
      }
    }, 0);

    return () => {
      activo = false;
      clearTimeout(timer);
    };
  }, [regionId]);

  const setRegionId = async (id: RegionId) => {
    const regionValida = obtenerRegion(id).id;
    setRegionIdState(regionValida);
    try {
      await AsyncStorage.setItem(STORAGE_KEY_REGION, regionValida);
    } catch {}
  };

  const value = useMemo<CiudadContextValue>(() => {
    const region = obtenerRegion(regionId);
    
    return {
      region,
      regionId,
      setRegionId,
      recetasConCosto,
      cargando,
      buscarRecetas: (ingredientes, presupuesto = 0) => {
        // Usamos el array ya calculado, no volvemos a calcular
        return buscarRecetasEnCatalogo(ingredientes, presupuesto, recetasConCosto, regionId);
      },
      fuentePrecios: `Precios estimados para ${etiquetaRegion(region)}`,
    };
  }, [regionId, recetasConCosto, cargando]);

  return <CiudadContext.Provider value={value}>{children}</CiudadContext.Provider>;
}

export function useCiudad() {
  const context = useContext(CiudadContext);
  if (!context) throw new Error('useCiudad debe usarse dentro de CiudadProvider');
  return context;
}