// services/revenuecat.ts
import Purchases, {
  LOG_LEVEL,
  type PurchasesPackage,
  type CustomerInfo,
} from 'react-native-purchases';
import { Platform } from 'react-native';
import { isRunningInExpoGo } from 'expo';
import {
  ENTITLEMENT_ID,
  PRODUCT_IDS,
  type PlanId,
  getPlanIdByProductId,
} from '@/constants/premium';

// ======================================================
// CONFIG
// ======================================================

// Detección fiable de Expo Go usando la API oficial de Expo.
const esExpoGo = isRunningInExpoGo();

// En Expo Go SIEMPRE se usa la llave Test Store (test_...).
// En build nativa se usa la llave de la plataforma correspondiente.
const RC_API_KEY = esExpoGo
  ? process.env.EXPO_PUBLIC_RC_KEY_TEST ?? ''
  : Platform.select({
      ios: process.env.EXPO_PUBLIC_RC_KEY_IOS ?? '',
      android:
        process.env.EXPO_PUBLIC_RC_KEY_ANDROID ??
        process.env.EXPO_PUBLIC_RC_KEY ??
        '',
      default: '',
    }) as string;

// Simulación SOLO en desarrollo dentro de Expo Go.
// En development build / producción es false y usa RevenueCat real.
const SIMULAR_COMPRA_EXPO_GO = __DEV__ && esExpoGo;

let initialized = false;

// ======================================================
// SIMULACIÓN (solo Expo Go en desarrollo)
// ======================================================

function crearCustomerInfoSimulado(plan: PlanId): CustomerInfo {
  const now = new Date();
  const exp = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 días
  const productId = PRODUCT_IDS[plan];

  return {
    entitlements: {
      active: {
        [ENTITLEMENT_ID]: {
          identifier: ENTITLEMENT_ID,
          isActive: true,
          willRenew: true,
          periodType: 'TRIAL',
          latestPurchaseDate: now.toISOString(),
          originalPurchaseDate: now.toISOString(),
          expirationDate: exp.toISOString(),
          store: 'TEST_STORE',
          productIdentifier: productId,
          isSandbox: true,
          unsubscribeDetectedAt: null,
          billingIssueDetectedAt: null,
          ownershipType: 'PURCHASED',
        },
      },
      all: {},
    },
    activeSubscriptions: [productId],
    allPurchasedProductIdentifiers: [productId],
    latestExpirationDate: exp.toISOString(),
    firstSeen: now.toISOString(),
    originalAppUserId: '$RCAnonymousID:simulated',
    requestDate: now.toISOString(),
    allExpirationDates: { [productId]: exp.toISOString() },
    allPurchaseDates: { [productId]: now.toISOString() },
    originalApplicationVersion: null,
    originalPurchaseDate: now.toISOString(),
    managementURL: null,
    nonSubscriptionTransactions: [],
    subscriptionsByProductIdentifier: {},
  } as unknown as CustomerInfo;
}

function crearPaqueteSimulado(plan: PlanId): PurchasesPackage {
  const productId = PRODUCT_IDS[plan];
  const esAnual = plan === 'anual';

  return {
    identifier: `$rc_${plan}`,
    packageType: esAnual ? 'ANNUAL' : 'MONTHLY',
    product: {
      identifier: productId,
      title: esAnual ? 'Anual' : 'Mensual',
      description: 'Simulado en Expo Go (dev)',
      price: esAnual ? 599 : 69,
      priceString: esAnual ? '$599' : '$69',
      currencyCode: 'MXN',
      introPrice: null,
      discounts: null,
      productCategory: null,
      productType: 'AUTO_RENEWABLE_SUBSCRIPTION',
      subscriptionPeriod: esAnual ? 'P1Y' : 'P1M',
      defaultOption: null,
      subscriptionOptions: null,
    },
    offeringIdentifier: 'default',
  } as unknown as PurchasesPackage;
}

function paquetesSimulados(): Partial<Record<PlanId, PurchasesPackage>> {
  return {
    mensual: crearPaqueteSimulado('mensual'),
    anual: crearPaqueteSimulado('anual'),
  };
}

// ======================================================
// DISPONIBILIDAD + INIT
// ======================================================

export function esRevenueCatDisponible(): boolean {
  return Boolean(RC_API_KEY) || SIMULAR_COMPRA_EXPO_GO;
}

export function initRevenueCat(): void {
  if (initialized) return;

  // Diagnóstico (bórralo cuando ya funcione)
  console.log('[RevenueCat] esExpoGo =', esExpoGo);
  console.log(
    '[RevenueCat] RC_API_KEY prefijo =',
    RC_API_KEY ? RC_API_KEY.slice(0, 6) + '...' : 'undefined',
  );

  // Si estamos simulando en Expo Go y no hay key, no hace falta configurar.
  if (SIMULAR_COMPRA_EXPO_GO && !RC_API_KEY) {
    console.log('[RevenueCat] Modo simulado Expo Go sin API key.');
    initialized = true;
    return;
  }

  if (!RC_API_KEY) {
    console.warn(
      esExpoGo
        ? '[RevenueCat] Falta EXPO_PUBLIC_RC_KEY_TEST en .env. En Expo Go debes usar una Test Store API Key (test_...).'
        : '[RevenueCat] API key no configurada. Define EXPO_PUBLIC_RC_KEY_ANDROID (o EXPO_PUBLIC_RC_KEY_IOS) en .env',
    );
    return;
  }

  // Guard: en Expo Go solo se permite una llave test_...
  if (esExpoGo && !RC_API_KEY.startsWith('test_')) {
    console.warn(
      '[RevenueCat] En Expo Go solo se permite una llave Test Store (test_...). ' +
        'Revisa tu .env y usa EXPO_PUBLIC_RC_KEY_TEST.',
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
    if (!RC_API_KEY) return null;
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
  // En Expo Go (dev) devolvemos paquetes simulados si RevenueCat no los da.
  if (SIMULAR_COMPRA_EXPO_GO) {
    try {
      if (!initialized) initRevenueCat();
      if (!RC_API_KEY) return paquetesSimulados();

      const offerings = await Purchases.getOfferings();
      const pkgs = offerings.current?.availablePackages ?? [];
      if (pkgs.length === 0) {
        console.log('[RevenueCat] Paquetes simulados en Expo Go (dev).');
        return paquetesSimulados();
      }
    } catch (e) {
      console.warn('[RevenueCat] Error obteniendo paquetes (simulación):', e);
      return paquetesSimulados();
    }
  }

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
  if (SIMULAR_COMPRA_EXPO_GO) {
    console.log(`[RevenueCat] Simulando compra "${plan}" en Expo Go (dev).`);
    await new Promise((r) => setTimeout(r, 600));

    return {
      ok: true,
      info: crearCustomerInfoSimulado(plan),
      esPremium: true,
      plan,
    };
  }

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
  if (SIMULAR_COMPRA_EXPO_GO) {
    console.log('[RevenueCat] Simulando restore en Expo Go (dev).');
    await new Promise((r) => setTimeout(r, 400));

    return {
      ok: true,
      info: crearCustomerInfoSimulado('mensual'),
      esPremium: true,
      plan: 'mensual',
    };
  }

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