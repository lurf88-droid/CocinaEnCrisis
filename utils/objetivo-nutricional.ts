// utils/objetivo-nutricional.ts

import type { NutricionReceta, NutricionDia } from '@/services/nutricion.service';

// ======================================================
// TIPOS
// ======================================================

export type ObjetivoNutricional =
  | 'bajar-peso'
  | 'mantener'
  | 'ganar-musculo'
  | 'saludable'
  | 'sin-objetivo';

export type PerfilNutricional = {
  objetivo: ObjetivoNutricional;
  caloriasDiariasObjetivo: number;
  proteinaDiariaObjetivo: number;
  carbosDiariosObjetivo: number;
  grasaDiariaObjetivo: number;
  /** Objetivo diario de fibra en gramos */
  fibraDiariaObjetivo: number;
};

export type AnalisisNutricional = {
  objetivo: ObjetivoNutricional;
  cumple: boolean;
  kcalPromedio: number;
  kcalObjetivo: number;
  diffKcal: number;
  protPromedio: number;
  protObjetivo: number;
  diffProt: number;
  recomendacion: string;
  nivelCumplimiento: 'excelente' | 'bueno' | 'aceptable' | 'mejorable';
};

// ======================================================
// OBJETIVOS PREDEFINIDOS
// ======================================================

export const OBJETIVOS: Record<
  ObjetivoNutricional,
  { label: string; descripcion: string; emoji: string }
> = {
  'bajar-peso': {
    label: 'Bajar peso',
    descripcion: 'Déficit calórico moderado',
    emoji: '📉',
  },
  mantener: {
    label: 'Mantener',
    descripcion: 'Equilibrio calórico',
    emoji: '⚖️',
  },
  'ganar-musculo': {
    label: 'Ganar músculo',
    descripcion: 'Superávit + proteína alta',
    emoji: '💪',
  },
  saludable: {
    label: 'Comer saludable',
    descripcion: 'Balance sin objetivo de peso',
    emoji: '🥗',
  },
  'sin-objetivo': {
    label: 'Sin objetivo',
    descripcion: 'Solo comer rico',
    emoji: '🍽️',
  },
};

// ======================================================
// CÁLCULO DE OBJETIVOS (basado en TDEE aprox)
// ======================================================

/**
 * Calcula los objetivos diarios basados en el perfil del usuario.
 * No requiere peso/estatura (no los tenemos).
 *
 * Usa referencias generales:
 * - Ama de casa: 1,800 kcal/día
 * - Hombre adulto: 2,200 kcal/día
 * - Mujer adulta: 1,800 kcal/día
 * - Estudiante: 2,000 kcal/día
 */
export function calcularObjetivos(
  objetivo: ObjetivoNutricional,
  caloriasBase: number = 2000,
): PerfilNutricional {
  let kcal = caloriasBase;
  let protPct = 0.25;
  let carbPct = 0.45;
  let grasaPct = 0.30;
  // 🆕 objetivo de fibra en gramos por día
  let fibraG = 25;

  switch (objetivo) {
    case 'bajar-peso':
      kcal = caloriasBase * 0.8; // -20%
      protPct = 0.30;
      carbPct = 0.40;
      grasaPct = 0.30;
      fibraG = 25;
      break;

    case 'mantener':
      kcal = caloriasBase;
      protPct = 0.25;
      carbPct = 0.45;
      grasaPct = 0.30;
      fibraG = 25;
      break;

    case 'ganar-musculo':
      kcal = caloriasBase * 1.1; // +10%
      protPct = 0.35;
      carbPct = 0.45;
      grasaPct = 0.20;
      fibraG = 25;
      break;

    case 'saludable':
      kcal = caloriasBase;
      protPct = 0.25;
      carbPct = 0.50;
      grasaPct = 0.25;
      fibraG = 30; // 🆕 más énfasis en fibra
      break;

    case 'sin-objetivo':
    default:
      kcal = caloriasBase;
      protPct = 0.20;
      carbPct = 0.50;
      grasaPct = 0.30;
      fibraG = 25;
      break;
  }

  const protG = (kcal * protPct) / 4;
  const carbG = (kcal * carbPct) / 4;
  const grasaG = (kcal * grasaPct) / 9;

  return {
    objetivo,
    caloriasDiariasObjetivo: Math.round(kcal),
    proteinaDiariaObjetivo: Math.round(protG),
    carbosDiariosObjetivo: Math.round(carbG),
    grasaDiariaObjetivo: Math.round(grasaG),
    fibraDiariaObjetivo: fibraG,
  };
}

// ======================================================
// ANÁLISIS DE UNA SEMANA
// ======================================================

export function analizarSemana(
  promedioDiario: NutricionDia,
  perfil: PerfilNutricional,
): AnalisisNutricional {
  const diffKcal = promedioDiario.kcal - perfil.caloriasDiariasObjetivo;
  const diffProt = promedioDiario.prot - perfil.proteinaDiariaObjetivo;

  // 🔒 Guard contra división por cero
  const pctKcal =
    perfil.caloriasDiariasObjetivo > 0
      ? Math.abs(diffKcal) / perfil.caloriasDiariasObjetivo
      : 0;

  let nivel: 'excelente' | 'bueno' | 'aceptable' | 'mejorable';
  if (pctKcal <= 0.05) nivel = 'excelente';
  else if (pctKcal <= 0.10) nivel = 'bueno';
  else if (pctKcal <= 0.20) nivel = 'aceptable';
  else nivel = 'mejorable';

  const cumple =
    Math.abs(diffKcal) <= perfil.caloriasDiariasObjetivo * 0.15;

  let recomendacion = '';

  switch (perfil.objetivo) {
    case 'bajar-peso':
      if (diffKcal > 100) {
        recomendacion = `Estás ${diffKcal} kcal arriba del objetivo. Cambia 1 comida por una más ligera.`;
      } else if (diffKcal < -200) {
        recomendacion = `Estás ${Math.abs(diffKcal)} kcal abajo. Estás comiendo muy poco — sube a un snack saludable.`;
      } else {
        recomendacion = 'Perfecto. Estás en déficit calórico ideal.';
      }
      break;

    case 'ganar-musculo':
      if (diffProt < -20) {
        recomendacion = `Falta proteína (${Math.abs(diffProt)}g). Agrega huevo, pollo o leguminosas.`;
      } else if (diffKcal < -100) {
        recomendacion = `Estás ${Math.abs(diffKcal)} kcal abajo. Necesitas superávit para ganar músculo.`;
      } else {
        recomendacion = 'Vas bien. Sigue con la proteína alta y el superávit.';
      }
      break;

    case 'mantener':
      if (Math.abs(diffKcal) > 150) {
        recomendacion = `Estás ${diffKcal > 0 ? 'arriba' : 'abajo'} del objetivo calórico. Ajusta porciones.`;
      } else {
        recomendacion = 'Estás en mantenimiento. Mantén este patrón.';
      }
      break;

    case 'saludable':
      // 🆕 usa el objetivo del perfil en vez de 25 hardcodeado
      if (promedioDiario.fibra < perfil.fibraDiariaObjetivo) {
        recomendacion = `Fibra baja (${promedioDiario.fibra}g vs ${perfil.fibraDiariaObjetivo}g). Agrega más verduras y leguminosas.`;
      } else {
        recomendacion = 'Buen balance. Sigue con variedad de verduras y proteínas.';
      }
      break;

    default:
      recomendacion = 'Come rico y disfruta.';
  }

  return {
    objetivo: perfil.objetivo,
    cumple,
    kcalPromedio: promedioDiario.kcal,
    kcalObjetivo: perfil.caloriasDiariasObjetivo,
    diffKcal,
    protPromedio: promedioDiario.prot,
    protObjetivo: perfil.proteinaDiariaObjetivo,
    diffProt,
    recomendacion,
    nivelCumplimiento: nivel,
  };
}

// ======================================================
// FILTRO DE RECETAS POR OBJETIVO
// ======================================================

export function recetaCumpleObjetivo(
  nutricion: NutricionReceta,
  perfil: PerfilNutricional,
): boolean {
  switch (perfil.objetivo) {
    case 'bajar-peso':
      return nutricion.caloriasPorPorcion <= perfil.caloriasDiariasObjetivo * 0.4;

    case 'ganar-musculo':
      return nutricion.proteinaPorPorcion >= 20;

    case 'saludable':
      return nutricion.fibraPorPorcion >= 3;

    case 'mantener':
    case 'sin-objetivo':
    default:
      return true;
  }
}

export function puntuarReceta(
  nutricion: NutricionReceta,
  perfil: PerfilNutricional,
): number {
  let score = 50; // base

  // Bajar peso: menos calorías = más score
  if (perfil.objetivo === 'bajar-peso') {
    const ratio = nutricion.caloriasPorPorcion / perfil.caloriasDiariasObjetivo;
    if (ratio < 0.3) score += 30;
    else if (ratio < 0.4) score += 20;
    else if (ratio > 0.5) score -= 20;
  }

  // Ganar músculo: más proteína = más score
  if (perfil.objetivo === 'ganar-musculo') {
    if (nutricion.proteinaPorPorcion >= 30) score += 30;
    else if (nutricion.proteinaPorPorcion >= 20) score += 20;
    else if (nutricion.proteinaPorPorcion >= 15) score += 10;
    else score -= 10;
  }

  // Saludable: fibra = más score
  if (perfil.objetivo === 'saludable') {
    if (nutricion.fibraPorPorcion >= 5) score += 20;
    else if (nutricion.fibraPorPorcion >= 3) score += 10;
  }

  return Math.max(0, Math.min(100, score));
}