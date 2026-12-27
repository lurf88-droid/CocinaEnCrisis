// types/sesion.ts

// ======================================================
// 🧾 SESIÓN DE COMPRA — MODELO DE DATOS
// ======================================================

export type FuenteItem =
  | 'manual'
  | 'barcode'
  | 'pack'
  | 'ticket_ocr';

export interface ItemTicket {
  id: string;
  ingredienteId: string;
  nombre: string;
  cantidad: number;
  unidad: string;
  precioTotal?: number;
  fuente: FuenteItem;
  confirmado: boolean;
  noCatalogado?: boolean;
  raw?: string;
}

export interface TicketEnSesion {
  id: string;
  tienda?: string;
  fecha: string;
  items: ItemTicket[];
  total?: number;
  fuente: FuenteItem;
  imagenUri?: string;
}

export type EstadoSesion = 'activa' | 'finalizada' | 'cancelada';

export interface SesionCompra {
  id: string;
  iniciadaEn: string;
  finalizadaEn?: string;
  estado: EstadoSesion;
  tickets: TicketEnSesion[];
}

// ======================================================
// 💰 PRECIO OBSERVADO
// ======================================================

export type UnidadBaseConocida = 'kg' | 'litro' | 'pieza';

export type UnidadBase = UnidadBaseConocida | (string & {});

export interface PrecioObservado {
  id: string;
  ingredienteId: string;
  precioNormalizado: number;
  unidadBase: UnidadBase;
  precioTotal: number;
  cantidadOriginal: number;
  unidadOriginal: string;
  tienda?: string;
  fecha: string;
  sesionId: string;
  ticketId: string;
}

// ======================================================
// 🧮 CONSOLIDACIÓN
// ======================================================

export interface ItemConsolidado {
  ingredienteId: string;
  nombre: string;
  cantidadTotal: number;
  unidad: string;
  precioTotal?: number;
  fuentesTickets: string[];
  conflictos?: string[];
}

// ======================================================
// 📊 RESUMEN DE FINALIZACIÓN
// ======================================================

export interface ResumenFinalizacion {
  sesionId: string;
  ingredientesAgregados: string[];
  totalGastado: number;
  ticketsCount: number;
  duplicadosConsolidados: number;
  conflictosUnidades: number;
  preciosActualizados: number;
}