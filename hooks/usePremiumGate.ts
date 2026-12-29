// hooks/usePremiumGate.ts
// Adaptado a tu PremiumContext. Considera esBeta como acceso total.

import { useCallback } from 'react';
import { router } from 'expo-router';
import { usePremium } from '@/context/PremiumContext';
import type { PremiumFeature } from '@/lib/premium/features';

export function usePremiumGate() {
  const { isPremium, esBeta } = usePremium();
  const tieneAcceso = isPremium || esBeta;

  const canUse = useCallback(
    (_feature: PremiumFeature): boolean => tieneAcceso,
    [tieneAcceso],
  );

  const requirePremium = useCallback(
    (feature: PremiumFeature): boolean => {
      if (tieneAcceso) return true;
      router.push({ pathname: '/premium', params: { feature } });
      return false;
    },
    [tieneAcceso],
  );

  return { tieneAcceso, canUse, requirePremium };
}