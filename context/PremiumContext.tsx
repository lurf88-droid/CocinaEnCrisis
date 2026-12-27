// context/PremiumContext.tsx
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import Purchases, {
  type CustomerInfo,
  type PurchasesPackage,
} from 'react-native-purchases';
import {
  initRevenueCat,
  obtenerCustomerInfo,
  obtenerPaquetes,
  comprarPlan,
  restaurarCompras,
  tienePremiumActivo,
  planActivo,
  esRevenueCatDisponible,
  type PlanId,
  type MotivoFallo,
} from '@/services/revenuecat';
import { FORCE_PREMIUM_BETA, LIMITE_GRATIS_PORCIONES } from '@/constants/premium';

// ======================================================
// TIPOS
// ======================================================

export type ResultadoAccion = {
  ok: boolean;
  motivo?: MotivoFallo;
  mensaje?: string;
};

type PremiumContextValue = {
  isPremium: boolean;
  loading: boolean;
  plan: PlanId | null;
  esBeta: boolean;
  rcDisponible: boolean;
  paquetes: Partial<Record<PlanId, PurchasesPackage>>;
  comprar: (plan: PlanId) => Promise<ResultadoAccion>;
  restaurar: () => Promise<ResultadoAccion>;
  refrescar: () => Promise<void>;
};

// ======================================================
// CONTEXT
// ======================================================

const PremiumContext = createContext<PremiumContextValue | undefined>(undefined);

// ======================================================
// PROVIDER
// ======================================================

export function PremiumProvider({ children }: { children: React.ReactNode }) {
  const [isPremium, setIsPremium] = useState(FORCE_PREMIUM_BETA);
  const [plan, setPlan] = useState<PlanId | null>(null);
  const [loading, setLoading] = useState(true);
  const [paquetes, setPaquetes] = useState<
    Partial<Record<PlanId, PurchasesPackage>>
  >({});
  const [rcDisponible, setRcDisponible] = useState(false);

  const esBeta = FORCE_PREMIUM_BETA;

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        initRevenueCat();
        const disponible = esRevenueCatDisponible();
        if (mounted) setRcDisponible(disponible);

        if (disponible && !FORCE_PREMIUM_BETA) {
          const [info, pkgs] = await Promise.all([
            obtenerCustomerInfo(),
            obtenerPaquetes(),
          ]);
          if (mounted) {
            if (info) {
              setIsPremium(tienePremiumActivo(info));
              setPlan(planActivo(info));
            }
            setPaquetes(pkgs);
          }
        }

        if (FORCE_PREMIUM_BETA && mounted) {
          setIsPremium(true);
        }
      } catch (e) {
        console.warn('[PremiumContext] error inicial:', e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    const listener = (info: CustomerInfo) => {
      setIsPremium(tienePremiumActivo(info));
      setPlan(planActivo(info));
    };
    Purchases.addCustomerInfoUpdateListener(listener);

    return () => {
      mounted = false;
      Purchases.removeCustomerInfoUpdateListener(listener);
    };
  }, []);

  const comprar = useCallback(async (p: PlanId): Promise<ResultadoAccion> => {
    const res = await comprarPlan(p);
    if (res.ok) {
      setIsPremium(res.esPremium);
      setPlan(res.plan);
      return { ok: true };
    }
    return { ok: false, motivo: res.motivo, mensaje: res.mensaje };
  }, []);

  const restaurar = useCallback(async (): Promise<ResultadoAccion> => {
    const res = await restaurarCompras();
    if (res.ok) {
      setIsPremium(res.esPremium);
      setPlan(res.plan);
      return { ok: true };
    }
    return { ok: false, motivo: res.motivo, mensaje: res.mensaje };
  }, []);

  const refrescar = useCallback(async () => {
    const info = await obtenerCustomerInfo();
    if (info) {
      setIsPremium(tienePremiumActivo(info));
      setPlan(planActivo(info));
    }
    const pkgs = await obtenerPaquetes();
    setPaquetes(pkgs);
  }, []);

  const value = useMemo(
    () => ({
      isPremium,
      loading,
      plan,
      esBeta,
      rcDisponible,
      paquetes,
      comprar,
      restaurar,
      refrescar,
    }),
    [
      isPremium,
      loading,
      plan,
      esBeta,
      rcDisponible,
      paquetes,
      comprar,
      restaurar,
      refrescar,
    ],
  );

  return (
    <PremiumContext.Provider value={value}>{children}</PremiumContext.Provider>
  );
}

// ======================================================
// HOOK
// ======================================================

export function usePremium() {
  const ctx = useContext(PremiumContext);
  if (!ctx) {
    throw new Error('usePremium debe usarse dentro de PremiumProvider');
  }
  return ctx;
}

// ======================================================
// HELPERS DE GATING — funciones puras standalone
// ======================================================

export function puedeUsarModoProfesional(isPremium: boolean): boolean {
  return isPremium;
}

/**
 * ¿El usuario puede escalar a N porciones?
 * - Premium: ilimitado
 * - Gratis: hasta LIMITE_GRATIS_PORCIONES (4)
 */
export function puedeEscalar(porciones: number, isPremium: boolean): boolean {
  if (isPremium) return true;
  return porciones <= LIMITE_GRATIS_PORCIONES;
}