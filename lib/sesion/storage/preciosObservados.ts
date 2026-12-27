// lib/sesion/storage/preciosObservados.ts

import type { PrecioObservado, UnidadBase } from '@/types/sesion';
import { STORAGE_KEYS } from '@/constants/storage';
import { guardarDato, cargarDato } from '@/services/storage.service';

/**
 * Tope de observaciones guardadas. Con 20 items/sesión × 5 sesiones/semana
 * = 100 precios/semana → 2000 = ~5 meses. Suficiente para medianas
 * estables sin inflar AsyncStorage.
 */
const MAX_PRECIOS = 2000;

/** Ver historialCompras.ts — misma razón (read-modify-write race). */
let queue: Promise<void> = Promise.resolve();

async function _agregarPreciosObservados(
  nuevos: PrecioObservado[],
): Promise<PrecioObservado[]> {
  const actual = await cargarPreciosObservados();

  const todos = [...actual, ...nuevos];

  // Más recientes primero — así el cap descarta los más viejos.
  todos.sort((a, b) => b.fecha.localeCompare(a.fecha));

  const capado = todos.slice(0, MAX_PRECIOS);
  await guardarDato(STORAGE_KEYS.PRECIOS_OBSERVADOS, capado);
  return capado;
}

export async function cargarPreciosObservados(): Promise<PrecioObservado[]> {
  const data = await cargarDato<PrecioObservado[]>(STORAGE_KEYS.PRECIOS_OBSERVADOS);
  if (!Array.isArray(data)) return [];
  return data;
}

export async function agregarPreciosObservados(
  nuevos: PrecioObservado[],
): Promise<PrecioObservado[]> {
  if (nuevos.length === 0) return cargarPreciosObservados();
  const next = queue.then(() => _agregarPreciosObservados(nuevos));
  queue = next.then(() => {}, () => {});
  return next;
}

export async function limpiarPreciosObservados(): Promise<void> {
  await guardarDato(STORAGE_KEYS.PRECIOS_OBSERVADOS, []);
}

// ======================================================
// 📊 CONSULTAS
// ======================================================

/**
 * Devuelve el precio mediano para un ingrediente+unidad.
 *
 * ¿Por qué mediana y no promedio?
 *   - El promedio se infla con outliers (un ticket caro de una
 *     tienda premium te arrastra el "precio típico" hacia arriba).
 *   - La mediana es robusta: si compras jitomate 5 veces a $40,
 *     $38, $42, $45, $40 → mediana $40. Un solo ticket a $80
 *     no la mueve.
 *
 * Devuelve `null` si no hay observaciones de esa combinación.
 * Con 1 sola observación devuelve ese precio (mejor que nada).
 */
export async function obtenerPrecioMediano(
  ingredienteId: string,
  unidadBase: UnidadBase,
): Promise<number | null> {
  const todos = await cargarPreciosObservados();
  const relevantes = todos.filter(
    p => p.ingredienteId === ingredienteId && p.unidadBase === unidadBase,
  );
  return calcularMedianaDeLista(relevantes.map(p => p.precioNormalizado));
}

/**
 * Devuelve la mediana por cada (ingrediente, unidadBase) que tengas
 * observado. Útil para una pantalla "mis precios aprendidos".
 */
export async function obtenerTodosLosPreciosMedianas(): Promise<
  Array<{
    ingredienteId: string;
    unidadBase: UnidadBase;
    precioMediano: number;
    observaciones: number;
  }>
> {
  const todos = await cargarPreciosObservados();

  const agrupados = new Map<string, PrecioObservado[]>();
  for (const p of todos) {
    const key = `${p.ingredienteId}::${p.unidadBase}`;
    const lista = agrupados.get(key) ?? [];
    lista.push(p);
    agrupados.set(key, lista);
  }

  const resultado = [];
  for (const lista of agrupados.values()) {
    const mediana = calcularMedianaDeLista(
      lista.map(p => p.precioNormalizado),
    );
    if (mediana === null) continue;
    resultado.push({
      ingredienteId: lista[0].ingredienteId,
      unidadBase: lista[0].unidadBase,
      precioMediano: mediana,
      observaciones: lista.length,
    });
  }

  return resultado.sort((a, b) =>
    a.ingredienteId.localeCompare(b.ingredienteId),
  );
}

// ======================================================
// 🛠 HELPERS
// ======================================================

function calcularMedianaDeLista(precios: number[]): number | null {
  const validos = precios
    .filter(n => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b);

  if (validos.length === 0) return null;
  if (validos.length === 1) return redondear2(validos[0]);

  const mid = Math.floor(validos.length / 2);
  const mediana =
    validos.length % 2 === 0
      ? (validos[mid - 1] + validos[mid]) / 2
      : validos[mid];

  return redondear2(mediana);
}

function redondear2(n: number): number {
  return Math.round(n * 100) / 100;
}