// context/ChefModeContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from 'react';
import type { ChefMode } from '@/utils/chefMode';

type ChefModeCtx = {
  modo: ChefMode;
  setModo: (m: ChefMode) => void;
};

const ChefModeContext = createContext<ChefModeCtx | undefined>(undefined);

export function ChefModeProvider({ children }: { children: React.ReactNode }) {
  const [modo, setModoState] = useState<ChefMode>('crisis');
  const setModo = useCallback((m: ChefMode) => setModoState(m), []);
  const value = useMemo(() => ({ modo, setModo }), [modo, setModo]);

  return (
    <ChefModeContext.Provider value={value}>
      {children}
    </ChefModeContext.Provider>
  );
}

export function useChefMode() {
  const ctx = useContext(ChefModeContext);
  if (!ctx) {
    throw new Error('useChefMode debe usarse dentro de ChefModeProvider');
  }
  return ctx;
}