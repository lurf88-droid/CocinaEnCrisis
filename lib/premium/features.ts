// lib/premium/features.ts
// Fuente única de verdad del sistema premium.

export type PremiumFeature =
  | 'unlimited_tickets'
  | 'expiry_alerts'
  | 'anti_waste_recipes'
  | 'weekly_plan'
  | 'price_comparison'
  | 'spending_analytics'
  | 'share_receipt'
  | 'full_crisis_mode'
  | 'full_history'
  | 'multi_ticket';

export const FREE_TICKETS_PER_MONTH = 5;
export const FREE_HISTORY_LIMIT = 5;
export const FREE_CRISIS_RECIPES = 3;

export const PREMIUM_PRICE_MXN = 69;
export const PREMIUM_ANNUAL_PRICE_MXN = 599;

export const FEATURE_COPY: Record<
  PremiumFeature,
  { titulo: string; copy: string; beneficio: string }
> = {
  unlimited_tickets: {
    titulo: 'Escaneos ilimitados',
    copy: 'Escanea todos los tickets que quieras al mes. Sin límite.',
    beneficio: 'Ahorra tiempo cada vez que compras',
  },
  expiry_alerts: {
    titulo: 'Alertas de caducidad',
    copy: 'Chef Luna te avisa 7, 3 y 1 día antes de que un producto se eche a perder.',
    beneficio: 'Deja de tirar comida',
  },
  anti_waste_recipes: {
    titulo: 'Recetas anti-desperdicio',
    copy: 'Chef Luna prioriza recetas con los productos que están por caducar.',
    beneficio: 'Cocina lo que tienes antes de perderlo',
  },
  weekly_plan: {
    titulo: 'Plan semanal automático',
    copy: '7 días, 7 recetas, 1 lista de compras. Generado al finalizar tu compra.',
    beneficio: 'Ya no piensas qué cocinar',
  },
  price_comparison: {
    titulo: 'Comparador de precios',
    copy: 'Descubre en qué tienda te sale más barato cada producto.',
    beneficio: 'Ahorra $200+ al mes en tu súper',
  },
  spending_analytics: {
    titulo: 'Análisis de gastos',
    copy: 'Mira en qué se va tu dinero: por categoría, tienda y mes.',
    beneficio: 'Controla tu presupuesto real',
  },
  share_receipt: {
    titulo: 'Compartir recibo',
    copy: 'Genera una imagen bonita de tu compra para compartir.',
    beneficio: 'Presume lo que cocinas',
  },
  full_crisis_mode: {
    titulo: 'Chef Luna completo',
    copy: 'Acceso a todas las recomendaciones, no solo las 3 principales.',
    beneficio: 'Más opciones para decidir',
  },
  full_history: {
    titulo: 'Historial ilimitado',
    copy: 'Todas tus compras guardadas para siempre.',
    beneficio: 'Consulta lo que compraste cuando quieras',
  },
  multi_ticket: {
    titulo: 'Multi-ticket',
    copy: 'Escanea varios tickets en una misma sesión de compra.',
    beneficio: 'Compra en 3 tiendas sin perder el hilo',
  },
};