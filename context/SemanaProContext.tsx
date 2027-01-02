// context/SemanaProContext.tsx
import React, {
  createContext, useContext, useEffect, useState, useCallback, type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_ULTIMA = '@chef_luna_ultima_semana_pro';
const KEY_COUNTER = '@chef_luna_semanas_mes';
const KEY_AHORRO = '@chef_luna_ahorro_anual';

// Free: 1 generación inteligente al mes
export const LIMITE_FREE_POR_MES = 5;

export type SemanaProData = {
  generadaEn: string;
  ahorroEstimado: number;
  costoTotal: number;
  costoCompra: number;
  valorDespensa: number;
  diasCount: number;
  recetasUsadas: string[];
};

type SemanasMes = { mes: string; count: number };
type AhorroAnual = { year: number; total: number };

function mesActual(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}
function anioActual(): number {
  return new Date().getFullYear();
}

type SemanaProContextType = {
  ultimaSemana: SemanaProData | null;
  ahorroAcumulado: number;
  puedeGenerar: (isPremium: boolean) => { ok: boolean; restantes: number; limite: number };
  guardarGeneracion: (semana: SemanaProData) => Promise<void>;
  registrarConfirmacion: (montoAhorro: number) => Promise<void>;
  limpiarHistorial: () => Promise<void>;
};

const SemanaProContext = createContext<SemanaProContextType | undefined>(undefined);

export function SemanaProProvider({ children }: { children: ReactNode }) {
  const [ultimaSemana, setUltimaSemana] = useState<SemanaProData | null>(null);
  const [counter, setCounter] = useState<SemanasMes>({ mes: mesActual(), count: 0 });
  const [ahorroAnual, setAhorroAnual] = useState<AhorroAnual>({
    year: anioActual(),
    total: 0,
  });

  // Cargar de AsyncStorage
  useEffect(() => {
    const cargar = async () => {
      try {
        const [savedUltima, savedCounter, savedAhorro] = await Promise.all([
          AsyncStorage.getItem(KEY_ULTIMA),
          AsyncStorage.getItem(KEY_COUNTER),
          AsyncStorage.getItem(KEY_AHORRO),
        ]);

        if (savedUltima) {
          try { setUltimaSemana(JSON.parse(savedUltima)); } catch {}
        }

        if (savedCounter) {
          try {
            const parsed = JSON.parse(savedCounter) as SemanasMes;
            if (parsed.mes === mesActual()) {
              setCounter(parsed);
            } else {
              // Mes nuevo → reset
              const reset = { mes: mesActual(), count: 0 };
              setCounter(reset);
              await AsyncStorage.setItem(KEY_COUNTER, JSON.stringify(reset));
            }
          } catch {}
        }

        if (savedAhorro) {
          try {
            const parsed = JSON.parse(savedAhorro) as AhorroAnual;
            if (parsed.year === anioActual()) {
              setAhorroAnual(parsed);
            } else {
              // Año nuevo → reset
              const reset = { year: anioActual(), total: 0 };
              setAhorroAnual(reset);
              await AsyncStorage.setItem(KEY_AHORRO, JSON.stringify(reset));
            }
          } catch {}
        }
      } catch {}
    };
    cargar();
  }, []);

  const guardarGeneracion = useCallback(
    async (semana: SemanaProData) => {
      setUltimaSemana(semana);
      await AsyncStorage.setItem(KEY_ULTIMA, JSON.stringify(semana));

      const count = counter.mes === mesActual() ? counter.count + 1 : 1;
      const nuevo: SemanasMes = { mes: mesActual(), count };
      setCounter(nuevo);
      await AsyncStorage.setItem(KEY_COUNTER, JSON.stringify(nuevo));
    },
    [counter],
  );

  const registrarConfirmacion = useCallback(
    async (montoAhorro: number) => {
      if (montoAhorro <= 0) return;
      const base = ahorroAnual.year === anioActual() ? ahorroAnual.total : 0;
      const nuevo: AhorroAnual = {
        year: anioActual(),
        total: base + montoAhorro,
      };
      setAhorroAnual(nuevo);
      await AsyncStorage.setItem(KEY_AHORRO, JSON.stringify(nuevo));
    },
    [ahorroAnual],
  );

  const puedeGenerar = useCallback(
    (isPremium: boolean) => {
      if (isPremium) return { ok: true, restantes: -1, limite: -1 };
      const count = counter.mes === mesActual() ? counter.count : 0;
      const restantes = Math.max(0, LIMITE_FREE_POR_MES - count);
      return {
        ok: restantes > 0,
        restantes,
        limite: LIMITE_FREE_POR_MES,
      };
    },
    [counter],
  );

  const limpiarHistorial = useCallback(async () => {
    setUltimaSemana(null);
    await AsyncStorage.removeItem(KEY_ULTIMA);
  }, []);

  const ahorroAcumulado =
    ahorroAnual.year === anioActual() ? ahorroAnual.total : 0;

  return (
    <SemanaProContext.Provider
      value={{
        ultimaSemana,
        ahorroAcumulado,
        puedeGenerar,
        guardarGeneracion,
        registrarConfirmacion,
        limpiarHistorial,
      }}
    >
      {children}
    </SemanaProContext.Provider>
  );
}

export function useSemanaPro() {
  const ctx = useContext(SemanaProContext);
  if (!ctx) throw new Error('useSemanaPro debe usarse dentro de SemanaProProvider');
  return ctx;
}