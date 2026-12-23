// context/PremiumContext.tsx
import React, { createContext, useContext, useMemo, type ReactNode } from 'react';
import {
  FORCE_PREMIUM_BETA,
  TRACKS_GRATIS,
  LECCIONES_GRATIS_EXTRA,
  LIMITE_GRATIS_PORCIONES,
} from '@/constants/premium';

type PremiumEstado = 'unknown' | 'free' | 'premium';

type PremiumContextType = {
  isPremium: boolean;
  estado: PremiumEstado;
  esBeta: boolean;
  setPremiumManual: (premium: boolean) => void;
  refrescar: () => Promise<void>;
};

const PremiumContext = createContext<PremiumContextType | undefined>(undefined);

export function PremiumProvider({ children }: { children: ReactNode }) {
  const [premiumManualState, setPremiumManualState] = React.useState<
    boolean | null
  >(null);

  const isPremium = useMemo(() => {
    if (FORCE_PREMIUM_BETA) return true;
    if (premiumManualState !== null) return premiumManualState;
    // TODO producción: leer de RevenueCat
    return false;
  }, [premiumManualState]);

  const estado: PremiumEstado = FORCE_PREMIUM_BETA
    ? 'premium'
    : isPremium
      ? 'premium'
      : 'free';

  const setPremiumManual = (premium: boolean) => {
    if (FORCE_PREMIUM_BETA) {
      if (__DEV__) {
        console.warn(
          '[Premium] setPremiumManual ignorado: FORCE_PREMIUM_BETA = true',
        );
      }
      return;
    }
    setPremiumManualState(premium);
  };

  const refrescar = async () => {
    if (FORCE_PREMIUM_BETA) return;
    // TODO producción: await Purchases.shared.getCustomerInfo()
  };

  const value: PremiumContextType = {
    isPremium,
    estado,
    esBeta: FORCE_PREMIUM_BETA,
    setPremiumManual,
    refrescar,
  };

  return (
    <PremiumContext.Provider value={value}>
      {children}
    </PremiumContext.Provider>
  );
}

export function usePremium(): PremiumContextType {
  const ctx = useContext(PremiumContext);
  if (!ctx) {
    throw new Error(
      'usePremium debe usarse dentro de <PremiumProvider>. ' +
        'Verifica que PremiumProvider esté en el layout raíz.',
    );
  }
  return ctx;
}

export function puedeVerLeccion(
  leccionId: string,
  trackId: string,
  isPremium: boolean,
): boolean {
  if (isPremium) return true;
  if ((TRACKS_GRATIS as readonly string[]).includes(trackId)) return true;
  if ((LECCIONES_GRATIS_EXTRA as readonly string[]).includes(leccionId)) {
    return true;
  }
  return false;
}

export function puedeEscalar(
  porciones: number,
  isPremium: boolean,
): boolean {
  if (isPremium) return true;
  return porciones <= LIMITE_GRATIS_PORCIONES;
}

export function puedeUsarModoProfesional(isPremium: boolean): boolean {
  return isPremium;
}