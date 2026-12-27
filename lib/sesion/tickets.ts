// lib/sesion/tickets.ts

import type {
  SesionCompra,
  TicketEnSesion,
  ItemTicket,
  FuenteItem,
} from '@/types/sesion';
import { crearId } from './ids';

export function crearItem(params: {
  ingredienteId: string;
  nombre: string;
  cantidad: number;
  unidad: string;
  precioTotal?: number;
  fuente: FuenteItem;
  noCatalogado?: boolean;
  raw?: string;
}): ItemTicket {
  return {
    id: crearId('item'),
    ingredienteId: params.ingredienteId,
    nombre: params.nombre,
    cantidad: params.cantidad,
    unidad: params.unidad,
    precioTotal: params.precioTotal,
    fuente: params.fuente,
    confirmado: params.fuente !== 'ticket_ocr',
    noCatalogado: params.noCatalogado,
    raw: params.raw,
  };
}

export function crearTicket(params: {
  tienda?: string;
  items: ItemTicket[];
  fuente: FuenteItem;
  imagenUri?: string;
}): TicketEnSesion {
  return {
    id: crearId('ticket'),
    tienda: params.tienda,
    fecha: new Date().toISOString(),
    items: params.items,
    fuente: params.fuente,
    imagenUri: params.imagenUri,
  };
}

export function agregarTicketASesion(
  sesion: SesionCompra,
  ticket: TicketEnSesion,
): SesionCompra {
  if (sesion.estado !== 'activa') {
    throw new Error(
      `No se pueden agregar tickets a una sesión en estado "${sesion.estado}"`,
    );
  }
  return { ...sesion, tickets: [...sesion.tickets, ticket] };
}

export function editarTicketEnSesion(
  sesion: SesionCompra,
  ticketId: string,
  cambios: Partial<Pick<TicketEnSesion, 'tienda' | 'items' | 'total' | 'imagenUri'>>,
): SesionCompra {
  if (sesion.estado !== 'activa') {
    throw new Error('No se puede editar un ticket de una sesión no activa');
  }
  return {
    ...sesion,
    tickets: sesion.tickets.map(t =>
      t.id === ticketId ? { ...t, ...cambios } : t,
    ),
  };
}

export function eliminarTicketDeSesion(
  sesion: SesionCompra,
  ticketId: string,
): SesionCompra {
  if (sesion.estado !== 'activa') {
    throw new Error('No se puede eliminar un ticket de una sesión no activa');
  }
  return {
    ...sesion,
    tickets: sesion.tickets.filter(t => t.id !== ticketId),
  };
}

export function editarItemEnTicket(
  sesion: SesionCompra,
  ticketId: string,
  itemId: string,
  cambios: Partial<Pick<ItemTicket, 'cantidad' | 'unidad' | 'precioTotal' | 'confirmado' | 'nombre'>>,
): SesionCompra {
  return editarTicketEnSesion(sesion, ticketId, {
    items: sesion.tickets
      .find(t => t.id === ticketId)
      ?.items.map(i => (i.id === itemId ? { ...i, ...cambios } : i)) ?? [],
  });
}