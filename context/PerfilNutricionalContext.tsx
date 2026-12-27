import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  calcularObjetivos,
  type ObjetivoNutricional,
  type PerfilNutricional,
} from '@/utils/objetivo-nutricional';

const STORAGE_KEY = '@chef_luna/perfil_nutricional';

type Ctx = {
  perfil: PerfilNutricional | null;
  objetivo: ObjetivoNutricional;
  setObjetivo: (o: ObjetivoNutricional, caloriasBase?: number) => void;
  cargando: boolean;
};

const PerfilNutricionalContext = createContext<Ctx | undefined>(undefined);

export function PerfilNutricionalProvider({ children }: { children: React.ReactNode }) {
  const [objetivo, setObjetivoState] = useState<ObjetivoNutricional>('sin-objetivo');
  const [caloriasBase, setCaloriasBase] = useState(2000);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.objetivo) setObjetivoState(parsed.objetivo);
          if (parsed?.caloriasBase) setCaloriasBase(parsed.caloriasBase);
        }
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  const setObjetivo = useCallback((o: ObjetivoNutricional, base?: number) => {
    setObjetivoState(o);
    const nuevaBase = base ?? caloriasBase;
    if (base) setCaloriasBase(base);
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ objetivo: o, caloriasBase: nuevaBase }),
    ).catch(() => {});
  }, [caloriasBase]);

  const perfil = useMemo(
    () => calcularObjetivos(objetivo, caloriasBase),
    [objetivo, caloriasBase],
  );

  return (
    <PerfilNutricionalContext.Provider value={{ perfil, objetivo, setObjetivo, cargando }}>
      {children}
    </PerfilNutricionalContext.Provider>
  );
}

export function usePerfilNutricional() {
  const ctx = useContext(PerfilNutricionalContext);
  if (!ctx) throw new Error('usePerfilNutricional debe usarse dentro de PerfilNutricionalProvider');
  return ctx;
}