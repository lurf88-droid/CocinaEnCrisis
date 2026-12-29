export type ParsedItem = {
  nombre: string;
  cantidad: number;
  unidad: string;
  precioTotal: number | null;
};

export type ParsedTicket = {
  tienda: string | null;
  total: number | null;
  items: ParsedItem[];
  textoCrudo: string;
  cadenaDetectada: string | null;
  totalDeclarado: number | null;
  totalCalculado: number | null;
  totalCoincide: boolean;
};