// lib/sesion/unidades.ts

import {
  normalizarUnidadConversion,
  convertirUnidadPorIngrediente,
} from '@/data/conversiones-unidades';

export interface CantidadNormalizada {
  cantidad: number;
  unidadBase: string;
}

export function normalizarCantidadBase(
  ingredienteId: string,
  cantidad: number,
  unidadOriginal: string,
): CantidadNormalizada {
  if (!Number.isFinite(cantidad) || cantidad <= 0) {
    return { cantidad: 0, unidadBase: normalizarUnidadConversion(unidadOriginal) };
  }

  const unidad = normalizarUnidadConversion(unidadOriginal);

  // Unidades estándar → forma base (kg, litro, pieza)
  if (unidad === 'kg') return { cantidad, unidadBase: 'kg' };
  if (unidad === 'g') return { cantidad: cantidad / 1000, unidadBase: 'kg' };
  if (unidad === 'litro') return { cantidad, unidadBase: 'litro' };
  if (unidad === 'ml') return { cantidad: cantidad / 1000, unidadBase: 'litro' };
  if (unidad === 'pieza') return { cantidad, unidadBase: 'pieza' };

  // Unidades caseras (cda, cdta, taza, pizca…) → usar factores por ingrediente
  const porIngrediente = convertirUnidadPorIngrediente(
    ingredienteId,
    cantidad,
    unidad,
  );
  if (porIngrediente) {
    const { cantidadBase, unidadBase } = porIngrediente;
    if (unidadBase === 'g') return { cantidad: cantidadBase / 1000, unidadBase: 'kg' };
    if (unidadBase === 'ml') return { cantidad: cantidadBase / 1000, unidadBase: 'litro' };
    return { cantidad: cantidadBase, unidadBase };
  }

  return { cantidad, unidadBase: unidad };
}

export function sonUnidadesCompatibles(a: string, b: string): boolean {
  return a === b;
}