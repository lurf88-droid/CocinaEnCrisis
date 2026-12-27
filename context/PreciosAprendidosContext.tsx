// context/PreciosAprendidosContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@chef_luna/precios_aprendidos';

export type PrecioAprendido = {
  ingredienteId: string;
  precioPorUnidad: number;
  unidad: string;
  fecha: string;
  fuente: 'compra' | 'manual' | 'ticket';
  confianza: number;
  muestras: number;
};

export type CompraAprendida = {
  id: string;
  fecha: string;
  ingredientes: Array<{
    ingredienteId: string;
    cantidad: number;
    unidad: string;
    precioTotal: number;
  }>;
  total: number;
  fuente: 'sesion' | 'ticket' | 'manual';
};

type Ctx = {
  precios: Record<string, PrecioAprendido>;
  compras: CompraAprendida[];
  aprenderPrecio: (
    p: Omit<PrecioAprendido, 'fecha' | 'confianza' | 'muestras'> & {
      fuente?: PrecioAprendido['fuente'];
    },
  ) => void;
  aprenderDeCompra: (c: Omit<CompraAprendida, 'id' | 'fecha'>) => void;
  olvidarPrecio: (ingredienteId: string) => void;
  limpiarTodo: () => void;
  cargando: boolean;
};

const PreciosAprendidosContext = createContext<Ctx | undefined>(undefined);

export function PreciosAprendidosProvider({ children }: { children: React.ReactNode }) {
  const [precios, setPrecios] = useState<Record<string, PrecioAprendido>>({});
  const [compras, setCompras] = useState<CompraAprendida[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.precios) setPrecios(parsed.precios);
          if (Array.isArray(parsed.compras)) setCompras(parsed.compras);
        }
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  const persistir = useCallback(
    (p: Record<string, PrecioAprendido>, c: CompraAprendida[]) => {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ precios: p, compras: c })).catch(
        () => {},
      );
    },
    [],
  );

  const aprenderPrecio = useCallback(
    (
      p: Omit<PrecioAprendido, 'fecha' | 'confianza' | 'muestras'> & {
        fuente?: PrecioAprendido['fuente'];
      },
    ) => {
      setPrecios((prev) => {
        const existente = prev[p.ingredienteId];
        const muestras = (existente?.muestras ?? 0) + 1;
        const confianza = Math.min(100, muestras * 25);
        const nuevo: PrecioAprendido = {
          ingredienteId: p.ingredienteId,
          precioPorUnidad: p.precioPorUnidad,
          unidad: p.unidad,
          fecha: new Date().toISOString(),
          fuente: p.fuente ?? 'compra',
          confianza,
          muestras,
        };
        const next = { ...prev, [p.ingredienteId]: nuevo };
        persistir(next, compras);
        return next;
      });
    },
    [compras, persistir],
  );

  const aprenderDeCompra = useCallback(
    (c: Omit<CompraAprendida, 'id' | 'fecha'>) => {
      const nueva: CompraAprendida = {
        ...c,
        id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        fecha: new Date().toISOString(),
      };
      setCompras((prev) => {
        const next = [nueva, ...prev].slice(0, 200);
        persistir(precios, next);
        return next;
      });
      for (const ing of c.ingredientes) {
        const precioPorUnidad = ing.cantidad > 0 ? ing.precioTotal / ing.cantidad : 0;
        if (precioPorUnidad > 0) {
          aprenderPrecio({
            ingredienteId: ing.ingredienteId,
            precioPorUnidad,
            unidad: ing.unidad,
            fuente: c.fuente === 'ticket' ? 'ticket' : 'compra',
          });
        }
      }
    },
    [precios, persistir, aprenderPrecio],
  );

  const olvidarPrecio = useCallback(
    (ingredienteId: string) => {
      setPrecios((prev) => {
        const next = { ...prev };
        delete next[ingredienteId];
        persistir(next, compras);
        return next;
      });
    },
    [compras, persistir],
  );

  const limpiarTodo = useCallback(() => {
    setPrecios({});
    setCompras([]);
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
  }, []);

  const value = useMemo(
    () => ({
      precios,
      compras,
      aprenderPrecio,
      aprenderDeCompra,
      olvidarPrecio,
      limpiarTodo,
      cargando,
    }),
    [precios, compras, aprenderPrecio, aprenderDeCompra, olvidarPrecio, limpiarTodo, cargando],
  );

  return (
    <PreciosAprendidosContext.Provider value={value}>
      {children}
    </PreciosAprendidosContext.Provider>
  );
}

export function usePreciosAprendidos() {
  const ctx = useContext(PreciosAprendidosContext);
  if (!ctx) {
    throw new Error('usePreciosAprendidos debe usarse dentro de PreciosAprendidosProvider');
  }
  return ctx;
}