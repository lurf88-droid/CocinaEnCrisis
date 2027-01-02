// services/nutricion.service.ts

import type { Receta } from '@/types/receta';
import {
  buscarNutricionIngrediente,
  type Nutricion100g,
} from '@/data/tabla-nutricional';

// ======================================================
// TIPOS
// ======================================================

export type NutricionReceta = {
  calorias: number;
  proteina: number;
  carbohidratos: number;
  grasa: number;
  fibra: number;

  // Por porción
  caloriasPorPorcion: number;
  proteinaPorPorcion: number;
  carbohidratosPorPorcion: number;
  grasaPorPorcion: number;
  fibraPorPorcion: number;

  // Metadatos
  porciones: number;
  ingredientesConDatos: number;
  ingredientesSinDatos: number;
  confianza: 'alta' | 'media' | 'baja';
};

export type NutricionDia = {
  kcal: number;
  prot: number;
  carb: number;
  grasa: number;
  fibra: number;
};

// ======================================================
// ⚖️ PESO APROXIMADO POR PIEZA (gramos)
// ======================================================
// Se incluye localmente para evitar fallos por require dinámico
// o por cambios en @/data/conversiones-unidades.

const PESO_POR_UNIDAD: Record<string, number> = {
  // Chiles secos
  chile_guajillo: 8,
  chile_ancho: 15,
  chile_pasilla: 12,
  chile_morita: 8,
  chile_mulato: 15,
  chipotle: 10,

  // Aromáticos
  ajo: 10,
  cebolla_blanca: 150,
  cebolla_morada: 150,
  laurel: 1,
  canela: 5,

  // Maíz y derivados
  tostada_maiz: 15,
  tortilla_maiz: 30,
  hoja_maiz: 5,

  // Frutas
  limon: 80,
  naranja: 180,
  naranja_agria: 180,
  aguacate: 200,
  manzana: 180,
  pera: 170,
  durazno: 150,
  granada: 250,

  // Verduras
  chayote: 350,
  jitomate: 120,
  tomate: 120,
  pepino: 250,
  papa: 180,
  zanahoria: 100,
  calabaza_italiana: 200,
  rabano: 30,
  chile_serrano: 12,
  chile_poblano: 120,
  elote: 250,

  // Envolturas
  hoja_maguey: 80,
  hoja_platano: 200,

  // Proteínas
  huevo: 50,
  pollo: 1800,
  pollo_entero: 1800,
  pechuga_pollo: 300,
  muslo_pollo: 200,
  pierna_pollo: 180,
  alas_pollo: 80,
  gallina: 2000,
  pavo: 5000,
  pechuga_pavo: 400,

  // Despensa
  pasta_lasagna: 15,

  // Conservas
  atun_lata: 140,

  // Caldos
  caldo_de_pollo: 1000,
  caldo_pollo: 1000,
  caldo_de_res: 1000,
  caldo_res: 1000,
  caldo_de_verduras: 1000,
  caldo_verduras: 1000,
};

// ======================================================
// 🔤 NORMALIZAR UNIDAD
// ======================================================

function normalizarUnidad(unidad: string): string {
  return String(unidad ?? '')
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function normalizarId(id: string): string {
  return String(id ?? '')
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-\s]+/g, '_');
}

// ======================================================
// 🔄 CONVERSIÓN DE UNIDADES A GRAMOS
// ======================================================

function convertirAGramos(
  ingredienteId: string,
  cantidad: number,
  unidad: string,
): number | null {
  if (!Number.isFinite(cantidad) || cantidad <= 0) return null;

  const u = normalizarUnidad(unidad);

  // Conversiones directas de peso / volumen
  if (
    u === 'kg' ||
    u === 'kilo' ||
    u === 'kilos' ||
    u === 'kilogramo' ||
    u === 'kilogramos'
  ) {
    return cantidad * 1000;
  }
  if (
    u === 'g' ||
    u === 'gr' ||
    u === 'grs' ||
    u === 'gramo' ||
    u === 'gramos'
  ) {
    return cantidad;
  }
  if (u === 'litro' || u === 'litros' || u === 'l' || u === 'lt') {
    return cantidad * 1000;
  }
  if (
    u === 'ml' ||
    u === 'mililitro' ||
    u === 'mililitros' ||
    u === 'cc'
  ) {
    return cantidad;
  }

  // Medidas caseras
  if (u === 'taza' || u === 'tazas') return cantidad * 240;
  if (
    u === 'cda' ||
    u === 'cdas' ||
    u === 'cucharada' ||
    u === 'cucharadas'
  ) {
    return cantidad * 15;
  }
  if (
    u === 'cdta' ||
    u === 'cdtas' ||
    u === 'cucharadita' ||
    u === 'cucharaditas'
  ) {
    return cantidad * 5;
  }

  // Pieza → gramos usando tabla local
  if (
    u === 'pieza' ||
    u === 'piezas' ||
    u === 'pza' ||
    u === 'pzas' ||
    u === 'unidad' ||
    u === 'unidades'
  ) {
    const idNorm = normalizarId(ingredienteId);
    const peso = PESO_POR_UNIDAD[idNorm] ?? PESO_POR_UNIDAD[ingredienteId] ?? null;

    if (typeof peso === 'number' && peso > 0) {
      return cantidad * peso;
    }
    return null;
  }

  // Lata (si aparece)
  if (u === 'lata' || u === 'latas') {
    const idNorm = normalizarId(ingredienteId);
    if (idNorm.includes('atun')) return cantidad * 140;
    return null;
  }

  return null;
}

// ======================================================
// CÁLCULO POR INGREDIENTE
// ======================================================

export function calcularNutricionIngrediente(
  ingredienteId: string,
  cantidad: number,
  unidad: string,
): {
  kcal: number;
  prot: number;
  carb: number;
  grasa: number;
  fibra: number;
} | null {
  const gramos = convertirAGramos(ingredienteId, cantidad, unidad);
  if (gramos === null || gramos <= 0) return null;

  const info: Nutricion100g | null = buscarNutricionIngrediente(ingredienteId);
  if (!info) return null;

  const factor = gramos / 100;

  return {
    kcal: info.kcal * factor,
    prot: info.prot * factor,
    carb: info.carb * factor,
    grasa: info.grasa * factor,
    fibra: (info.fibra ?? 0) * factor,
  };
}

// ======================================================
// CÁLCULO POR RECETA
// ======================================================

export function calcularNutricionReceta(receta: Receta): NutricionReceta {
  let kcal = 0;
  let prot = 0;
  let carb = 0;
  let grasa = 0;
  let fibra = 0;

  let conDatos = 0;
  let sinDatos = 0;

  // 🔒 guard defensivo: ingredientes puede faltar en datos corruptos
  for (const ing of receta.ingredientes ?? []) {
    const cantidadNum = typeof ing.cantidad === 'number' ? ing.cantidad : 0;
    const r = calcularNutricionIngrediente(ing.id, cantidadNum, ing.unidad);

    if (r) {
      kcal += r.kcal;
      prot += r.prot;
      carb += r.carb;
      grasa += r.grasa;
      fibra += r.fibra;
      conDatos++;
    } else {
      sinDatos++;
    }
  }

  const porciones = Math.max(1, receta.porciones ?? 1);

  const total = conDatos + sinDatos;
  const pctConDatos = total > 0 ? conDatos / total : 0;

  let confianza: 'alta' | 'media' | 'baja';
  if (pctConDatos >= 0.85) confianza = 'alta';
  else if (pctConDatos >= 0.5) confianza = 'media';
  else confianza = 'baja';

  return {
    calorias: Math.round(kcal),
    proteina: Math.round(prot),
    carbohidratos: Math.round(carb),
    grasa: Math.round(grasa),
    fibra: Math.round(fibra),

    caloriasPorPorcion: Math.round(kcal / porciones),
    proteinaPorPorcion: Math.round(prot / porciones),
    carbohidratosPorPorcion: Math.round(carb / porciones),
    grasaPorPorcion: Math.round(grasa / porciones),
    fibraPorPorcion: Math.round(fibra / porciones),

    porciones,
    ingredientesConDatos: conDatos,
    ingredientesSinDatos: sinDatos,
    confianza,
  };
}

// ======================================================
// CÁLCULO POR DÍA
// ======================================================

export function calcularNutricionDia(recetas: Receta[]): NutricionDia {
  let kcal = 0;
  let prot = 0;
  let carb = 0;
  let grasa = 0;
  let fibra = 0;

  for (const r of recetas ?? []) {
    const n = calcularNutricionReceta(r);
    kcal += n.caloriasPorPorcion;
    prot += n.proteinaPorPorcion;
    carb += n.carbohidratosPorPorcion;
    grasa += n.grasaPorPorcion;
    fibra += n.fibraPorPorcion;
  }

  return {
    kcal: Math.round(kcal),
    prot: Math.round(prot),
    carb: Math.round(carb),
    grasa: Math.round(grasa),
    fibra: Math.round(fibra),
  };
}

// ======================================================
// CÁLCULO POR SEMANA
// ======================================================

export type NutricionSemana = {
  dias: Record<string, NutricionDia>;
  totalSemanal: NutricionDia;
  promedioDiario: NutricionDia;
};

export function calcularNutricionSemana(
  dias: Record<string, Receta[]>,
): NutricionSemana {
  const diasNutricion: Record<string, NutricionDia> = {};
  let totalKcal = 0;
  let totalProt = 0;
  let totalCarb = 0;
  let totalGrasa = 0;
  let totalFibra = 0;

  let numDias = 0;

  for (const [nombreDia, recetas] of Object.entries(dias)) {
    if (!recetas || recetas.length === 0) {
      diasNutricion[nombreDia] = {
        kcal: 0,
        prot: 0,
        carb: 0,
        grasa: 0,
        fibra: 0,
      };
      continue;
    }

    const dia = calcularNutricionDia(recetas);
    diasNutricion[nombreDia] = dia;

    totalKcal += dia.kcal;
    totalProt += dia.prot;
    totalCarb += dia.carb;
    totalGrasa += dia.grasa;
    totalFibra += dia.fibra;
    numDias++;
  }

  const totalSemanal: NutricionDia = {
    kcal: Math.round(totalKcal),
    prot: Math.round(totalProt),
    carb: Math.round(totalCarb),
    grasa: Math.round(totalGrasa),
    fibra: Math.round(totalFibra),
  };

  const promedioDiario: NutricionDia = {
    kcal: numDias > 0 ? Math.round(totalKcal / numDias) : 0,
    prot: numDias > 0 ? Math.round(totalProt / numDias) : 0,
    carb: numDias > 0 ? Math.round(totalCarb / numDias) : 0,
    grasa: numDias > 0 ? Math.round(totalGrasa / numDias) : 0,
    fibra: numDias > 0 ? Math.round(totalFibra / numDias) : 0,
  };

  return {
    dias: diasNutricion,
    totalSemanal,
    promedioDiario,
  };
}

// ======================================================
// FORMATEO
// ======================================================

export function formatearMacro(
  valor: number,
  unidad: 'g' | 'kcal' = 'g',
): string {
  if (unidad === 'kcal') {
    return `${Math.round(valor).toLocaleString('es-MX')} kcal`;
  }
  return `${Math.round(valor)}g`;
}

export function formatearMacroCorto(
  valor: number,
  unidad: 'g' | 'kcal' = 'g',
): string {
  if (unidad === 'kcal') {
    // 🆕 valores < 100 kcal se muestran completos (evita "0k")
    if (valor < 100) return `${Math.round(valor)} kcal`;
    return `${Math.round(valor / 100) / 10}k`;
  }
  return `${Math.round(valor)}g`;
}

// ======================================================
// DISTRIBUCIÓN DE MACROS
// ======================================================

export type DistribucionMacros = {
  proteinaPct: number;
  carbosPct: number;
  grasaPct: number;
};

export function calcularDistribucionMacros(n: {
  proteina: number;
  carbohidratos: number;
  grasa: number;
}): DistribucionMacros {
  const kcalProt = n.proteina * 4;
  const kcalCarb = n.carbohidratos * 4;
  const kcalGrasa = n.grasa * 9;
  const total = kcalProt + kcalCarb + kcalGrasa;

  if (total === 0) {
    return { proteinaPct: 0, carbosPct: 0, grasaPct: 0 };
  }

  return {
    proteinaPct: Math.round((kcalProt / total) * 100),
    carbosPct: Math.round((kcalCarb / total) * 100),
    grasaPct: Math.round((kcalGrasa / total) * 100),
  };
}