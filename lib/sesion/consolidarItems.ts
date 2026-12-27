// lib/sesion/consolidarItems.ts

import type {
  TicketEnSesion,
  ItemTicket,
  ItemConsolidado,
} from '@/types/sesion';
import { normalizarCantidadBase } from './unidades';

export function consolidarItems(
  tickets: TicketEnSesion[],
): ItemConsolidado[] {
  const itemsPorIngrediente = new Map<
    string,
    Array<{ item: ItemTicket; ticketId: string }>
  >();

  for (const ticket of tickets) {
    for (const item of ticket.items) {
      if (!item.confirmado) continue;
      const lista = itemsPorIngrediente.get(item.ingredienteId) ?? [];
      lista.push({ item, ticketId: ticket.id });
      itemsPorIngrediente.set(item.ingredienteId, lista);
    }
  }

  const resultado: ItemConsolidado[] = [];

  for (const [ingredienteId, entradas] of itemsPorIngrediente.entries()) {
    const nombre = entradas[0].item.nombre;

    const normalizados = entradas.map(({ item, ticketId }) => ({
      item,
      ticketId,
      norm: normalizarCantidadBase(item.ingredienteId, item.cantidad, item.unidad),
    }));

    const porUnidadBase = new Map<string, typeof normalizados>();
    for (const n of normalizados) {
      const grupo = porUnidadBase.get(n.norm.unidadBase) ?? [];
      grupo.push(n);
      porUnidadBase.set(n.norm.unidadBase, grupo);
    }

    if (porUnidadBase.size === 1) {
      const [, grupo] = Array.from(porUnidadBase.entries())[0];
      resultado.push(armarConsolidado(ingredienteId, nombre, grupo));
      continue;
    }

    const resumenConflicto = Array.from(porUnidadBase.entries())
      .map(([unidad, grupo]) => {
        const total = grupo.reduce((s, g) => s + g.norm.cantidad, 0);
        return `${redondear(total)} ${unidad}`;
      })
      .join(' + ');

    for (const [unidad, grupo] of porUnidadBase.entries()) {
      const consolidado = armarConsolidado(ingredienteId, nombre, grupo);
      consolidado.conflictos = [
        `${nombre}: ${resumenConflicto} (no reconciliable — revisa uno por uno)`,
      ];
      resultado.push(consolidado);
    }
  }

  return resultado;
}

function armarConsolidado(
  ingredienteId: string,
  nombre: string,
  grupo: Array<{
    item: ItemTicket;
    ticketId: string;
    norm: { cantidad: number; unidadBase: string };
  }>,
): ItemConsolidado {
  const cantidadTotal = grupo.reduce((s, g) => s + g.norm.cantidad, 0);

  const precios = grupo
    .map(g => g.item.precioTotal)
    .filter((p): p is number => typeof p === 'number' && Number.isFinite(p));

  const precioTotal =
    precios.length > 0 ? precios.reduce((a, b) => a + b, 0) : undefined;

  return {
    ingredienteId,
    nombre,
    cantidadTotal,
    unidad: grupo[0].norm.unidadBase,
    precioTotal,
    fuentesTickets: Array.from(new Set(grupo.map(g => g.ticketId))),
  };
}

function redondear(n: number): number {
  return Math.round(n * 1000) / 1000;
}