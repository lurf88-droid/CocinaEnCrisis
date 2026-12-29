import type { ParsedItem, ParsedTicket } from './types';
import { detectarCadena } from './chains';

const RE_META = [
  /^sub\s*total/i, /^subtotal/i, /^total\b/i, /^iva\b/i, /^i\.v\.a/i,
  /^ieps/i, /^descuento/i, /^cambio/i, /^efectivo/i, /^tarjeta/i,
  /^redondeo/i, /^recibido/i, /^pag[oó]/i, /^importe/i, /^gracias/i,
  /^vuelva/i, /^factura/i, /^rfc/i, /^folio/i, /^cajero/i, /^caja\b/i,
  /^fecha/i, /^hora\b/i, /^art[ií]culos?/i, /^productos?\b/i,
  /^le\s*atend/i, /^av\./i, /^calle/i, /^tel\b/i, /^www\./i, /^@/,
  /^\*+/, /^-+$/, /^=+$/, /^ticket\b/i, /^nota\b/i,
  /^promo/i, /^ahorro/i, /^beneficio/i,
];

function esMeta(l: string): boolean {
  const t = l.trim();
  return RE_META.some(r => r.test(t));
}

function extraerPrecio(l: string): number | null {
  const m = l.match(/(?:^|\s|\$)(\d{1,5})[.,](\d{2})\s*$/);
  if (m) return parseFloat(`${m[1]}.${m[2]}`);
  const m2 = l.match(/\$\s*(\d{1,5})\s*$/);
  if (m2) return parseFloat(m2[1]);
  return null;
}

function normalizarUnidad(u: string): string {
  const s = u.toLowerCase();
  if (/^kilo|^kg/.test(s)) return 'kg';
  if (/^gramo|^g\b/.test(s)) return 'g';
  if (/^litro|^l\b/.test(s)) return 'l';
  if (/^mili|^ml/.test(s)) return 'ml';
  if (/paq/.test(s)) return 'paq';
  if (/bolsa/.test(s)) return 'bolsa';
  return 'pz';
}

function extraerCantidad(l: string): {
  cantidad: number;
  unidad: string | null;
  resto: string;
} {
  let m = l.match(/(\d{1,3})\s*[xX*]\s*\$?\s*(\d+[.,]?\d*)/);
  if (m) {
    const cant = parseInt(m[1], 10);
    if (cant > 0 && cant <= 99) {
      const resto = l.replace(m[0], '').trim();
      return { cantidad: cant, unidad: null, resto };
    }
  }
  m = l.match(
    /^(\d{1,3}(?:[.,]\d+)?)\s*(kg|kilos?|g|gramos?|l|litros?|ml|pz|piezas?|pza|paq|bolsa)\b/i,
  );
  if (m) {
    const cant = parseFloat(m[1].replace(',', '.'));
    const unidad = normalizarUnidad(m[2]);
    const resto = l.slice(m[0].length).trim();
    return { cantidad: cant, unidad, resto };
  }
  return { cantidad: 1, unidad: null, resto: l };
}

function limpiarNombre(s: string): string {
  return s
    .replace(/\s+\$\s*\d.*$/, '')
    .replace(/\s+\d+[.,]\d{2}\s*$/, '')
    .replace(/[*#·•]/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[-\s]+/, '')
    .replace(/[-\s]+$/, '')
    .trim();
}

export function parseTicketV2(textoCrudo: string): ParsedTicket {
  const texto = textoCrudo.replace(/\t/g, ' ').replace(/[ \u00A0]+/g, ' ');
  const lineas = texto
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l.length > 0);

  let tienda: string | null = null;
  const cadena = detectarCadena(texto);
  if (cadena) {
    tienda = cadena.nombre;
  } else {
    for (const l of lineas.slice(0, 10)) {
      if (esMeta(l)) continue;
      if (/\$\s*\d/.test(l)) continue;
      if (l.length < 3 || l.length > 50) continue;
      if (/^\d+$/.test(l)) continue;
      tienda = l;
      break;
    }
  }

  let total: number | null = null;
  for (const l of lineas) {
    if (/^sub\s*total/i.test(l) || /^subtotal/i.test(l)) continue;
    if (/^total\b/i.test(l)) {
      const p = extraerPrecio(l);
      if (p) { total = p; break; }
    }
  }

  const items: ParsedItem[] = [];
  const consumidas = new Set<number>();

  for (let i = 0; i < lineas.length; i++) {
    if (consumidas.has(i)) continue;
    const l = lineas[i];
    if (l.length < 4) continue;
    if (esMeta(l)) continue;

    const precio = extraerPrecio(l);
    if (precio === null || precio <= 0) continue;
    if (/^\$?\s*\d+[.,]?\d*\s*$/.test(l)) continue;
    const digitos = l.replace(/[^0-9]/g, '').length;
    if (digitos / l.length > 0.7) continue;

    const { cantidad, unidad, resto } = extraerCantidad(l);
    let unidadFinal = unidad;
    if (!unidadFinal) {
      const mU = l.match(
        /\b(kg|kilos?|g|gramos?|l|litros?|ml|pz|piezas?|paq|bolsa)\b/i,
      );
      if (mU) unidadFinal = normalizarUnidad(mU[1]);
    }
    unidadFinal = unidadFinal || 'pz';

    let nombre = limpiarNombre(resto);
    if (nombre.length < 2) continue;
    if (/^\d+$/.test(nombre)) continue;

    const siguiente = lineas[i + 1];
    if (siguiente && /^\s*\d+\s*[xX*]\s*\$?\s*\d+/.test(siguiente)) {
      const mSub = siguiente.match(/(\d+)\s*[xX*]\s*\$?\s*(\d+[.,]?\d*)/);
      if (mSub) {
        const cantSub = parseInt(mSub[1], 10);
        const precioUnit = parseFloat(mSub[2].replace(',', '.'));
        if (cantSub > 0 && precioUnit > 0) {
          consumidas.add(i + 1);
          items.push({
            nombre,
            cantidad: cantSub,
            unidad: unidadFinal,
            precioTotal: +(cantSub * precioUnit).toFixed(2),
          });
          continue;
        }
      }
    }

    items.push({ nombre, cantidad, unidad: unidadFinal, precioTotal: precio });
  }

  const sumaItems = items.reduce((s, it) => s + (it.precioTotal ?? 0), 0);
  const totalDeclarado = total;
  const totalCalculado = sumaItems > 0 ? +sumaItems.toFixed(2) : null;
  const totalCoincide =
    totalDeclarado !== null &&
    totalCalculado !== null &&
    Math.abs(totalDeclarado - totalCalculado) <= Math.max(2, totalDeclarado * 0.02);

  return {
    tienda,
    total: totalDeclarado ?? totalCalculado,
    items,
    textoCrudo: texto,
    cadenaDetectada: cadena?.id ?? null,
    totalDeclarado,
    totalCalculado,
    totalCoincide,
  };
}