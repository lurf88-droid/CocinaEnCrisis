import type {
  RecetaConCosto,
  ResultadoBusqueda,
} from '@/types/receta';

import { resolverIngredienteId } from '@/utils/resolverIngrediente';
import { calcularCostoIngrediente } from '@/services/costos.service';
import { REGION_NACIONAL_ID, type RegionId } from '@/data/regiones-mexico';

const INGREDIENTES_ASUMIBLES = new Set<string>(['agua', 'sal']);
function esIngredienteAsumible(id: string): boolean {
  return INGREDIENTES_ASUMIBLES.has(id);
}

// 👇 CACHÉ PARA ACELERAR LA RESOLUCIÓN DE IDs
const cacheResolucion = new Map<string, string | null>();
function resolverIngredienteIdCache(texto: string): string | null {
  if (cacheResolucion.has(texto)) return cacheResolucion.get(texto)!;
  const res = resolverIngredienteId(texto);
  cacheResolucion.set(texto, res);
  return res;
}

// 👇 CACHÉ DE INGREDIENTES NECESARIOS POR RECETA
const cacheIngredientesNecesarios = new Map<string, string[]>();
function obtenerIngredientesNecesarios(receta: RecetaConCosto): string[] {
  if (cacheIngredientesNecesarios.has(receta.id)) {
    return cacheIngredientesNecesarios.get(receta.id)!;
  }

  const canonicos = receta.ingredientesClave
    .map(id => {
      const resuelto = resolverIngredienteIdCache(id);
   if (!resuelto) {
  if (__DEV__) {
    console.warn(
      `⚠️ Ingrediente inválido "${id}" en receta "${receta.titulo}"`
    );
  }

  return `__no_resuelto__:${id}`;
}
      return resuelto;
    })
    .filter((id): id is string => id !== null);

  const unicos = [...new Set(canonicos)];
  const filtrados = unicos.filter(id => !esIngredienteAsumible(id));

  cacheIngredientesNecesarios.set(receta.id, filtrados);
  return filtrados;
}

function calcularCostoFaltantes(receta: RecetaConCosto, faltantes: string[], regionId: RegionId): number {
  if (faltantes.length === 0) return 0;
  const idsFaltantes = new Set(faltantes);

  const costo = receta.ingredientes.reduce((total, ingrediente) => {
    // Usamos la versión con caché
    const idCanonico = resolverIngredienteIdCache(ingrediente.id);
    if (!idCanonico || !idsFaltantes.has(idCanonico)) return total;

    return total + calcularCostoIngrediente({ id: idCanonico, cantidad: ingrediente.cantidad, unidad: ingrediente.unidad }, regionId);
  }, 0);

  return Math.round(costo * 100) / 100;
}

export function evaluarReceta(
  receta: RecetaConCosto,
  ingredientesDisponibles: Set<string>,
  presupuesto: number,
  regionId: RegionId = REGION_NACIONAL_ID
): ResultadoBusqueda | null {
  const presupuestoSeguro = Number.isFinite(presupuesto) ? Math.max(0, presupuesto) : 0;

  if (!receta.ingredientesClave || receta.ingredientesClave.length === 0) return null;

  const ingredientesNecesarios = obtenerIngredientesNecesarios(receta);
  const faltantes = ingredientesNecesarios.filter(id => !ingredientesDisponibles.has(id));
  
  const coincidencias = ingredientesNecesarios.length - faltantes.length;
  const compatibilidad = ingredientesNecesarios.length === 0 ? 100 : Math.round((coincidencias / ingredientesNecesarios.length) * 100);

  let estadoReceta: 'lista' | 'casi' | 'faltante';
  if (faltantes.length === 0) estadoReceta = 'lista';
  else if (faltantes.length <= 2) estadoReceta = 'casi';
  else estadoReceta = 'faltante';

  const puedeCocinar = faltantes.length === 0;
const tieneIngredientesNoResueltos = faltantes.some(
  id => id.startsWith('__no_resuelto__:')
);

const costoFaltantes = calcularCostoFaltantes(
  receta,
  faltantes,
  regionId
);

const dentroPresupuesto =
  !tieneIngredientesNoResueltos &&
  costoFaltantes <= presupuestoSeguro;

  const razones: string[] = [];
  if (tieneIngredientesNoResueltos) {
  razones.push(
    'No se pudieron verificar todos los ingredientes de esta receta.'
  );
} else if (puedeCocinar) {
  razones.push(
    'Puedes cocinarla con lo que realmente tienes en tu despensa.'
  );
} else if (faltantes.length === 1) {
  razones.push('Solo te falta 1 ingrediente.');
}
  else if (faltantes.length === 2) razones.push('Solo te faltan 2 ingredientes.');
  else razones.push(`Te faltan ${faltantes.length} ingredientes.`);

  if (puedeCocinar) razones.push('No necesitas comprar nada para completar esta receta.');
  else if (dentroPresupuesto) razones.push(`La compra pendiente cuesta aprox $${Math.round(costoFaltantes)} y entra en tu presupuesto.`);
  else razones.push(`Necesitarías aprox $${Math.round(costoFaltantes)} para completar esta receta.`);

  if (receta.tiempoMinutos <= 15) razones.push('Es una preparación muy rápida.');
  else if (receta.tiempoMinutos <= 30) razones.push('Tiene un tiempo de preparación razonable.');

  return {
    ...receta,
    estadoReceta,
    coincidencias,
    totalIngredientes: ingredientesNecesarios.length,
    compatibilidad,
    faltantes,
    costoFaltantes,
    puedeCocinar,
    dentroPresupuesto,
    razones,
  } satisfies ResultadoBusqueda;
}

export function buscarRecetas(
  ingredientesUsuario: string[],
  presupuesto: number,
  recetasConCosto: RecetaConCosto[],
  regionId: RegionId = REGION_NACIONAL_ID
): ResultadoBusqueda[] {
  
  const idsUsuario = ingredientesUsuario.map(id => resolverIngredienteIdCache(id)).filter((id): id is string => id !== null);
  const ingredientesUnicos = [...new Set(idsUsuario)];
  const ingredientesDisponibles = new Set(ingredientesUnicos);

  const resultados = recetasConCosto
    .map(receta => evaluarReceta(receta, ingredientesDisponibles, presupuesto, regionId))
    .filter((receta): receta is ResultadoBusqueda => receta !== null);

  const resultadosUtiles = resultados.filter(receta => {
    if (ingredientesUnicos.length === 0) return true;
    if (receta.totalIngredientes === 0) return true;
    if (receta.coincidencias > 0) return true;
    return receta.faltantes.length === 1;
  });

  return resultadosUtiles.sort((a, b) => {
    if (a.puedeCocinar !== b.puedeCocinar) return a.puedeCocinar ? -1 : 1;
    if (a.dentroPresupuesto !== b.dentroPresupuesto) return a.dentroPresupuesto ? -1 : 1;
    if (a.faltantes.length !== b.faltantes.length) return a.faltantes.length - b.faltantes.length;
    if (a.costoFaltantes !== b.costoFaltantes) return a.costoFaltantes - b.costoFaltantes;
    if (b.compatibilidad !== a.compatibilidad) return b.compatibilidad - a.compatibilidad;
    if (a.tiempoMinutos !== b.tiempoMinutos) return a.tiempoMinutos - b.tiempoMinutos;
    return a.costoTotal - b.costoTotal;
  });
}