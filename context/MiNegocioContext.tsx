// context/MiNegocioContext.tsx
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@chef_luna/mi_negocio';

export type Venta = {
  id: string;
  recetaId: string;
  recetaTitulo: string;
  cantidad: number;
  precioUnitario: number; // precio al que vendiste
  costoUnitario: number;  // costo real (con merma)
  fecha: string;          // ISO
  cliente?: string;
  nota?: string;
};

export type ConfigNegocio = {
  mermaPct: number;        // ej. 10 = 10% de merma
  margenPct: number;       // ej. 40 = 40% de margen sobre costo
  metaMensual: number;     // ej. 5000 MXN
};

type Ctx = {
  ventas: Venta[];
  config: ConfigNegocio;
  setConfig: (c: Partial<ConfigNegocio>) => void;
  registrarVenta: (v: Omit<Venta, 'id'>) => void;
  eliminarVenta: (id: string) => void;
  cargando: boolean;
};

const DEFAULT_CONFIG: ConfigNegocio = {
  mermaPct: 10,
  margenPct: 40,
  metaMensual: 5000,
};

const MiNegocioContext = createContext<Ctx | undefined>(undefined);

export function MiNegocioProvider({ children }: { children: React.ReactNode }) {
  const [ventas, setVentas] = useState<Venta[]>([]);
  const [config, setConfigState] = useState<ConfigNegocio>(DEFAULT_CONFIG);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.ventas)) setVentas(parsed.ventas);
          if (parsed.config) setConfigState({ ...DEFAULT_CONFIG, ...parsed.config });
        }
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  const persistir = useCallback((v: Venta[], c: ConfigNegocio) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ ventas: v, config: c })).catch(() => {});
  }, []);

  const setConfig = useCallback((c: Partial<ConfigNegocio>) => {
    setConfigState((prev) => {
      const next = { ...prev, ...c };
      persistir(ventas, next);
      return next;
    });
  }, [ventas, persistir]);

  const registrarVenta = useCallback((v: Omit<Venta, 'id'>) => {
    setVentas((prev) => {
      const nueva: Venta = { ...v, id: `v_${Date.now()}_${Math.random().toString(36).slice(2, 7)}` };
      const next = [nueva, ...prev];
      persistir(next, config);
      return next;
    });
  }, [config, persistir]);

  const eliminarVenta = useCallback((id: string) => {
    setVentas((prev) => {
      const next = prev.filter((x) => x.id !== id);
      persistir(next, config);
      return next;
    });
  }, [config, persistir]);

  const value = useMemo(
    () => ({ ventas, config, setConfig, registrarVenta, eliminarVenta, cargando }),
    [ventas, config, setConfig, registrarVenta, eliminarVenta, cargando],
  );

  return <MiNegocioContext.Provider value={value}>{children}</MiNegocioContext.Provider>;
}

export function useMiNegocio() {
  const ctx = useContext(MiNegocioContext);
  if (!ctx) throw new Error('useMiNegocio debe usarse dentro de MiNegocioProvider');
  return ctx;
}