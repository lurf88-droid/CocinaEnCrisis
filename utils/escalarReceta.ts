// ======================================================
// 🍳 ESCALADO DE PORCIONES
// ======================================================
// Escala una receta de N porciones a M porciones.
// Requisito: cada ingrediente tiene cantidad numérica + unidad.
// (Ya lo tienes en tu tipo `IngredienteReceta` — el bug no es tuyo.)

import type { IngredienteReceta } from '@/types/receta';

// ======================================================
// 🧮 FACTOR
// ======================================================

export function calcularFactor(
  porcionesBase: number,
  porcionesNuevas: number,
): number {
  if (porcionesBase <= 0 || porcionesNuevas <= 0) return 1;
  return porcionesNuevas / porcionesBase;
}

// ======================================================
// 🧺 ESCALAR INGREDIENTES
// ======================================================

export function escalarIngredientes(
  ingredientes: IngredienteReceta[],
  porcionesBase: number,
  porcionesNuevas: number,
): IngredienteReceta[] {
  const factor = calcularFactor(porcionesBase, porcionesNuevas);
  return ingredientes.map((ing) => ({
    ...ing,
    cantidad: ing.cantidad * factor,
  }));
}

// ======================================================
// 📏 NORMALIZAR CANTIDAD PARA MOSTRAR
// ======================================================
// Reglas:
//  - kg pequeños (<1) → g (0.005 kg = 5 g)
//  - g grandes (>=1000) → kg (1500 g = 1.5 kg)
//  - L pequeños (<1) → ml
//  - ml grandes (>=1000) → L
//  - piezas → redondear a entero o medio (evita "3.75 chiles")
//  - otras (cucharada, taza, rama, manojo…) → 2 decimales

type CantidadNormalizada = {
  valor: number;
  unidad: string;
};

export function normalizarCantidad(
  cantidad: number,
  unidad: string,
): CantidadNormalizada {
  if (cantidad <= 0 || !Number.isFinite(cantidad)) {
    return { valor: 0, unidad };
  }

  const u = unidad.trim().toLowerCase();

  if (u === 'kg' || u === 'kilogramo' || u === 'kilo') {
    if (cantidad < 1) {
      return { valor: Math.round(cantidad * 1000), unidad: 'g' };
    }
    return { valor: Math.round(cantidad * 100) / 100, unidad: 'kg' };
  }

  if (u === 'g' || u === 'gramo' || u === 'gr') {
    if (cantidad >= 1000) {
      return { valor: Math.round((cantidad / 1000) * 100) / 100, unidad: 'kg' };
    }
    return { valor: Math.round(cantidad), unidad: 'g' };
  }

  if (u === 'l' || u === 'litro' || u === 'litros') {
    if (cantidad < 1) {
      return { valor: Math.round(cantidad * 1000), unidad: 'ml' };
    }
    return { valor: Math.round(cantidad * 100) / 100, unidad: 'L' };
  }

  if (u === 'ml' || u === 'mililitro') {
    if (cantidad >= 1000) {
      return { valor: Math.round((cantidad / 1000) * 100) / 100, unidad: 'L' };
    }
    return { valor: Math.round(cantidad), unidad: 'ml' };
  }

  if (u === 'pieza' || u === 'piezas' || u === 'pz' || u === 'u') {
    if (cantidad < 1) return { valor: 1, unidad };
    return { valor: Math.round(cantidad * 2) / 2, unidad };
  }

  // Otras unidades
  return { valor: Math.round(cantidad * 100) / 100, unidad };
}

// ======================================================
// 🎨 FORMATEAR CANTIDAD COMO STRING
// ======================================================

export function formatearCantidad(
  cantidad: number,
  unidad: string,
): string {
  const { valor, unidad: u } = normalizarCantidad(cantidad, unidad);

  if (valor % 1 === 0) {
    return `${valor} ${u}`;
  }

  // Quitar ceros al final: 0.50 → 0.5
  const formatted = valor.toFixed(2).replace(/\.?0+$/, '');
  return `${formatted} ${u}`;
}

// ======================================================
// 💰 ESCALAR COSTOS
// ======================================================

export type CostoEscalado = {
  costoTotal: number;
  costoPorPorcion: number;
  costoConMerma: number;
  costoPorPorcionConMerma: number;
};

/**
 * Escala costos.
 * - costoBase: costo de la receta a porcionesBase (costoTotal actual)
 * - mermaPorcentaje: % extra para desperdicio (default 15%)
 */
export function escalarCostos(
  costoBase: number,
  porcionesBase: number,
  porcionesNuevas: number,
  mermaPorcentaje: number = 15,
): CostoEscalado {
  const factor = calcularFactor(porcionesBase, porcionesNuevas);
  const costoTotal = costoBase * factor;
  const costoConMerma = costoTotal * (1 + mermaPorcentaje / 100);
  const costoPorPorcion = porcionesNuevas > 0 ? costoTotal / porcionesNuevas : 0;
  const costoPorPorcionConMerma =
    porcionesNuevas > 0 ? costoConMerma / porcionesNuevas : 0;

  return {
    costoTotal,
    costoPorPorcion,
    costoConMerma,
    costoPorPorcionConMerma,
  };
}

// ======================================================
// 👨‍🍳 MODO PROFESIONAL (margen, precio sugerido)
// ======================================================

export type ModoProfesional = {
  mermaPorcentaje: number;      // default 15
  multiplicadorPrecio: number;  // default 3 (regla chef clásica)
};

export type CosteoProfesional = CostoEscalado & {
  precioVentaPorPorcion: number;
  precioVentaTotal: number;
  margenPorPorcion: number;
  margenTotal: number;
  margenPorcentaje: number;
};

export function calcularCosteoProfesional(
  costoBase: number,
  porcionesBase: number,
  porcionesNuevas: number,
  opciones: Partial<ModoProfesional> = {},
): CosteoProfesional {
  const mermaPorcentaje = opciones.mermaPorcentaje ?? 15;
  const multiplicadorPrecio = opciones.multiplicadorPrecio ?? 3;

  const costos = escalarCostos(
    costoBase,
    porcionesBase,
    porcionesNuevas,
    mermaPorcentaje,
  );

  const precioVentaPorPorcion =
    costos.costoPorPorcionConMerma * multiplicadorPrecio;
  const precioVentaTotal = precioVentaPorPorcion * porcionesNuevas;
  const margenPorPorcion =
    precioVentaPorPorcion - costos.costoPorPorcionConMerma;
  const margenTotal = margenPorPorcion * porcionesNuevas;
  const margenPorcentaje =
    precioVentaTotal > 0 ? (margenTotal / precioVentaTotal) * 100 : 0;

  return {
    ...costos,
    precioVentaPorPorcion,
    precioVentaTotal,
    margenPorPorcion,
    margenTotal,
    margenPorcentaje,
  };
}

// ======================================================
// 🎯 PORCIONES COMUNES PARA SELECTOR
// ======================================================

export const PORCIONES_SUGERIDAS = [4, 10, 20, 50, 80, 100] as const;

export function porcionesParaSelector(porcionesBase: number): number[] {
  const set = new Set<number>([porcionesBase, ...PORCIONES_SUGERIDAS]);
  return [...set].sort((a, b) => a - b);
}