// utils/precios-aprendidos.ts
import type {
  PrecioAprendido,
  CompraAprendida,
} from '@/context/PreciosAprendidosContext';

// ======================================================
// NORMALIZAR UNIDAD A BASE
// ======================================================

export function normalizarUnidadBase(cantidad: number, unidad: string): {
  cantidadBase: number;
  base: 'g' | 'ml' | 'pieza';
} {
  const u = unidad.toLowerCase().trim();
  if (u === 'kg') return { cantidadBase: cantidad * 1000, base: 'g' };
  if (u === 'g' || u === 'gr' || u === 'gramos') return { cantidadBase: cantidad, base: 'g' };
  if (u === 'l' || u === 'litro' || u === 'litros')
    return { cantidadBase: cantidad * 1000, base: 'ml' };
  if (u === 'ml' || u === 'mililitros') return { cantidadBase: cantidad, base: 'ml' };
  return { cantidadBase: cantidad, base: 'pieza' };
}

// ======================================================
// APLICAR OVERRIDE
// ======================================================

export function aplicarPrecioAprendido(
  ingredienteId: string,
  cantidad: number,
  unidad: string,
  costoBaseFallback: number,
  precios: Record<string, PrecioAprendido>,
): { costo: number; usadoPrecioReal: boolean; confianza: number } {
  const p = precios[ingredienteId];
  if (!p) return { costo: costoBaseFallback, usadoPrecioReal: false, confianza: 0 };

  const { cantidadBase } = normalizarUnidadBase(cantidad, unidad);
  const costo = p.precioPorUnidad * cantidadBase;
  return { costo, usadoPrecioReal: true, confianza: p.confianza };
}

// ======================================================
// COBERTURA
// ======================================================

export type CoberturaPrecios = {
  total: number;
  conPrecioReal: number;
  sinPrecioReal: number;
  pctCobertura: number;
  confianzaPromedio: number;
};

export function calcularCobertura(
  ingredientesIds: string[],
  precios: Record<string, PrecioAprendido>,
): CoberturaPrecios {
  let conPrecio = 0;
  let confianzaSum = 0;
  for (const id of ingredientesIds) {
    const p = precios[id];
    if (p) {
      conPrecio++;
      confianzaSum += p.confianza;
    }
  }
  const total = ingredientesIds.length;
  return {
    total,
    conPrecioReal: conPrecio,
    sinPrecioReal: total - conPrecio,
    pctCobertura: total > 0 ? (conPrecio / total) * 100 : 0,
    confianzaPromedio: conPrecio > 0 ? confianzaSum / conPrecio : 0,
  };
}

// ======================================================
// STATS COMPRAS
// ======================================================

export type StatsCompras = {
  totalCompras: number;
  gastoTotal: number;
  gastoPromedio: number;
  ingredientesUnicos: number;
  ultimaCompra: string | null;
};

export function calcularStatsCompras(compras: CompraAprendida[]): StatsCompras {
  if (compras.length === 0) {
    return {
      totalCompras: 0,
      gastoTotal: 0,
      gastoPromedio: 0,
      ingredientesUnicos: 0,
      ultimaCompra: null,
    };
  }
  const gastoTotal = compras.reduce((s, c) => s + c.total, 0);
  const ids = new Set<string>();
  for (const c of compras) for (const ing of c.ingredientes) ids.add(ing.ingredienteId);
  return {
    totalCompras: compras.length,
    gastoTotal,
    gastoPromedio: gastoTotal / compras.length,
    ingredientesUnicos: ids.size,
    ultimaCompra: compras[0]?.fecha ?? null,
  };
}

// ======================================================
// TOP INGREDIENTES
// ======================================================

export type TopIngrediente = {
  ingredienteId: string;
  gastoTotal: number;
  vecesComprado: number;
  precioPromedio: number;
};

export function topIngredientesPorGasto(
  compras: CompraAprendida[],
  limite = 5,
): TopIngrediente[] {
  const map = new Map<string, { gasto: number; veces: number; precioSum: number }>();
  for (const c of compras) {
    for (const ing of c.ingredientes) {
      const actual = map.get(ing.ingredienteId) ?? { gasto: 0, veces: 0, precioSum: 0 };
      actual.gasto += ing.precioTotal;
      actual.veces += 1;
      actual.precioSum += ing.cantidad > 0 ? ing.precioTotal / ing.cantidad : 0;
      map.set(ing.ingredienteId, actual);
    }
  }
  return [...map.entries()]
    .map(([ingredienteId, v]) => ({
      ingredienteId,
      gastoTotal: v.gasto,
      vecesComprado: v.veces,
      precioPromedio: v.veces > 0 ? v.precioSum / v.veces : 0,
    }))
    .sort((a, b) => b.gastoTotal - a.gastoTotal)
    .slice(0, limite);
}

// ======================================================
// ETIQUETA CONFIANZA
// ======================================================

export function etiquetaConfianza(confianza: number): {
  label: string;
  color: 'verde' | 'amarillo' | 'rojo';
} {
  if (confianza >= 75) return { label: 'Alta', color: 'verde' };
  if (confianza >= 50) return { label: 'Media', color: 'amarillo' };
  return { label: 'Baja', color: 'rojo' };
}