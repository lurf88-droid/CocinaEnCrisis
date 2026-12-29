
// services/semana.service.ts

import { ChefEngine } from '@/services/chef-engine';
import type { ResultadoBusqueda } from '@/types/receta';

export type DiaSemana =
  | 'Lunes'
  | 'Martes'
  | 'Miércoles'
  | 'Jueves'
  | 'Viernes'
  | 'Sábado'
  | 'Domingo';

export type ChefMode = 'crisis' | 'ahorro' | 'rapido' | 'antojo';

export type DiaPropuesto = {
  dia: DiaSemana;
  recetaId: string;
  titulo: string;
  costoTotal: number;
  costoFaltantes: number;
  compatibilidad: number;
  tiempoMinutos: number;
  porciones: number;
  puedeCocinar: boolean;
  faltantes: string[];
  modo: ChefMode;
};

export type SemanaPropuesta = {
  dias: DiaPropuesto[];
  costoTotal: number;
  costoCompra: number;
  valorDespensa: number;
  ahorroEstimado: number;
  faltantesUnicos: string[];
  generadaEn: string;
  presupuestoSemanal: number;
};

// ======================================================
// CONFIGURACIÓN SEMANAL
// ======================================================

const PLAN_SEMANA: ReadonlyArray<{
  dia: DiaSemana;
  modo: ChefMode;
}> = [
  { dia: 'Lunes', modo: 'ahorro' },
  { dia: 'Martes', modo: 'crisis' },
  { dia: 'Miércoles', modo: 'ahorro' },
  { dia: 'Jueves', modo: 'rapido' },
  { dia: 'Viernes', modo: 'antojo' },
  { dia: 'Sábado', modo: 'antojo' },
  { dia: 'Domingo', modo: 'ahorro' },
];

const TOLERANCIA_PRESUPUESTO = 1.15;

// ======================================================
// VALIDACIONES
// ======================================================

function esCostoValido(costo: number): boolean {
  return Number.isFinite(costo) && costo >= 0;
}

function esRecetaValida(r: ResultadoBusqueda): boolean {
  return (
    typeof r.id === 'string' &&
    r.id.trim().length > 0 &&
    typeof r.titulo === 'string' &&
    r.titulo.trim().length > 0 &&
    esCostoValido(r.costoTotal) &&
    esCostoValido(r.costoFaltantes)
  );
}

// ======================================================
// FILTRO DE COMIDAS PRINCIPALES
// ======================================================

function esComidaPrincipal(r: ResultadoBusqueda): boolean {
  if (r.rolCulinario) {
    return r.rolCulinario === 'plato_principal';
  }

  return (
    r.categoria === 'desayuno' ||
    r.categoria === 'comida' ||
    r.categoria === 'cena'
  );
}

// ======================================================
// UTILIDADES
// ======================================================

function obtenerRecetasDisponibles(
  recetas: ResultadoBusqueda[],
  usadas: Set<string>
): ResultadoBusqueda[] {
  return recetas.filter(r => !usadas.has(r.id));
}

function obtenerRecetaMasEconomica(
  recetas: ResultadoBusqueda[]
): ResultadoBusqueda | undefined {
  return recetas.reduce<ResultadoBusqueda | undefined>(
    (mejor, actual) => {
      if (!mejor || actual.costoTotal < mejor.costoTotal) {
        return actual;
      }

      return mejor;
    },
    undefined
  );
}

function obtenerPool(
  recetas: ResultadoBusqueda[],
  usadas: Set<string>,
  presupuestoRestante: number
): ResultadoBusqueda[] {
  const disponibles = obtenerRecetasDisponibles(recetas, usadas);

  // Prioridad 1: recetas que caben en el presupuesto.
  const dentroPresupuesto = disponibles.filter(
    r => r.costoTotal <= presupuestoRestante
  );

  if (dentroPresupuesto.length > 0) {
    return dentroPresupuesto;
  }

  // Prioridad 2: tolerancia máxima del 15%.
  const tolerancia = disponibles.filter(
    r =>
      r.costoTotal <=
      presupuestoRestante * TOLERANCIA_PRESUPUESTO
  );

  if (tolerancia.length > 0) {
    return tolerancia;
  }

  // Prioridad 3: la opción más económica disponible.
  if (disponibles.length > 0) {
    const economica = obtenerRecetaMasEconomica(disponibles);
    return economica ? [economica] : [];
  }

  // Prioridad 4: permitir repetir la receta más económica.
  const repeticion = obtenerRecetaMasEconomica(recetas);

  return repeticion ? [repeticion] : [];
}

// ======================================================
// GENERADOR SEMANAL
// ======================================================

export function generarSemana({
  resultados,
  presupuesto,
  diasOcupados = [],
}: {
  resultados: ResultadoBusqueda[];
  presupuesto: number;
  diasOcupados?: DiaSemana[];
}): SemanaPropuesta | null {

  // 1. Validar entrada.
  if (
    !Array.isArray(resultados) ||
    resultados.length === 0 ||
    !Number.isFinite(presupuesto) ||
    presupuesto < 0
  ) {
    return null;
  }

  // 2. Eliminar recetas inválidas y duplicados por ID.
  const recetasValidas = Array.from(
    new Map(
      resultados
        .filter(esRecetaValida)
        .map(r => [r.id, r])
    ).values()
  );

  if (recetasValidas.length === 0) {
    return null;
  }

  // 3. Priorizar platos principales.
  const principales = recetasValidas.filter(esComidaPrincipal);

  const comidas =
    principales.length > 0
      ? principales
      : recetasValidas;

  // 4. Identificar días disponibles.
  const ocupados = new Set(diasOcupados);

  const diasLibres = PLAN_SEMANA.filter(
    ({ dia }) => !ocupados.has(dia)
  );

  if (diasLibres.length === 0) {
    return null;
  }

  // 5. Inicializar planificación.
  const usadas = new Set<string>();
  const dias: DiaPropuesto[] = [];

  let restante = presupuesto;

  // 6. Generar propuestas.
  for (const { dia, modo } of diasLibres) {

    const pool = obtenerPool(
      comidas,
      usadas,
      restante
    );

    if (pool.length === 0) {
      continue;
    }

    // ChefEngine conserva la decisión según el modo.
    const mejor =
      ChefEngine.mejorReceta(pool, modo) ??
      pool[0];

    if (!mejor) {
      continue;
    }

    // Registrar receta utilizada.
    usadas.add(mejor.id);

    // Normalizar datos de salida.
    const costoTotal = mejor.costoTotal;
    const costoFaltantes = mejor.costoFaltantes;

    const faltantes = Array.isArray(mejor.faltantes)
      ? mejor.faltantes
      : [];

    dias.push({
      dia,
      recetaId: mejor.id,
      titulo: mejor.titulo,
      costoTotal,
      costoFaltantes,
      compatibilidad: Number.isFinite(mejor.compatibilidad)
        ? mejor.compatibilidad
        : 0,
      tiempoMinutos: Number.isFinite(mejor.tiempoMinutos)
        ? mejor.tiempoMinutos
        : 0,
      porciones: mejor.porciones ?? 2,
      puedeCocinar: mejor.puedeCocinar,
      faltantes,
      modo,
    });

    // Evitar presupuestos negativos.
    restante = Math.max(0, restante - costoTotal);
  }

  if (dias.length === 0) {
    return null;
  }

  // ====================================================
  // 7. RESUMEN ECONÓMICO
  // ====================================================

  const costoTotal = dias.reduce(
    (total, dia) => total + dia.costoTotal,
    0
  );

  const costoCompra = dias.reduce(
    (total, dia) => total + dia.costoFaltantes,
    0
  );

  // Valor de los ingredientes disponibles en despensa.
  const valorDespensa = Math.max(
    0,
    costoTotal - costoCompra
  );

  // ====================================================
  // 8. FALTANTES ÚNICOS
  // ====================================================

  const faltantesMap = new Map<string, string>();

  dias.forEach(dia => {
    dia.faltantes.forEach(faltante => {
      const clave = faltante
        .trim()
        .toLocaleLowerCase('es-MX');

      if (clave && !faltantesMap.has(clave)) {
        faltantesMap.set(clave, faltante.trim());
      }
    });
  });

  const faltantesUnicos = Array.from(
    faltantesMap.values()
  );

  // ====================================================
  // 9. RESULTADO FINAL
  // ====================================================

  return {
    dias,
    costoTotal,
    costoCompra,
    valorDespensa,

    // Se conserva por compatibilidad con la interfaz.
    // Representa valor de despensa, no ahorro monetario real.
    ahorroEstimado: valorDespensa,

    faltantesUnicos,
    generadaEn: new Date().toISOString(),
    presupuestoSemanal: presupuesto,
  };
}
