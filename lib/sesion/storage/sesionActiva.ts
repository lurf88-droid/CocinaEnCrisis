// lib/sesion/storage/sesionActiva.ts

import type { SesionCompra } from '@/types/sesion';
import { STORAGE_KEYS } from '@/constants/storage';
import { guardarDato, cargarDato } from '@/services/storage.service';

/**
 * Guarda la sesión activa actual en AsyncStorage.
 *
 * Se llama en cada cambio de la sesión (autosave). El storage.service
 * ya serializa escrituras por clave, así que no hay race condition.
 */
export async function guardarSesionActiva(sesion: SesionCompra): Promise<void> {
  await guardarDato(STORAGE_KEYS.SESION_ACTIVA, sesion);
}

/**
 * Carga la sesión activa.
 *
 * Devuelve `null` si:
 *   - no hay sesión guardada
 *   - la sesión guardada NO está en estado 'activa'
 *     (ej: bug dejó una 'finalizada' guardada → la ignoramos)
 *
 * Esta validación defensiva evita que un bug de estado
 * contamine el flujo (ej: mostrar 'finalizada' como si fuera activa).
 */
export async function cargarSesionActiva(): Promise<SesionCompra | null> {
  const sesion = await cargarDato<SesionCompra>(STORAGE_KEYS.SESION_ACTIVA);
  if (!sesion) return null;
  if (sesion.estado !== 'activa') return null;
  return sesion;
}

/**
 * Borra la sesión activa.
 *
 * Truco: guardamos `null` en la key. En vez de hacer removeItem
 * directamente (que se saltaría la cola de serialización de writes
 * del storage.service), reutilizamos `guardarDato`. Consecuencia:
 * la key sigue existiendo en AsyncStorage pero con valor `null`,
 * y `cargarDato` la trata igual que "no existe".
 *
 * Costo: 4 bytes en disco. Beneficio: consistencia con la cola.
 */
export async function borrarSesionActiva(): Promise<void> {
  await guardarDato(STORAGE_KEYS.SESION_ACTIVA, null);
}