// data/conversiones-unidades.ts

export const FACTORES_CONVERSION: Record<string, { base: string; factor: number }> = {
  // Peso
  kg: { base: 'g', factor: 1000 },
  g: { base: 'g', factor: 1 },
  mg: { base: 'g', factor: 0.001 },
  // Volumen
  l: { base: 'ml', factor: 1000 },
  lt: { base: 'ml', factor: 1000 },
  ml: { base: 'ml', factor: 1 },
  litro: { base: 'ml', factor: 1000 },
  // Piezas
  pieza: { base: 'pieza', factor: 1 },
  pz: { base: 'pieza', factor: 1 },
  unidad: { base: 'pieza', factor: 1 },
  // Unidades caseras genéricas (default volumen)
  cda: { base: 'ml', factor: 15 },
  cucharada: { base: 'ml', factor: 15 },
  cdta: { base: 'ml', factor: 5 },
  cucharadita: { base: 'ml', factor: 5 },
  taza: { base: 'ml', factor: 240 },
  pizca: { base: 'g', factor: 0.5 },
};

/**
 * Densidad en g/ml. Solo se usa cuando hay que cruzar
 * volumen (ml) ↔ peso (g), por ejemplo litro → kg.
 */
export const DENSIDADES_G_POR_ML: Record<string, number> = {
  aceite_vegetal: 0.92,
  aceite_oliva: 0.91,
  mayonesa: 0.93,
  catsup: 1.13,
  ketchup: 1.13,
  mostaza: 1.05,
  leche: 1.03,
  crema: 1.0,
  miel: 1.42,
  salsa_inglesa: 1.2,
  vinagre: 1.01,
  agua: 1.0,
  yogurt: 1.03,
};

/** Alias de IDs de ingredientes para no duplicar factores */
export const ALIAS_INGREDIENTES: Record<string, string> = {
  ketchup: 'catsup',
  catsup: 'catsup',
  // agrega aquí otros alias que tengas
};

export const FACTORES_POR_INGREDIENTE: Record<
  string,
  Record<string, { base: string; factor: number }>
> = {
  // ---- Densos: se miden en gramos ----
  mayonesa: {
    cda: { base: 'g', factor: 15 },
    cucharada: { base: 'g', factor: 15 },
    cdta: { base: 'g', factor: 5 },
    cucharadita: { base: 'g', factor: 5 },
    taza: { base: 'g', factor: 220 },
  },
  catsup: {
    cda: { base: 'g', factor: 17 },
    cdta: { base: 'g', factor: 6 },
    taza: { base: 'g', factor: 240 },
  },
  ketchup: {
    cda: { base: 'g', factor: 17 },
    cdta: { base: 'g', factor: 6 },
    taza: { base: 'g', factor: 240 },
  },
  mostaza: {
    cda: { base: 'g', factor: 16 },
    cdta: { base: 'g', factor: 5 },
  },
  harina: {
    cda: { base: 'g', factor: 8 },
    cdta: { base: 'g', factor: 3 },
    taza: { base: 'g', factor: 120 },
  },
  azucar: {
    cda: { base: 'g', factor: 12 },
    cdta: { base: 'g', factor: 4 },
    taza: { base: 'g', factor: 200 },
  },
  sal: {
    cda: { base: 'g', factor: 18 },
    cdta: { base: 'g', factor: 6 },
    pizca: { base: 'g', factor: 0.5 },
  },
  arroz: {
    taza: { base: 'g', factor: 185 },
    cda: { base: 'g', factor: 12 },
  },
  frijol: {
    taza: { base: 'g', factor: 190 },
    cda: { base: 'g', factor: 12 },
  },
  miel: {
    cda: { base: 'g', factor: 21 },
    taza: { base: 'g', factor: 340 },
  },
  chocolate_en_polvo: {
    cda: { base: 'g', factor: 5 },
    taza: { base: 'g', factor: 90 },
  },
  polvo_para_hornear: {
    cdta: { base: 'g', factor: 4 },
  },
  bicarbonato: {
    cdta: { base: 'g', factor: 5 },
  },
  levadura: {
    cdta: { base: 'g', factor: 3 },
  },
  aceite_vegetal: {
    cda: { base: 'ml', factor: 15 },
    cdta: { base: 'ml', factor: 5 },
    taza: { base: 'ml', factor: 240 },
  },
  aceite_oliva: {
    cda: { base: 'ml', factor: 15 },
    cdta: { base: 'ml', factor: 5 },
    taza: { base: 'ml', factor: 240 },
  },
};

export interface ConversionResultado {
  cantidadBase: number;
  unidadBase: string;
}

export function normalizarUnidadConversion(unidad: string): string {
  return (unidad ?? '').trim().toLowerCase();
}

function normalizarIngrediente(id?: string): string | undefined {
  if (!id) return undefined;
  return ALIAS_INGREDIENTES[id] ?? id;
}

export function convertirAUnidadBase(
  cantidad: number,
  unidad: string,
): ConversionResultado | null {
  const key = normalizarUnidadConversion(unidad);
  const f = FACTORES_CONVERSION[key];
  if (!f) return null;
  return {
    cantidadBase: cantidad * f.factor,
    unidadBase: f.base,
  };
}

/**
 * Convierte cantidad de `desde` a `hacia`.
 *
 * - Misma dimensión: ml↔ml, g↔g (usa factores genéricos o del ingrediente)
 * - Dimensión cruzada: ml↔g (usa DENSIDADES_G_POR_ML[ingrediente])
 *
 * Ejemplos:
 *   convertirUnidad(1, 'cda', 'litro', 'aceite_vegetal') // 0.015
 *   convertirUnidad(2, 'cda', 'kg', 'mayonesa')          // 0.03
 *   convertirUnidad(0.12, 'litro', 'kg', 'catsup')       // 0.1356
 */
export function convertirUnidad(
  cantidad: number,
  desde: string,
  hacia: string,
  ingredienteId?: string,
): number | null {
  const d = normalizarUnidadConversion(desde);
  const h = normalizarUnidadConversion(hacia);

  const ing = normalizarIngrediente(ingredienteId);
  const perIng = ing ? FACTORES_POR_INGREDIENTE[ing] : undefined;

  const fDesde = perIng?.[d] ?? FACTORES_CONVERSION[d];
  const fHacia = perIng?.[h] ?? FACTORES_CONVERSION[h];

  if (!fDesde || !fHacia) return null;

  const cantidadBase = cantidad * fDesde.factor;
  const baseDesde = fDesde.base;
  const baseHacia = fHacia.base;

  // Misma dimensión
  if (baseDesde === baseHacia) {
    return cantidadBase / fHacia.factor;
  }

  // Cruzada: ml ↔ g usando densidad del ingrediente
  const densidad = ing ? DENSIDADES_G_POR_ML[ing] : undefined;
  if (!densidad) return null;

  if (baseDesde === 'ml' && baseHacia === 'g') {
    const gramos = cantidadBase * densidad;
    return gramos / fHacia.factor;
  }

  if (baseDesde === 'g' && baseHacia === 'ml') {
    const ml = cantidadBase / densidad;
    return ml / fHacia.factor;
  }

  return null;
}

export function convertirUnidadPorIngrediente(
  ingredienteId: string,
  cantidad: number,
  unidad: string,
): ConversionResultado | null {
  const norm = normalizarUnidadConversion(unidad);
  const ing = normalizarIngrediente(ingredienteId) ?? ingredienteId;
  const porIng = FACTORES_POR_INGREDIENTE[ing]?.[norm];
  if (porIng) {
    return { cantidadBase: cantidad * porIng.factor, unidadBase: porIng.base };
  }
  return convertirAUnidadBase(cantidad, unidad);
}