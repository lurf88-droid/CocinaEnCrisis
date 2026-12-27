// lib/sesion/ids.ts

export function crearId(prefijo: 'sesion' | 'ticket' | 'item' | 'precio'): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefijo}_${ts}_${rand}`;
}