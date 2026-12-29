import { crearItem, crearTicket } from '@/lib/sesion';
import type { TicketEnSesion } from '@/types/sesion';
import { matchIngredienteV2 } from './matchCatalogoV2';
import type { ParsedTicket } from './types';

function slug(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .slice(0, 40);
}

export type ItemConConfianza = {
  item: ReturnType<typeof crearItem>;
  confidence: number;
  rawName: string;
  matchOriginal: boolean;
};

export function ticketDesdeOcrV2(
  parsed: ParsedTicket,
  imagenUri: string,
): { ticket: TicketEnSesion; itemsConConfianza: ItemConConfianza[] } {
  const itemsConConfianza: ItemConConfianza[] = parsed.items.map(it => {
    const m = matchIngredienteV2(it.nombre, it.unidad);
    const item = crearItem({
      ingredienteId: m.match ? m.ingredienteId! : `ocr_${slug(it.nombre)}`,
      nombre: m.match ? m.nombreCatalogo! : it.nombre,
      cantidad: it.cantidad,
      unidad: m.unidad,
      precioTotal: it.precioTotal ?? undefined,
      fuente: 'ticket_ocr',
      noCatalogado: !m.match,
      raw: it.nombre,
    });
    return {
      item,
      confidence: m.confidence,
      rawName: it.nombre,
      matchOriginal: m.match,
    };
  });

  const ticket = crearTicket({
    tienda: parsed.tienda ?? 'Ticket escaneado',
    items: itemsConConfianza.map(x => x.item),
    fuente: 'ticket_ocr',
    imagenUri,
  });

  return { ticket, itemsConConfianza };
}