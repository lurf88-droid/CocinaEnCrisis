// lib/sesion/finalizarCompra.ts

import type {
  SesionCompra,
  ItemConsolidado,
  PrecioObservado,
  ResumenFinalizacion,
} from '@/types/sesion';
import { consolidarItems } from './consolidarItems';
import { normalizarCantidadBase } from './unidades';
import { crearId } from './ids';

export interface FinalizarCompraResultado {
  sesion: SesionCompra;
  resumen: ResumenFinalizacion;
  consolidados: ItemConsolidado[];
  preciosObservados: PrecioObservado[];
}

export function finalizarCompra(
  sesion: SesionCompra,
): FinalizarCompraResultado {
  if (sesion.estado !== 'activa') {
    throw new Error(
      `No se puede finalizar una sesión en estado "${sesion.estado}"`,
    );
  }

  const consolidados = consolidarItems(sesion.tickets);

  const ingredientesAgregados = Array.from(
    new Set(consolidados.map(c => c.ingredienteId)),
  );

  const preciosObservados = generarPreciosObservados(sesion);

  const totalConfirmados = sesion.tickets.reduce(
    (s, t) => s + t.items.filter(i => i.confirmado).length,
    0,
  );
  const duplicadosConsolidados =
    Math.max(0, totalConfirmados - ingredientesAgregados.length);

  const conflictosUnidades = consolidados.reduce(
    (s, c) => s + (c.conflictos?.length ?? 0),
    0,
  );

  const totalGastado = consolidados.reduce(
    (s, c) => s + (c.precioTotal ?? 0),
    0,
  );

  const resumen: ResumenFinalizacion = {
    sesionId: sesion.id,
    ingredientesAgregados,
    totalGastado,
    ticketsCount: sesion.tickets.length,
    duplicadosConsolidados,
    conflictosUnidades,
    preciosActualizados: preciosObservados.length,
  };

  const sesionFinalizada: SesionCompra = {
    ...sesion,
    estado: 'finalizada',
    finalizadaEn: new Date().toISOString(),
  };

  return {
    sesion: sesionFinalizada,
    resumen,
    consolidados,
    preciosObservados,
  };
}

function generarPreciosObservados(
  sesion: SesionCompra,
): PrecioObservado[] {
  const resultado: PrecioObservado[] = [];

  for (const ticket of sesion.tickets) {
    for (const item of ticket.items) {
      if (!item.confirmado) continue;
      if (typeof item.precioTotal !== 'number' || item.precioTotal <= 0) continue;
      if (item.cantidad <= 0) continue;

      const norm = normalizarCantidadBase(
        item.ingredienteId,
        item.cantidad,
        item.unidad,
      );
      if (norm.cantidad <= 0) continue;

      const precioNormalizado = item.precioTotal / norm.cantidad;

      resultado.push({
        id: crearId('precio'),
        ingredienteId: item.ingredienteId,
        precioNormalizado,
        unidadBase: norm.unidadBase,
        precioTotal: item.precioTotal,
        cantidadOriginal: item.cantidad,
        unidadOriginal: item.unidad,
        tienda: ticket.tienda,
        fecha: ticket.fecha,
        sesionId: sesion.id,
        ticketId: ticket.id,
      });
    }
  }

  return resultado;
}