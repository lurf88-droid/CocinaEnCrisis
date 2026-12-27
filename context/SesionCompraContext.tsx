// context/SesionCompraContext.tsx

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import type {
  SesionCompra,
  TicketEnSesion,
  ItemTicket,
  ResumenFinalizacion,
} from '@/types/sesion';

import {
  crearSesion,
  crearItem,
  crearTicket,
  agregarTicketASesion,
  editarTicketEnSesion,
  eliminarTicketDeSesion,
  editarItemEnTicket,
  calcularTotalSesion,
  finalizarCompra,
  guardarSesionActiva,
  cargarSesionActiva,
  borrarSesionActiva,
  agregarSesionAHistorial,
  agregarPreciosObservados,
} from '@/lib/sesion';

import { useIngredientesActions } from '@/context/IngredientesContext';

const AUTOSAVE_DELAY_MS = 300;

export interface UseSesionCompraReturn {
  sesion: SesionCompra | null;
  cargando: boolean;
  finalizando: boolean;
  totalActual: number;
  puedeFinalizar: boolean;

  iniciarSesion: () => void;
  agregarTicket: (ticket: TicketEnSesion) => void;
  editarTicket: (
    ticketId: string,
    cambios: Partial<Pick<TicketEnSesion, 'tienda' | 'items' | 'total' | 'imagenUri'>>,
  ) => void;
  eliminarTicket: (ticketId: string) => void;
  editarItem: (
    ticketId: string,
    itemId: string,
    cambios: Partial<Pick<ItemTicket, 'cantidad' | 'unidad' | 'precioTotal' | 'confirmado' | 'nombre'>>,
  ) => void;
  finalizar: () => Promise<ResumenFinalizacion>;
  cancelar: () => Promise<void>;
    agregarProductoBarcode: (producto: {
    id: string;
    nombre: string;
    noCatalogado?: boolean;
  }) => boolean;
}

const SesionCompraContext = createContext<UseSesionCompraReturn | undefined>(undefined);

export function SesionCompraProvider({ children }: { children: ReactNode }) {
  const { agregarIngredientesMuchos } = useIngredientesActions();

  const [sesion, setSesion] = useState<SesionCompra | null>(null);
  const [cargando, setCargando] = useState(true);
  const [finalizando, setFinalizando] = useState(false);

  // ---- Carga inicial ----
  useEffect(() => {
    let activo = true;
    (async () => {
      try {
        const guardada = await cargarSesionActiva();
        if (!activo) return;
        setSesion(guardada);
      } catch (e) {
        if (__DEV__) console.warn('⚠️ No se pudo cargar sesión activa:', e);
      } finally {
        if (activo) setCargando(false);
      }
    })();
    return () => {
      activo = false;
    };
  }, []);

  // ---- Autosave ----
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finalizandoRef = useRef(false);

  useEffect(() => {
    if (cargando) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      if (finalizandoRef.current) return;
      if (sesion) void guardarSesionActiva(sesion);
      else void borrarSesionActiva();
    }, AUTOSAVE_DELAY_MS);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [sesion, cargando]);

  // ---- Derivados ----
  const totalActual = useMemo(
    () => (sesion ? calcularTotalSesion(sesion) : 0),
    [sesion],
  );

  const puedeFinalizar =
    sesion !== null && sesion.tickets.length > 0 && !finalizando;

  // ---- Acciones ----
  const iniciarSesion = useCallback(() => {
    if (sesion) return;
    setSesion(crearSesion());
  }, [sesion]);

  const agregarTicket = useCallback((ticket: TicketEnSesion) => {
    setSesion(prev => (prev ? agregarTicketASesion(prev, ticket) : prev));
  }, []);

  const editarTicket = useCallback<UseSesionCompraReturn['editarTicket']>(
    (ticketId, cambios) => {
      setSesion(prev =>
        prev ? editarTicketEnSesion(prev, ticketId, cambios) : prev,
      );
    },
    [],
  );

  const eliminarTicket = useCallback((ticketId: string) => {
    setSesion(prev =>
      prev ? eliminarTicketDeSesion(prev, ticketId) : prev,
    );
  }, []);

  const editarItem = useCallback<UseSesionCompraReturn['editarItem']>(
    (ticketId, itemId, cambios) => {
      setSesion(prev =>
        prev ? editarItemEnTicket(prev, ticketId, itemId, cambios) : prev,
      );
    },
    [],
  );
  const agregarProductoBarcode = useCallback(
    (producto: {
      id: string;
      nombre: string;
      noCatalogado?: boolean;
    }): boolean => {
      // Lectura del closure: si no hay sesión ahora, no hay nada que agregar
      if (!sesion) return false;

      setSesion(prev => {
        if (!prev) return prev;

        const nuevoItem = crearItem({
          ingredienteId: producto.id,
          nombre: producto.nombre,
          cantidad: 1,
          unidad: 'pieza', // default — el usuario puede editarlo después
          fuente: 'barcode',
          noCatalogado: producto.noCatalogado,
        });

        // ¿El último ticket es de barcode? → agregar ahí (batch natural)
        const ultimoTicket = prev.tickets[prev.tickets.length - 1];
        const puedeAgregarAlUltimo =
          ultimoTicket && ultimoTicket.fuente === 'barcode';

        if (puedeAgregarAlUltimo) {
          return {
            ...prev,
            tickets: prev.tickets.map(t =>
              t.id === ultimoTicket.id
                ? { ...t, items: [...t.items, nuevoItem] }
                : t,
            ),
          };
        }

        // Crear nuevo ticket de barcode
        const nuevoTicket = crearTicket({
          tienda: 'Código de barras',
          items: [nuevoItem],
          fuente: 'barcode',
        });

        return agregarTicketASesion(prev, nuevoTicket);
      });

      return true;
    },
    [sesion],
  );
  const finalizar = useCallback(async (): Promise<ResumenFinalizacion> => {
    if (!sesion) throw new Error('No hay sesión activa para finalizar');
    if (finalizandoRef.current) throw new Error('Ya se está finalizando');

    finalizandoRef.current = true;
    setFinalizando(true);
    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
      saveTimer.current = null;
    }

    try {
      const resultado = finalizarCompra(sesion);
      agregarIngredientesMuchos(resultado.resumen.ingredientesAgregados);

      const [histRes, precRes] = await Promise.allSettled([
        agregarSesionAHistorial(resultado.sesion),
        agregarPreciosObservados(resultado.preciosObservados),
      ]);

      if (histRes.status === 'rejected' && __DEV__) {
        console.warn('⚠️ No se guardó en historial:', histRes.reason);
      }
      if (precRes.status === 'rejected' && __DEV__) {
        console.warn('⚠️ No se guardaron precios:', precRes.reason);
      }

      await borrarSesionActiva().catch(() => {});
      setSesion(null);
      return resultado.resumen;
    } finally {
      finalizandoRef.current = false;
      setFinalizando(false);
    }
  }, [sesion, agregarIngredientesMuchos]);

  const cancelar = useCallback(async () => {
    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
      saveTimer.current = null;
    }
    await borrarSesionActiva().catch(() => {});
    setSesion(null);
  }, []);

    const value = useMemo<UseSesionCompraReturn>(
    () => ({
      sesion,
      cargando,
      finalizando,
      totalActual,
      puedeFinalizar,
      iniciarSesion,
      agregarTicket,
      editarTicket,
      eliminarTicket,
      editarItem,
      agregarProductoBarcode,
      finalizar,
      cancelar,
    }),
    [
      sesion,
      cargando,
      finalizando,
      totalActual,
      puedeFinalizar,
      iniciarSesion,
      agregarTicket,
      editarTicket,
      eliminarTicket,
      editarItem,
      agregarProductoBarcode,
      finalizar,
      cancelar,
    ],
  );

  return (
    <SesionCompraContext.Provider value={value}>
      {children}
    </SesionCompraContext.Provider>
  );
}

export function useSesionCompra(): UseSesionCompraReturn {
  const ctx = useContext(SesionCompraContext);
  if (!ctx) {
    throw new Error('useSesionCompra debe usarse dentro de SesionCompraProvider');
  }
  return ctx;
}