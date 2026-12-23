// constants/premium.ts

export const FORCE_PREMIUM_BETA = true;

export const LIMITE_GRATIS_PORCIONES = 10;
export const LIMITE_PREMIUM_PORCIONES = 500;

// 🇲🇽 Todo lo mexicano + fundamentos = gratis para siempre
export const TRACKS_GRATIS = [
  'mexico',
  'fundamentos',
  'salsas',
] as const;

export type TrackGratis = (typeof TRACKS_GRATIS)[number];

// Ya no necesitamos lecciones sueltas gratis: todo México/Salsas/Fundamentos lo es
export const LECCIONES_GRATIS_EXTRA = [] as const;

// ======================================================
// PLANES
// ======================================================

export type PlanId = 'mensual' | 'anual' | 'lifetime';

export const PLANES: Record<
  PlanId,
  {
    nombre: string;
    descripcion: string;
    precioReferencia: string;
    badge?: string;
  }
> = {
  mensual: {
    nombre: 'Mensual',
    descripcion: 'Cancela cuando quieras',
    precioReferencia: '$49 MXN / mes',
  },
  anual: {
    nombre: 'Anual',
    descripcion: 'Ahorra 2 meses',
    precioReferencia: '$499 MXN / año',
    badge: 'MÁS POPULAR',
  },
  lifetime: {
    nombre: 'De por vida',
    descripcion: 'Pago único, para siempre',
    precioReferencia: '$999 MXN',
    badge: 'MEJOR VALOR',
  },
};