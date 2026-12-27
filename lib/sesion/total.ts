// lib/sesion/total.ts

import type { SesionCompra } from '@/types/sesion';

export function calcularTotalSesion(sesion: SesionCompra): number {
  let total = 0;
  for (const ticket of sesion.tickets) {
    for (const item of ticket.items) {
      if (
        item.confirmado &&
        typeof item.precioTotal === 'number' &&
        Number.isFinite(item.precioTotal) &&
        item.precioTotal > 0
      ) {
        total += item.precioTotal;
      }
    }
  }
  return total;
}