// services/revenuecat.ts
import Purchases, {
  LOG_LEVEL,
  type PurchasesPackage,
  type CustomerInfo,
} from 'react-native-purchases';
import { Platform } from 'react-native';
import {
  ENTITLEMENT_ID,
  PRODUCT_IDS,
  type PlanId,
  getPlanIdByProductId,
} from '@/constants/premium';

// ======================================================
// CONFIG
// ======================================================

const RC_API_KEY =
  Platform.OS === 'ios'
    ? process.env.EXPO_PUBLIC_RC_KEY_IOS ?? ''
    : process.env.EXPO_PUBLIC_RC_KEY_ANDROID ??
      process.env.EXPO_PUBLIC_RC_KEY ??
      '';

let initialized = false;

// ======================================================
// DISPONIBILIDAD + INIT
// ======================================================

/** ¿Hay API key configurada? */
export function esRevenueCatDisponible(): boolean {
  return Boolean(RC_API_KEY);
}

export function initRevenueCat(): void {
  if (initialized) return;
  if (!RC_API_KEY) {
    console.warn(
      '[RevenueCat] API key no configurada. Define EXPO_PUBLIC_RC_KEY_ANDROID en .env',
    );
    return;
  }
  if (__DEV__) {
    Purchases.setLogLevel(LOG_LEVEL.DEBUG);
  }
  Purchases.configure({ apiKey: RC_API_KEY });
  initialized = true;
}

// ======================================================
// HELPERS DE ENTITLEMENT
// ======================================================

export function tienePremiumActivo(info: CustomerInfo): boolean {
  return Boolean(info.entitlements.active[ENTITLEMENT_ID]);
}

export function fechaExpiracionPremium(info: CustomerInfo): Date | null {
  const ent = info.entitlements.active[ENTITLEMENT_ID];
  if (!ent?.expirationDate) return null;
  return new Date(ent.expirationDate);
}

export function estaEnTrial(info: CustomerInfo): boolean {
  const ent = info.entitlements.active[ENTITLEMENT_ID];
  return ent?.periodType === 'TRIAL';
}

export function planActivo(info: CustomerInfo): PlanId | null {
  const ent = info.entitlements.active[ENTITLEMENT_ID];
  const productId = ent?.productIdentifier;
  if (!productId) return null;
  return getPlanIdByProductId(productId);
}

// ======================================================
// LECTURA
// ======================================================

export async function obtenerCustomerInfo(): Promise<CustomerInfo | null> {
  try {
    if (!initialized) initRevenueCat();
    return await Purchases.getCustomerInfo();
  } catch (e) {
    console.warn('[RevenueCat] Error obteniendo customer info:', e);
    return null;
  }
}

export async function esPremiumAhora(): Promise<boolean> {
  const info = await obtenerCustomerInfo();
  if (!info) return false;
  return tienePremiumActivo(info);
}

export async function obtenerPaquetes(): Promise<
  Partial<Record<PlanId, PurchasesPackage>>
> {
  try {
    if (!initialized) initRevenueCat();
    if (!RC_API_KEY) return {};
    const offerings = await Purchases.getOfferings();
    const pkgs = offerings.current?.availablePackages ?? [];
    const result: Partial<Record<PlanId, PurchasesPackage>> = {};
    for (const pkg of pkgs) {
      const planId = getPlanIdByProductId(pkg.product.identifier);
      if (planId) result[planId] = pkg;
    }
    return result;
  } catch (e) {
    console.warn('[RevenueCat] Error obteniendo paquetes:', e);
    return {};
  }
}

// ======================================================
// TIPOS DE RESULTADO
// ======================================================

export type MotivoFallo = 'cancelado' | 'no-disponible' | 'error';

export type ResultadoCompra =
  | { ok: true; info: CustomerInfo; esPremium: boolean; plan: PlanId | null }
  | { ok: false; motivo: MotivoFallo; mensaje: string };

export type ResultadoRestore =
  | { ok: true; info: CustomerInfo; esPremium: boolean; plan: PlanId | null }
  | { ok: false; motivo: MotivoFallo; mensaje: string };

// ======================================================
// COMPRA
// ======================================================

export async function comprarPlan(plan: PlanId): Promise<ResultadoCompra> {
  try {
    if (!initialized) initRevenueCat();
    if (!RC_API_KEY) {
      return {
        ok: false,
        motivo: 'no-disponible',
        mensaje: 'Las compras no están disponibles en este dispositivo.',
      };
    }

    const productId = PRODUCT_IDS[plan];
    const offerings = await Purchases.getOfferings();
    const current = offerings.current;

    if (!current) {
      return {
        ok: false,
        motivo: 'no-disponible',
        mensaje: 'No hay ofertas configuradas en RevenueCat.',
      };
    }

    // En Android, RevenueCat devuelve el identificador con el base plan pegado:
    //   "chef_luna_mensual:mensual"
    // Hay que aceptar ambas formas (con y sin sufijo).
    const pkg: PurchasesPackage | undefined = current.availablePackages.find(
      (p) =>
        p.product.identifier === productId ||
        p.product.identifier.startsWith(`${productId}:`),
    );

    if (!pkg) {
      return {
        ok: false,
        motivo: 'no-disponible',
        mensaje: `Producto ${productId} no encontrado en las ofertas.`,
      };
    }

    const { customerInfo } = await Purchases.purchasePackage(pkg);
    const esPremium = tienePremiumActivo(customerInfo);

    return {
      ok: true,
      info: customerInfo,
      esPremium,
      plan: esPremium ? planActivo(customerInfo) : null,
    };
  } catch (e: any) {
    if (e?.userCancelled) {
      return { ok: false, motivo: 'cancelado', mensaje: 'Compra cancelada.' };
    }
    return {
      ok: false,
      motivo: 'error',
      mensaje: e?.message ?? 'Error desconocido al comprar.',
    };
  }
}

// ======================================================
// RESTAURAR
// ======================================================

export async function restaurarCompras(): Promise<ResultadoRestore> {
  try {
    if (!initialized) initRevenueCat();
    if (!RC_API_KEY) {
      return {
        ok: false,
        motivo: 'no-disponible',
        mensaje: 'Las compras no están disponibles en este dispositivo.',
      };
    }
    const info = await Purchases.restorePurchases();
    const esPremium = tienePremiumActivo(info);
    return {
      ok: true,
      info,
      esPremium,
      plan: esPremium ? planActivo(info) : null,
    };
  } catch (e: any) {
    return {
      ok: false,
      motivo: 'error',
      mensaje: e?.message ?? 'No se pudieron restaurar las compras.',
    };
  }
}

// ======================================================
// RE-EXPORTS
// ======================================================

export { PRODUCT_IDS, ENTITLEMENT_ID };
export type { PlanId };
export type { CustomerInfo };
export type { PurchasesPackage };