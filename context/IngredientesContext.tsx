import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { cargarHistorial, registrarPreparacion, type Preparacion } from '@/utils/historialCocina';
import { resolverIngredienteId } from '@/utils/resolverIngrediente';

import { STORAGE_KEYS } from '@/constants/storage';
import { guardarDato, cargarDato } from '@/services/storage.service';

// ======================================================
// 🧩 TIPOS
// ======================================================

type IngredientesData = {
  ingredientes: string[];
  favoritos: string[];
  comprados: string[];
  presupuesto: number;
  carrito: string[];
  listaCompra: string[];
  ultimaCompra: string | undefined;
  historial: string[];
  preparaciones: Preparacion[];
};

type IngredientesActions = {
  agregarIngrediente: (ingrediente?: string) => void;
  eliminarIngrediente: (ingrediente: string) => void;
  toggleFavorito: (id: string) => void;
  toggleComprado: (ingrediente: string) => void;
  limpiarComprados: () => void;
  setPresupuesto: (monto: number) => void;
  agregarAlCarrito: (id: string) => void;
  quitarDelCarrito: (id: string) => void;
  vaciarCarrito: () => void;
  agregarCompra: (ingrediente: string) => void;
  quitarCompra: (ingrediente: string) => void;
  vaciarCompra: () => void;
  marcarComprado: (ingrediente: string) => void;
  confirmarCompra: () => void;
  /** @deprecated usar confirmarCompra */
  prepararRecetas: () => void;
  prepararReceta: (id: string, costoReceta: number) => void;
};

type IngredientesContextType = IngredientesData & IngredientesActions;

// ======================================================
// 🌙 CONTEXTOS (3 separados)
// ======================================================

const IngredientesDataContext = createContext<IngredientesData | undefined>(undefined);
const IngredientesActionsContext = createContext<IngredientesActions | undefined>(undefined);
const IngredientesContext = createContext<IngredientesContextType | undefined>(undefined);

// ======================================================
// 🌙 PROVIDER
// ======================================================

export function IngredientesProvider({ children }: { children: ReactNode }) {
  // ---- Estados ----
  const [ingredientes, setIngredientes] = useState<string[]>([]);
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [comprados, setComprados] = useState<string[]>([]);
  const [carrito, setCarrito] = useState<string[]>([]);
  const [listaCompra, setListaCompra] = useState<string[]>([]);
  const [ultimaCompra, setUltimaCompra] = useState<string | undefined>(undefined);
  const [preparaciones, setPreparaciones] = useState<Preparacion[]>([]);
  const [presupuesto, setPresupuestoState] = useState(1000);

  // ---- Estados internos ----
  const [errorCarga, setErrorCarga] = useState(false);
  const [errorGuardado, setErrorGuardado] = useState(false);
  const [intentoCarga, setIntentoCarga] = useState(0);
  const [intentoGuardado, setIntentoGuardado] = useState(0);
  const [hidratado, setHidratado] = useState(false);

  // ---- Refs para `confirmarCompra` sin re-crearse ----
  const carritoRef = useRef(carrito);
  carritoRef.current = carrito;
  const compradosRef = useRef(comprados);
  compradosRef.current = comprados;

  const historial = useMemo(
    () => preparaciones.map(item => item.recetaId),
    [preparaciones]
  );

  // ====================================================
  // 📥 CARGAR DATOS
  // ====================================================

  useEffect(() => {
    let activo = true;

    const cargar = async () => {
      try {
        const [
          ing, cart, hist, fav, compradosGuardados,
          lista, ultima, pres, preparacionesGuardadas,
        ] = await Promise.all([
          cargarDato<string[]>(STORAGE_KEYS.INGREDIENTES),
          cargarDato<string[]>(STORAGE_KEYS.CARRITO),
          cargarDato<string[]>(STORAGE_KEYS.HISTORIAL),
          cargarDato<string[]>(STORAGE_KEYS.FAVORITOS),
          cargarDato<string[]>(STORAGE_KEYS.COMPRADOS),
          cargarDato<string[]>(STORAGE_KEYS.LISTA_COMPRA),
          cargarDato<string>(STORAGE_KEYS.ULTIMA_COMPRA),
          cargarDato<number>(STORAGE_KEYS.PRESUPUESTO),
          cargarDato<unknown>(STORAGE_KEYS.PREPARACIONES),
        ]);

        const historialCargado = cargarHistorial(preparacionesGuardadas, hist);
        if (!activo) return;

        if (Array.isArray(ing)) {
          const migrados = [
            ...new Set(
              ing.map(item => {
                const limpio = item.trim().toLowerCase();
                return resolverIngredienteId(limpio) ?? limpio;
              })
            ),
          ];
          setIngredientes(migrados);
        }

        if (Array.isArray(cart)) setCarrito(cart);
        setPreparaciones(historialCargado);
        if (Array.isArray(fav)) setFavoritos(fav);
        if (Array.isArray(compradosGuardados)) setComprados(compradosGuardados);
        if (Array.isArray(lista)) setListaCompra(lista);
        if (typeof ultima === 'string') setUltimaCompra(ultima);
        if (typeof pres === 'number' && Number.isFinite(pres)) {
          setPresupuestoState(Math.max(0, pres));
        }

        setHidratado(true);
      } catch (error) {
        if (__DEV__) {
          console.warn('⚠️ No se pudieron cargar los datos:', error);
        }
        if (activo) setErrorCarga(true);
      }
    };

    void cargar();
    return () => { activo = false; };
  }, [intentoCarga]);

  // ====================================================
  // 💾 GUARDAR DATOS (debounce 400ms)
  // ====================================================

  const guardadoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!hidratado) return;

    if (guardadoTimerRef.current) {
      clearTimeout(guardadoTimerRef.current);
    }

    guardadoTimerRef.current = setTimeout(() => {
      let vigente = true;

      const guardar = async () => {
        try {
          await Promise.all([
            guardarDato(STORAGE_KEYS.INGREDIENTES, ingredientes),
            guardarDato(STORAGE_KEYS.CARRITO, carrito),
            guardarDato(STORAGE_KEYS.PREPARACIONES, preparaciones),
            guardarDato(STORAGE_KEYS.FAVORITOS, favoritos),
            guardarDato(STORAGE_KEYS.COMPRADOS, comprados),
            guardarDato(STORAGE_KEYS.PRESUPUESTO, presupuesto),
            guardarDato(STORAGE_KEYS.LISTA_COMPRA, listaCompra),
            ...(ultimaCompra !== undefined
              ? [guardarDato(STORAGE_KEYS.ULTIMA_COMPRA, ultimaCompra)]
              : []),
          ]);
          if (vigente) setErrorGuardado(false);
        } catch (error) {
          if (__DEV__) {
            console.warn('⚠️ No se pudieron guardar los datos:', error);
          }
          if (vigente) setErrorGuardado(true);
        }
      };

      void guardar();
    }, 400);

    return () => {
      if (guardadoTimerRef.current) {
        clearTimeout(guardadoTimerRef.current);
      }
    };
  }, [
    hidratado, ingredientes, carrito, preparaciones, intentoGuardado,
    favoritos, comprados, presupuesto, listaCompra, ultimaCompra,
  ]);

  // ====================================================
  // ❤️ FAVORITOS
  // ====================================================

  const toggleFavorito = useCallback((id: string) => {
    setFavoritos(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  }, []);

  // ====================================================
  // 💰 PRESUPUESTO
  // ====================================================

  const setPresupuesto = useCallback((monto: number) => {
    if (!Number.isFinite(monto)) return;
    setPresupuestoState(Math.max(0, monto));
  }, []);

  // ====================================================
  // 🧺 DESPENSA
  // ====================================================

  const agregarIngrediente = useCallback((valorRaw?: string) => {
    if (!valorRaw) return;
    const limpio = valorRaw.trim().toLowerCase();
    if (!limpio) return;
    const idCanonico = resolverIngredienteId(limpio) ?? limpio;
    setIngredientes(prev =>
      prev.includes(idCanonico) ? prev : [...prev, idCanonico]
    );
  }, []);

  const eliminarIngrediente = useCallback((ingrediente: string) => {
    const valor = ingrediente.trim().toLowerCase();
    if (!valor) return;
    const idCanonico = resolverIngredienteId(valor) ?? valor;
    setIngredientes(prev =>
      prev.filter(item => item !== idCanonico && item !== valor)
    );
  }, []);

  // ====================================================
  // ✅ COMPRADOS
  // ====================================================

  const toggleComprado = useCallback((ingrediente: string) => {
    setComprados(prev =>
      prev.includes(ingrediente)
        ? prev.filter(item => item !== ingrediente)
        : [...prev, ingrediente]
    );
  }, []);

  const limpiarComprados = useCallback(() => {
    setComprados([]);
  }, []);

  // ====================================================
  // 🍳 CARRITO
  // ====================================================

  const agregarAlCarrito = useCallback((id: string) => {
    setCarrito(prev => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const quitarDelCarrito = useCallback((id: string) => {
    setCarrito(prev => prev.filter(item => item !== id));
  }, []);

  const vaciarCarrito = useCallback(() => {
    setCarrito([]);
    setComprados([]);
  }, []);

  // ====================================================
  // 📝 LISTA DE COMPRA
  // ====================================================

  const agregarCompra = useCallback((ingrediente: string) => {
    const valor = ingrediente.trim().toLowerCase();
    if (!valor) return;
    setUltimaCompra(valor);
    setListaCompra(prev => (prev.includes(valor) ? prev : [...prev, valor]));
  }, []);

  const quitarCompra = useCallback((ingrediente: string) => {
    setListaCompra(prev => prev.filter(item => item !== ingrediente));
  }, []);

  const vaciarCompra = useCallback(() => {
    setListaCompra([]);
  }, []);

  // ====================================================
  // 🛍 MARCAR COMPRADO
  // ====================================================

  const marcarComprado = useCallback((ingrediente: string) => {
    if (!ingrediente) return;
    const limpio = ingrediente.trim().toLowerCase();
    if (!limpio) return;
    const idCanonico = resolverIngredienteId(limpio) ?? limpio;
    setUltimaCompra(idCanonico);
    setListaCompra(prev => prev.filter(item => item !== limpio && item !== idCanonico));
    setIngredientes(prev => (prev.includes(idCanonico) ? prev : [...prev, idCanonico]));
  }, []);

  // ====================================================
  // 👨‍🍳 CONFIRMAR COMPRA (refs → callback estable)
  // ====================================================

  const confirmarCompra = useCallback(() => {
    if (carritoRef.current.length === 0) return;

    if (compradosRef.current.length > 0) {
      setIngredientes(prev => {
        const compradosIds = compradosRef.current.map(item => {
          const base = item.includes('::') ? item.split('::')[0] : item;
          const limpio = base.trim().toLowerCase();
          return resolverIngredienteId(limpio) ?? limpio;
        });
        const nuevos = compradosIds.filter(i => !prev.includes(i));
        if (nuevos.length === 0) return prev;
        return [...prev, ...nuevos];
      });
    }

    setComprados([]);
    alert('🛒 Compra actualizada.\n\nLos ingredientes marcados ya están en tu despensa.');
  }, []);

  const prepararRecetas = confirmarCompra;

  // ====================================================
  // 👨‍🍳 PREPARAR RECETA
  // ====================================================

  const prepararReceta = useCallback((id: string, costoReceta: number) => {
    if (!id) return;
    setPresupuestoState(prev => Math.max(0, prev - costoReceta));
    const fecha = new Date().toISOString();
    setPreparaciones(prev => registrarPreparacion(prev, id, fecha));
    setCarrito(prev => prev.filter(item => item !== id));
    alert(`🍳 ¡Receta preparada!\n\nSe descontaron $${Math.round(costoReceta)} de tu presupuesto.`);
  }, []);

  // ====================================================
  // 🧩 MEMOIZACIÓN
  // ====================================================

  const dataValue = useMemo<IngredientesData>(() => ({
    ingredientes,
    favoritos,
    comprados,
    presupuesto,
    carrito,
    listaCompra,
    ultimaCompra,
    historial,
    preparaciones,
  }), [
    ingredientes, favoritos, comprados, presupuesto,
    carrito, listaCompra, ultimaCompra, historial, preparaciones,
  ]);

  const actionsValue = useMemo<IngredientesActions>(() => ({
    agregarIngrediente,
    eliminarIngrediente,
    toggleFavorito,
    toggleComprado,
    limpiarComprados,
    setPresupuesto,
    agregarAlCarrito,
    quitarDelCarrito,
    vaciarCarrito,
    agregarCompra,
    quitarCompra,
    vaciarCompra,
    marcarComprado,
    confirmarCompra,
    prepararRecetas,
    prepararReceta,
  }), [
    agregarIngrediente, eliminarIngrediente, toggleFavorito,
    toggleComprado, limpiarComprados, setPresupuesto,
    agregarAlCarrito, quitarDelCarrito, vaciarCarrito,
    agregarCompra, quitarCompra, vaciarCompra, marcarComprado,
    confirmarCompra, prepararRecetas, prepararReceta,
  ]);

  const combinedValue = useMemo<IngredientesContextType>(
    () => ({ ...dataValue, ...actionsValue }),
    [dataValue, actionsValue]
  );

  // ====================================================
  // 🌙 RENDER
  // ====================================================

  if (!hidratado) {
    return (
      <View style={{ flex: 1, backgroundColor: '#1D1410', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        {errorCarga ? (
          <>
            <Text style={{ color: '#FFF3DD', fontSize: 18, textAlign: 'center' }}>
              No pudimos cargar tu cocina
            </Text>
            <Text style={{ color: '#FFF3DD', fontSize: 15, textAlign: 'center', marginVertical: 16 }}>
              Tus datos guardados no se han reemplazado. Intenta cargarlos de nuevo.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => { setErrorCarga(false); setIntentoCarga(prev => prev + 1); }}
              style={{ padding: 16, backgroundColor: '#F2B35B', borderRadius: 12 }}
            >
              <Text>Volver a intentar</Text>
            </Pressable>
          </>
        ) : (
          <ActivityIndicator color="#F2B35B" accessibilityLabel="Cargando tu cocina" />
        )}
      </View>
    );
  }

  return (
    <IngredientesActionsContext.Provider value={actionsValue}>
      <IngredientesDataContext.Provider value={dataValue}>
        <IngredientesContext.Provider value={combinedValue}>
          {errorGuardado && (
            <View accessibilityLiveRegion="polite" style={{ backgroundColor: '#4C251C', padding: 16 }}>
              <Text style={{ color: '#FFF3DD', fontSize: 15 }}>
                No se guardaron los últimos cambios. Reintenta antes de cerrar la app.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setIntentoGuardado(prev => prev + 1)}
                style={{ paddingVertical: 12 }}
              >
                <Text style={{ color: '#F2B35B', fontSize: 16 }}>Reintentar guardado</Text>
              </Pressable>
            </View>
          )}
          {children}
        </IngredientesContext.Provider>
      </IngredientesDataContext.Provider>
    </IngredientesActionsContext.Provider>
  );
}

// ======================================================
// 🪝 HOOKS (LOS 3 EXPORTS QUE FALTABAN)
// ======================================================

/** API combinada — backward-compatible, re-renderiza con cualquier cambio */
export function useIngredientes(): IngredientesContextType {
  const context = useContext(IngredientesContext);
  if (!context) throw new Error('useIngredientes debe usarse dentro de IngredientesProvider');
  return context;
}

/** Solo estado — re-renderiza solo cuando cambian los datos */
export function useIngredientesData(): IngredientesData {
  const context = useContext(IngredientesDataContext);
  if (!context) throw new Error('useIngredientesData debe usarse dentro de IngredientesProvider');
  return context;
}

/** Solo acciones — NUNCA re-renderiza por cambios de datos (referencias estables) */
export function useIngredientesActions(): IngredientesActions {
  const context = useContext(IngredientesActionsContext);
  if (!context) throw new Error('useIngredientesActions debe usarse dentro de IngredientesProvider');
  return context;
}