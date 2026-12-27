// lib/sesion/crearSesion.ts

import type { SesionCompra } from '@/types/sesion';
import { crearId } from './ids';

export function crearSesion(): SesionCompra {
  return {
    id: crearId('sesion'),
    iniciadaEn: new Date().toISOString(),
    estado: 'activa',
    tickets: [],
  };
}