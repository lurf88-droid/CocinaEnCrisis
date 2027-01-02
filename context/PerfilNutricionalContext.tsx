// context/PerfilNutricionalContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  calcularObjetivos,
  OBJETIVOS,
  type ObjetivoNutricional,
  type PerfilNutricional,
} from '@/utils/objetivo-nutricional';

const STORAGE_KEY = '@chef_luna/perfil_nutricional';

type Ctx = {
  /** 🆕 siempre válido, nunca null */
  perfil: PerfilNutricional;
  objetivo: ObjetivoNutricional;
  setObjetivo: (o: ObjetivoNutricional, caloriasBase?: number) => void;
  cargando: boolean;
};

const PerfilNutricionalContext = createContext<Ctx | undefined>(undefined);

export function PerfilNutricionalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [objetivo, setObjetivoState] = useState<ObjetivoNutricional>('sin-objetivo');
  const [caloriasBase, setCaloriasBase] = useState(2000);
  const [cargando, setCargando] = useState(true);

  // ref para leer caloriasBase sin meterlo en deps de setObjetivo
  const caloriasBaseRef = useRef(caloriasBase);
  useEffect(() => {
    caloriasBaseRef.current = caloriasBase;
  }, [caloriasBase]);

  // 📥 Cargar perfil guardado
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (cancelled) return;
        if (raw) {
          const parsed = JSON.parse(raw);
          // 🔒 validar objetivo contra objetivos conocidos
          if (parsed?.objetivo && parsed.objetivo in OBJETIVOS) {
            setObjetivoState(parsed.objetivo);
          }
          if (parsed?.caloriasBase) {
            setCaloriasBase(parsed.caloriasBase);
          }
        }
      } catch (err) {
        if (__DEV__) {
          console.warn('[PerfilNutricional] Error leyendo storage:', err);
        }
        // defaults quedan como fallback
      } finally {
        if (!cancelled) setCargando(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // 🔄 Cambiar objetivo (setter estable — deps vacías)
  const setObjetivo = useCallback(
    (o: ObjetivoNutricional, base?: number) => {
      const nuevaBase = base ?? caloriasBaseRef.current;
      setObjetivoState(o);
      if (base !== undefined) {
        setCaloriasBase(base);
      }
      AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ objetivo: o, caloriasBase: nuevaBase }),
      ).catch((err) => {
        if (__DEV__) {
          console.warn('[PerfilNutricional] Error guardando:', err);
        }
      });
    },
    [],
  );

  // 🧮 Perfil calculado (siempre válido)
  const perfil = useMemo(
    () => calcularObjetivos(objetivo, caloriasBase),
    [objetivo, caloriasBase],
  );

  // 🧩 Value memoizado
  const value = useMemo<Ctx>(
    () => ({ perfil, objetivo, setObjetivo, cargando }),
    [perfil, objetivo, setObjetivo, cargando],
  );

  return (
    <PerfilNutricionalContext.Provider value={value}>
      {children}
    </PerfilNutricionalContext.Provider>
  );
}

export function usePerfilNutricional() {
  const ctx = useContext(PerfilNutricionalContext);
  if (!ctx) {
    throw new Error(
      'usePerfilNutricional debe usarse dentro de PerfilNutricionalProvider',
    );
  }
  return ctx;
}