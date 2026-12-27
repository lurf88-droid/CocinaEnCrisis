// lib/sesion/storage/historialCompras.ts

import type { SesionCompra } from '@/types/sesion';
import { STORAGE_KEYS } from '@/constants/storage';
import { guardarDato, cargarDato } from '@/services/storage.service';

/**
 * Tope de sesiones en el historial. 500 sesiones ≈ 10 años de
 * compras semanales. Si se llena, se descarta la más vieja.
 * No es gating de premium — eso se hace en la UI mostrando solo
 * las recientes si el usuario es free.
 */
const MAX_SESIONES = 500;

/**
 * Cola de operaciones de escritura.
 *
 * PROBLEMA: agregar una sesión al historial es read-modify-write.
 * Si dos llamadas se hacen en paralelo (ej. usuario toca "Finalizar"
 * dos veces muy rápido), ambas leen el mismo estado base y escriben
 * su versión. La segunda pisa a la primera → perdemos una sesión.
 *
 * SOLUCIÓN: serializar con cola. La segunda llamada espera a que
 * la primera termine antes de leer. Es un mutex minimal en JS.
 */
let queue: Promise<void> = Promise.resolve();

async function _agregarSesionAHistorial(
  sesion: SesionCompra,
): Promise<SesionCompra[]> {
  const actual = await cargarHistorialCompras();

  const todos = [sesion, ...actual];

  // Ordenar por fecha descendente (más reciente primero).
  // Usa finalizadaEn, o iniciadaEn si finalizadaEn no existe
  // (defensivo: no debería pasar, pero por si acaso).
  todos.sort((a, b) => {
    const fa = a.finalizadaEn ?? a.iniciadaEn;
    const fb = b.finalizadaEn ?? b.iniciadaEn;
    return fb.localeCompare(fa);
  });

  const capado = todos.slice(0, MAX_SESIONES);
  await guardarDato(STORAGE_KEYS.HISTORIAL_COMPRAS, capado);
  return capado;
}

/** Carga todas las sesiones finalizadas, más recientes primero. */
export async function cargarHistorialCompras(): Promise<SesionCompra[]> {
  const data = await cargarDato<SesionCompra[]>(STORAGE_KEYS.HISTORIAL_COMPRAS);
  if (!Array.isArray(data)) return [];
  return data;
}

/** Agrega una sesión finalizada al historial. Serializado (ver queue). */
export async function agregarSesionAHistorial(
  sesion: SesionCompra,
): Promise<SesionCompra[]> {
  const next = queue.then(() => _agregarSesionAHistorial(sesion));
  // swallow errors en el queue para que las siguientes operaciones sigan
  queue = next.then(() => {}, () => {});
  return next;
}

/** Deja el historial vacío. Útil para "reset app data". */
export async function limpiarHistorialCompras(): Promise<void> {
  await guardarDato(STORAGE_KEYS.HISTORIAL_COMPRAS, []);
}

/**
 * Devuelve las sesiones cuyo `finalizadaEn` cae dentro del rango.
 * Usado para "gastaste $X esta semana / este mes".
 */
export async function obtenerSesionesEnRango(
  desde: Date,
  hasta: Date,
): Promise<SesionCompra[]> {
  const historial = await cargarHistorialCompras();
  return historial.filter(s => {
    if (!s.finalizadaEn) return false;
    const fecha = new Date(s.finalizadaEn);
    return fecha >= desde && fecha <= hasta;
  });
}