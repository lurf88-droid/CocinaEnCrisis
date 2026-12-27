// constants/premium.ts

export type PlanId = 'mensual' | 'anual';

// ======================================================
// PRICING — fuente única de verdad
// ======================================================
export const PRICING: Record<
  PlanId,
  {
    precio: number;
    periodo: 'mes' | 'año';
    trialDias: number;
    ahorroPct: number;
    moneda: string;
  }
> = {
  mensual: {
    precio: 69,
    periodo: 'mes',
    trialDias: 7,
    ahorroPct: 0,
    moneda: 'MXN',
  },
  anual: {
    precio: 599,
    periodo: 'año',
    trialDias: 7,
    ahorroPct: 28, // 12×69 = 828; (828−599)/828 ≈ 27.7% ≈ 28%
    moneda: 'MXN',
  },
};

// ======================================================
// IDs DE PRODUCTOS — deben coincidir EXACTO con:
//   - Play Console → Suscripciones → Base plans
//   - App Store Connect → Suscripciones (iOS)
//   - RevenueCat → Products
// ======================================================
export const PRODUCT_IDS: Record<PlanId, string> = {
  mensual: 'chef_luna_mensual',
  anual: 'chef_luna_anual',
};

// ID del entitlement en RevenueCat
export const ENTITLEMENT_ID = 'premium';

// Límites de la versión gratis
export const LIMITE_GRATIS_PORCIONES = 4;

// ======================================================
// FEATURE FLAG DE BETA
// ======================================================
// En dev (__DEV__ === true): todos son premium automáticamente.
// En release (AAB/APK): __DEV__ === false → manda RevenueCat.
export const FORCE_PREMIUM_BETA = __DEV__;

// ======================================================
// HELPERS DE FORMATO
// ======================================================

/** "$69/mes" o "$599/año" */
export function formatearPrecioCorto(plan: PlanId): string {
  const p = PRICING[plan];
  return `$${p.precio}/${p.periodo}`;
}

/** "$69 MXN/mes" o "$599 MXN/año" */
export function formatearPrecioLargo(plan: PlanId): string {
  const p = PRICING[plan];
  return `$${p.precio} ${p.moneda}/${p.periodo}`;
}

/** Costo por día del plan (redondeado a 2 decimales) */
export function precioPorDia(plan: PlanId): number {
  const p = PRICING[plan];
  const dias = p.periodo === 'mes' ? 30 : 365;
  return Math.round((p.precio / dias) * 100) / 100;
}

/** "28%" o "" si no aplica */
export function textoAhorro(plan: PlanId): string {
  const pct = PRICING[plan].ahorroPct;
  return pct > 0 ? `${pct}%` : '';
}

// ======================================================
// COPY CENTRALIZADO — única fuente para alerts, banners y paywall
// Evita desincronización tipo "$40/mes" en alerta vs "$69/mes" real.
// ======================================================

export const PREMIUM_COPY = {
  // Precios formateados
  mensualCorto: formatearPrecioCorto('mensual'),
  anualCorto: formatearPrecioCorto('anual'),
  mensualLargo: formatearPrecioLargo('mensual'),
  anualLargo: formatearPrecioLargo('anual'),
  ahorroAnual: textoAhorro('anual'),
  porDiaMensual: `$${precioPorDia('mensual').toFixed(2)}`,
  porDiaAnual: `$${precioPorDia('anual').toFixed(2)}`,

  // Números crudos (para lógica, no copy)
  precioMensual: PRICING.mensual.precio,
  precioAnual: PRICING.anual.precio,
  trialDias: PRICING.mensual.trialDias,

  // ---------- ALERTS ----------
  /** Alerta de nutrición (gancho premium en menú semanal) */
  alertaNutricion: (objetivo?: string): string => {
    const objetivoTexto = objetivo
      ? `contra tu objetivo (${objetivo})`
      : 'contra tu objetivo';
    return (
      `🥗 Nutrición real es Premium\n\n` +
      `Analiza tu semana ${objetivoTexto}.\n` +
      `Calorías, proteína, carbos y grasa por día.\n\n` +
      `💰 ${formatearPrecioCorto('mensual')} · ` +
      `${PRICING.mensual.trialDias} días gratis · cancela cuando quieras.`
    );
  },

  /** Alerta de semana pro (generación inteligente) */
  alertaSemanaPro: (): string =>
    `✨ Semana con Chef Luna es Premium\n\n` +
    `Ya usaste tus generaciones gratis de este mes.\n` +
    `Hazte Premium para semanas ilimitadas optimizadas con lo que tienes en casa.\n\n` +
    `💰 ${formatearPrecioCorto('mensual')} · ` +
    `${PRICING.mensual.trialDias} días gratis · cancela cuando quieras.`,

  /** Alerta de objetivo personal (perfil) */
  alertaObjetivoPersonal: (): string =>
    `🎯 Objetivo personal es Premium\n\n` +
    `Desbloquea tu objetivo personal, calorías y macros diarios ` +
    `para que Chef Luna adapte tu menú.\n\n` +
    `💰 ${formatearPrecioCorto('mensual')} · ` +
    `${PRICING.mensual.trialDias} días gratis · cancela cuando quieras.`,

  /** Alerta de compartir lista (lista-compras) */
  alertaCompartirLista: (): string =>
    `📤 Compartir lista es Premium\n\n` +
    `Manda tu lista por WhatsApp, imprímela o llévala al súper sin señal.\n\n` +
    `💰 ${formatearPrecioCorto('mensual')} · ` +
    `${PRICING.mensual.trialDias} días gratis · cancela cuando quieras.`,

  /** Alerta genérica con CTA premium */
  alertaGenerica: (titulo: string, mensaje: string): string =>
    `${titulo}\n\n${mensaje}\n\n` +
    `💰 ${formatearPrecioCorto('mensual')} · ` +
    `${PRICING.mensual.trialDias} días gratis · cancela cuando quieras.`,

  // ---------- BANNERS ----------
  banner: {
    titulo: 'Chef Luna Premium',
    subtitulo: `Todo desbloqueado por ${formatearPrecioCorto('mensual')} · prueba ${PRICING.mensual.trialDias} días gratis`,
  },

  // ---------- PAYWALL ----------
  paywall: {
    titulo: 'Desbloquea todo Chef Luna',
    subtitulo: `Solo $${precioPorDia('mensual').toFixed(2)} al día. Cancela cuando quieras.`,
    ctaTrial: `Empezar ${PRICING.mensual.trialDias} días gratis`,
    ctaMensual: `Suscribirme ${formatearPrecioCorto('mensual')}`,
    ctaAnual: `Suscribirme ${formatearPrecioCorto('anual')} (ahorra ${textoAhorro('anual')})`,
    legal: 'Cargo a tu cuenta de Play Store. Renueva automáticamente. Cancela en Configuración.',
  },
} as const;

// ======================================================
// FEATURES — listado reutilizable en paywall y marketing
// ======================================================
export const FEATURES_PREMIUM = [
  {
    id: 'recetas_ilimitadas',
    titulo: 'Recetas ilimitadas',
    descripcion: 'Sin límite diario de recetas',
  },
  {
    id: 'menu_semanal',
    titulo: 'Menú semanal inteligente',
    descripcion: 'Generación ilimitada con tu despensa',
  },
  {
    id: 'nutricion',
    titulo: 'Nutrición real',
    descripcion: 'Calorías, macros y análisis contra tu objetivo',
  },
  {
    id: 'academia',
    titulo: 'Academia completa',
    descripcion: '50 lecciones de técnica y cocina mexicana',
  },
  {
    id: 'sin_anuncios',
    titulo: 'Sin anuncios',
    descripcion: 'Experiencia limpia',
  },
] as const;

// ======================================================
// ACADEMIA — GATING
// ======================================================

const TRACKS_GRATIS = ['fundamentos', 'mexico'] as const;

const LECCIONES_GRATIS_EXTRA = [
  'historia-cocina-francesa',
] as const;

export function esTrackGratis(trackId: string): boolean {
  return (TRACKS_GRATIS as readonly string[]).includes(trackId);
}

export function esLeccionGratisExtra(leccionId: string): boolean {
  return (LECCIONES_GRATIS_EXTRA as readonly string[]).includes(leccionId);
}

// ======================================================
// HELPERS DE PLAN
// ======================================================

export function getPlan(id: PlanId) {
  return PRICING[id];
}

export function getProductId(id: PlanId): string {
  return PRODUCT_IDS[id];
}

/**
 * Mapea el productId de RevenueCat/Play back al PlanId interno.
 *
 * En Android, RevenueCat devuelve el identificador con el base plan pegado:
 *   "chef_luna_mensual:mensual"
 *   "chef_luna_anual:anual"
 * En iOS suele venir sin sufijo:
 *   "chef_luna_mensual"
 *
 * Esta función normaliza ambos casos y devuelve el PlanId correcto.
 */
export function getPlanIdByProductId(productId: string): PlanId | null {
  const base = productId.split(':')[0];
  for (const key of Object.keys(PRODUCT_IDS) as PlanId[]) {
    if (PRODUCT_IDS[key] === base) return key;
  }
  return null;
}