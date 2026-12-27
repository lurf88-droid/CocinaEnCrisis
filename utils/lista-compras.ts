// utils/lista-compras.ts
import {
  obtenerIngrediente,
  type IngredienteCatalogo,
} from '@/data/catalogo-ingredientes';
import { formatearPrecio } from '@/data/recetas';

// ======================================================
// TABLAS LOCALES DE CONVERSIÓN (autocontenidas)
// ======================================================

const PESO_POR_UNIDAD: Record<string, number> = {
  // Chiles secos
  chile_guajillo: 8,
  chile_ancho: 15,
  chile_pasilla: 12,
  chile_morita: 8,
  chile_mulato: 15,
  chipotle: 10,

  // Aromáticos
  ajo: 10,
  cebolla_blanca: 150,
  cebolla_morada: 150,
  laurel: 1,
  canela: 5,

  // Maíz y derivados
  tostada_maiz: 15,
  tortilla_maiz: 30,
  hoja_maiz: 5,

  // Frutas
  limon: 80,
  naranja: 180,
  naranja_agria: 180,
  aguacate: 200,
  manzana: 180,
  pera: 170,
  durazno: 150,
  granada: 250,
  platano: 120,
  mango: 200,
  papaya: 500,
  pina: 900,
  sandia: 3000,
  melon: 1000,

  // Verduras
  chayote: 350,
  jitomate: 120,
  tomate: 120,
  tomate_verde: 100,
  pepino: 250,
  papa: 180,
  zanahoria: 100,
  calabaza_italiana: 200,
  calabacita_italiana: 200,
  calabacita: 200,
  calabacitas: 200,
  calabaza: 500,
  rabano: 30,
  chile_serrano: 12,
  chile_jalapeno: 15,
  chile_poblano: 120,
  chile_habanero: 10,
  elote: 250,
  elote_tierno: 250,
  lechuga: 300,
  col: 800,
  col_verde: 800,
  brocoli: 300,
  coliflor: 600,
  betabel: 200,
  apio: 40,
  pimiento: 150,
  nopal: 100,
  ejote: 10,
  chicharo: 5,

  // Envolturas
  hoja_maguey: 80,
  hoja_platano: 200,

  // Proteínas
  huevo: 50,
  pollo: 1800,
  pollo_entero: 1800,
  pechuga_pollo: 300,
  muslo_pollo: 200,
  pierna_pollo: 180,
  alas_pollo: 80,
  gallina: 2000,
  pavo: 5000,
  pechuga_pavo: 400,

  // Despensa
  pasta_lasagna: 15,

  // Conservas
  atun_lata: 140,

  // Caldos
  caldo_de_pollo: 1000,
  caldo_pollo: 1000,
  caldo_de_res: 1000,
  caldo_res: 1000,
  caldo_de_verduras: 1000,
  caldo_verduras: 1000,
};

const PESO_POR_MEDIDA: Record<string, Record<string, number>> = {
  cucharada: {
    aceite_vegetal: 15,
    aceite_oliva: 14,
    mantequilla: 14,
    harina: 8,
    azucar: 12,
    sal: 18,
    crema: 15,
    mayonesa: 15,
    miel: 21,
    cacao: 5,
  },
  cucharadita: {
    sal: 6,
    azucar: 4,
    pimienta_negra: 2,
    comino: 2,
    oregano_seco: 1,
    canela: 3,
    ajo_polvo: 3,
  },
  taza: {
    harina: 120,
    azucar: 200,
    arroz_blanco: 185,
    frijol_bayo: 180,
    leche_entera: 240,
    crema: 240,
    queso_rallado: 100,
    caldo_pollo: 240,
    frijol_refrito: 240,
    frijoles_refritos: 240,
    salsa_roja: 250,
    pan_molido: 100,
  },
  manojo: {
    cilantro: 80,
    epazote: 50,
    perejil: 60,
    espinaca: 100,
  },
  paquete: {
    pasta: 500,
    pasta_lasagna: 500,
    arroz_blanco: 1000,
    harina: 1000,
    tortilla_maiz: 1000,
  },
};

const PESO_POR_ENVASE: Record<string, number> = {
  atun_lata: 140,
  leche_condensada_lata: 397,
  crema_lata: 250,
  chiles_lata: 215,
};

const ALIASES_UNIDAD: Record<string, string> = {
  cda: 'cucharada',
  cdas: 'cucharada',
  cuch: 'cucharada',
  'cucharadas soperas': 'cucharada',
  cdta: 'cucharadita',
  cdtas: 'cucharadita',
  'cucharaditas soperas': 'cucharadita',
  tazas: 'taza',
  'taza de té': 'taza',
  piezas: 'pieza',
  pz: 'pieza',
  pzs: 'pieza',
  unidad: 'pieza',
  unidades: 'pieza',
  latas: 'lata',
  l: 'litro',
  lt: 'litro',
  lts: 'litro',
  litros: 'litro',
  cc: 'ml',
  mililitros: 'ml',
  gr: 'g',
  grs: 'g',
  gramos: 'g',
  kgs: 'kg',
  kilo: 'kg',
  kilos: 'kg',
  kilogramos: 'kg',
  manojos: 'manojo',
  paquetes: 'paquete',
  pkt: 'paquete',
  pk: 'paquete',
};

// ======================================================
// TIPOS
// ======================================================

export type ItemLista = {
  ingredienteId: string;
  nombre: string;
  cantidad: number;
  unidad: string;
  categoria: string;
  precioEstimado: number;
};

export type CategoriaLista = {
  categoria: string;
  emoji: string;
  items: ItemLista[];
  subtotal: number;
};

export type ListaCompras = {
  categorias: CategoriaLista[];
  totalItems: number;
  totalEstimado: number;
  generadaEn: string;
};

// ======================================================
// HELPERS LOCALES
// ======================================================

function normalizarIdLocal(id: string): string {
  return String(id ?? '')
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-\s]+/g, '_');
}

function normalizarUnidadLocal(unidad: string): string {
  const norm = String(unidad ?? '')
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return ALIASES_UNIDAD[norm] ?? norm;
}

function pesoPorMedidaLocal(ingredienteId: string, unidad: string): number | null {
  const id = normalizarIdLocal(ingredienteId);
  const medida = normalizarUnidadLocal(unidad);
  const tabla = PESO_POR_MEDIDA[medida];
  if (!tabla) return null;
  const peso = tabla[id] ?? tabla[ingredienteId.toLowerCase().trim()];
  return typeof peso === 'number' && peso > 0 ? peso : null;
}

function pesoPorEnvaseLocal(ingredienteId: string): number | null {
  const id = normalizarIdLocal(ingredienteId);
  const peso = PESO_POR_ENVASE[id];
  return typeof peso === 'number' && peso > 0 ? peso : null;
}

/**
 * Obtiene el peso en gramos de 1 pieza de un ingrediente.
 * Prioridad:
 *  1) info.pesoPorUnidad (catálogo — el más fiable)
 *  2) Tabla local PESO_POR_UNIDAD (por id o id normalizado)
 *  3) Fallback por categoría (verduras/frutas/chiles → 200 g)
 */
function getPesoPiezaGramos(
  ingredienteId: string,
  info: IngredienteCatalogo | undefined,
): number | null {
  // 1) Catálogo
  if (info && typeof info.pesoPorUnidad === 'number' && info.pesoPorUnidad > 0) {
    return info.pesoPorUnidad;
  }

  // 2) Tabla local
  const raw = ingredienteId.toLowerCase().trim();
  const norm = normalizarIdLocal(ingredienteId);
  const directo = PESO_POR_UNIDAD[raw] ?? PESO_POR_UNIDAD[norm];
  if (typeof directo === 'number' && directo > 0) return directo;

  // 3) Fallback por categoría
  const cat = String(info?.categoria ?? '').toLowerCase();
  if (['verduras', 'frutas', 'chiles', 'refrigerador'].includes(cat)) {
    return 200;
  }

  return null;
}

// ======================================================
// CATEGORÍAS
// ======================================================

const CATEGORIAS: Record<string, { label: string; emoji: string }> = {
  verduras: { label: 'Verduras y frutas', emoji: '🥬' },
  carnes: { label: 'Carnes y proteínas', emoji: '🥩' },
  lacteos: { label: 'Lácteos', emoji: '🥛' },
  granos: { label: 'Granos y cereales', emoji: '🌾' },
  leguminosas: { label: 'Leguminosas', emoji: '🫘' },
  grasas: { label: 'Grasas y aceites', emoji: '🛢' },
  especias: { label: 'Especias y condimentos', emoji: '🧂' },
  salsas: { label: 'Salsas y bases', emoji: '🥫' },
  bebidas: { label: 'Bebidas', emoji: '🥤' },
  otros: { label: 'Otros', emoji: '📦' },
};

const CATALOGO_A_LISTA: Record<string, string> = {
  verduras: 'verduras',
  frutas: 'verduras',
  chiles: 'verduras',
  refrigerador: 'verduras',
  carnes: 'carnes',
  proteinas: 'carnes',
  lacteos: 'lacteos',
  despensa: 'granos',
  semillas_cereales: 'granos',
  panaderia: 'granos',
  proteinas_vegetales: 'leguminosas',
  especias: 'especias',
  condimentos: 'especias',
  chiles_secos: 'especias',
  salsas: 'salsas',
  salsas_base: 'salsas',
  bases_culinarias: 'salsas',
  bebidas: 'bebidas',
};

function categoriaDeIngrediente(id: string, categoriaOriginal?: string): string {
  if (categoriaOriginal) {
    const mapped = CATALOGO_A_LISTA[categoriaOriginal.toLowerCase()];
    if (mapped) return mapped;
  }
  const lower = id.toLowerCase();
  if (
    lower.includes('pollo') ||
    lower.includes('carne') ||
    lower.includes('cerdo') ||
    lower.includes('res') ||
    lower.includes('huevo') ||
    lower.includes('pescado') ||
    lower.includes('atun') ||
    lower.includes('camaron')
  )
    return 'carnes';
  if (
    lower.includes('leche') ||
    lower.includes('queso') ||
    lower.includes('crema') ||
    lower.includes('yogurt') ||
    lower.includes('mantequilla')
  )
    return 'lacteos';
  if (
    lower.includes('arroz') ||
    lower.includes('maiz') ||
    lower.includes('harina') ||
    lower.includes('pan') ||
    lower.includes('pasta') ||
    lower.includes('avena') ||
    lower.includes('tortilla')
  )
    return 'granos';
  if (
    lower.includes('frijol') ||
    lower.includes('lenteja') ||
    lower.includes('garbanzo') ||
    lower.includes('haba')
  )
    return 'leguminosas';
  if (lower.includes('aceite') || lower.includes('manteca')) return 'grasas';
  if (
    lower.includes('sal') ||
    lower.includes('pimienta') ||
    lower.includes('comino') ||
    lower.includes('oregano') ||
    lower.includes('canela') ||
    lower.includes('ajo_polvo')
  )
    return 'especias';
  if (
    lower.includes('salsa') ||
    lower.includes('mole') ||
    lower.includes('adobo') ||
    lower.includes('caldo') ||
    lower.includes('pure')
  )
    return 'salsas';
  if (
    lower.includes('agua') ||
    lower.includes('refresco') ||
    lower.includes('cafe') ||
    lower.includes('te') ||
    lower.includes('jugo')
  )
    return 'bebidas';
  if (
    lower.includes('jitomate') ||
    lower.includes('tomate') ||
    lower.includes('cebolla') ||
    lower.includes('ajo') ||
    lower.includes('papa') ||
    lower.includes('zanahoria') ||
    lower.includes('calabaza') ||
    lower.includes('calabacita') ||
    lower.includes('chayote') ||
    lower.includes('pepino') ||
    lower.includes('lechuga') ||
    lower.includes('espinaca') ||
    lower.includes('brocoli') ||
    lower.includes('chile') ||
    lower.includes('aguacate') ||
    lower.includes('limon') ||
    lower.includes('naranja') ||
    lower.includes('manzana') ||
    lower.includes('platano')
  )
    return 'verduras';
  return 'otros';
}

// ======================================================
// CONVERSIÓN A UNIDAD DEL CATÁLOGO
// ======================================================

function convertirACatalogo(
  cantidad: number,
  unidadReceta: string,
  ingredienteId: string,
): { cantidad: number; unidad: string } | null {
  if (!Number.isFinite(cantidad) || cantidad <= 0) return null;

  const info = obtenerIngrediente(ingredienteId);
  const unidadCatalogo = String(info?.unidad ?? 'g').toLowerCase();
  const unidadNorm = normalizarUnidadLocal(unidadReceta);

  // Misma unidad
  if (unidadNorm === unidadCatalogo) {
    return { cantidad, unidad: unidadCatalogo };
  }

  // g ↔ kg
  if (unidadCatalogo === 'kg' && unidadNorm === 'g')
    return { cantidad: cantidad / 1000, unidad: 'kg' };
  if (unidadCatalogo === 'g' && unidadNorm === 'kg')
    return { cantidad: cantidad * 1000, unidad: 'g' };

  // ml ↔ litro
  if (unidadCatalogo === 'litro' && unidadNorm === 'ml')
    return { cantidad: cantidad / 1000, unidad: 'litro' };
  if (unidadCatalogo === 'ml' && unidadNorm === 'litro')
    return { cantidad: cantidad * 1000, unidad: 'ml' };

  // pieza → kg/g (con catálogo, tabla local o fallback 200g)
  if (unidadNorm === 'pieza' && (unidadCatalogo === 'kg' || unidadCatalogo === 'g')) {
    const pesoGramos = getPesoPiezaGramos(ingredienteId, info);
    if (pesoGramos) {
      const gramos = cantidad * pesoGramos;
      return {
        cantidad: unidadCatalogo === 'kg' ? gramos / 1000 : gramos,
        unidad: unidadCatalogo,
      };
    }
    return null;
  }

  // kg/g → pieza
  if ((unidadNorm === 'kg' || unidadNorm === 'g') && unidadCatalogo === 'pieza') {
    const pesoGramos = getPesoPiezaGramos(ingredienteId, info);
    if (pesoGramos) {
      const gramos = unidadNorm === 'kg' ? cantidad * 1000 : cantidad;
      return { cantidad: gramos / pesoGramos, unidad: 'pieza' };
    }
    return null;
  }

  // Medidas culinarias → g/kg/ml/litro
  const pesoMedida = pesoPorMedidaLocal(ingredienteId, unidadNorm);
  if (pesoMedida) {
    const gramos = cantidad * pesoMedida;
    if (unidadCatalogo === 'kg') return { cantidad: gramos / 1000, unidad: 'kg' };
    if (unidadCatalogo === 'g') return { cantidad: gramos, unidad: 'g' };
    if (unidadCatalogo === 'ml') return { cantidad: gramos, unidad: 'ml' };
    if (unidadCatalogo === 'litro') return { cantidad: gramos / 1000, unidad: 'litro' };
  }

  // lata → g/kg
  if (unidadNorm === 'lata' && (unidadCatalogo === 'kg' || unidadCatalogo === 'g')) {
    const pesoEnvase = pesoPorEnvaseLocal(ingredienteId);
    if (pesoEnvase) {
      const gramos = cantidad * pesoEnvase;
      return {
        cantidad: unidadCatalogo === 'kg' ? gramos / 1000 : gramos,
        unidad: unidadCatalogo,
      };
    }
  }

  return null;
}

// ======================================================
// ACUMULADOR
// ======================================================

type RecetaConIngredientes = {
  id: string;
  titulo?: string;
  porciones?: number;
  ingredientes: Array<{ id: string; cantidad: number; unidad: string }>;
};

type Acumulador = Map<string, { cantidad: number; unidad: string }>;

function agregarRecetaAlAcumulador(
  receta: RecetaConIngredientes,
  acumulador: Acumulador,
) {
  for (const ing of receta.ingredientes) {
    const cantidad = Number(ing.cantidad) || 0;
    if (cantidad <= 0) continue;

    const info = obtenerIngrediente(ing.id);
    const catalogId = info?.id ?? ing.id;

    const convertido = convertirACatalogo(cantidad, ing.unidad, ing.id);

    if (!convertido) {
      // No se pudo convertir: guardar con key compuesta para no mezclar unidades
      const key = `${catalogId}__${ing.unidad}`;
      const actual = acumulador.get(key);
      if (actual) {
        actual.cantidad += cantidad;
      } else {
        acumulador.set(key, { cantidad, unidad: ing.unidad });
      }
      continue;
    }

    const actual = acumulador.get(catalogId);
    if (actual && actual.unidad === convertido.unidad) {
      actual.cantidad += convertido.cantidad;
    } else {
      acumulador.set(catalogId, convertido);
    }
  }
}

// ======================================================
// FORMATEAR PARA DISPLAY
// ======================================================

function formatearDisplay(
  cantidad: number,
  unidad: string,
): { cantidad: number; unidad: string } {
  const u = unidad.toLowerCase();

  if (u === 'kg' || u === 'g') {
    const gramos = u === 'kg' ? cantidad * 1000 : cantidad;
    if (gramos >= 1000) {
      return { cantidad: Math.round(gramos / 100) / 10, unidad: 'kg' };
    }
    return { cantidad: Math.round(gramos * 10) / 10, unidad: 'g' };
  }

  if (u === 'litro' || u === 'ml') {
    const ml = u === 'litro' ? cantidad * 1000 : cantidad;
    if (ml >= 1000) {
      return { cantidad: Math.round(ml / 100) / 10, unidad: 'L' };
    }
    return { cantidad: Math.round(ml * 10) / 10, unidad: 'ml' };
  }

  if (u === 'pieza' || u === 'piezas') {
    const cant = Math.ceil(cantidad);
    return { cantidad: cant, unidad: cant === 1 ? 'pieza' : 'piezas' };
  }

  if (u === 'cucharada') {
    return {
      cantidad: Math.round(cantidad * 10) / 10,
      unidad: cantidad === 1 ? 'cucharada' : 'cucharadas',
    };
  }
  if (u === 'cucharadita') {
    return {
      cantidad: Math.round(cantidad * 10) / 10,
      unidad: cantidad === 1 ? 'cucharadita' : 'cucharaditas',
    };
  }
  if (u === 'taza') {
    return {
      cantidad: Math.round(cantidad * 10) / 10,
      unidad: cantidad === 1 ? 'taza' : 'tazas',
    };
  }
  if (u === 'lata') {
    return {
      cantidad: Math.round(cantidad * 10) / 10,
      unidad: cantidad === 1 ? 'lata' : 'latas',
    };
  }
  if (u === 'manojo') {
    return {
      cantidad: Math.round(cantidad * 10) / 10,
      unidad: cantidad === 1 ? 'manojo' : 'manojos',
    };
  }
  if (u === 'paquete') {
    return {
      cantidad: Math.round(cantidad * 10) / 10,
      unidad: cantidad === 1 ? 'paquete' : 'paquetes',
    };
  }

  return { cantidad: Math.round(cantidad * 100) / 100, unidad };
}

// ======================================================
// GENERAR LISTA
// ======================================================

export function generarListaCompras(
  recetas: RecetaConIngredientes[],
): ListaCompras {
  const acumulador: Acumulador = new Map();
  for (const receta of recetas) {
    agregarRecetaAlAcumulador(receta, acumulador);
  }

  const items: ItemLista[] = [];

  for (const [key, data] of acumulador.entries()) {
    const catalogId = key.includes('__') ? key.split('__')[0] : key;

    const info = obtenerIngrediente(catalogId);
    const nombre = info?.nombre ?? catalogId;
    const categoria = categoriaDeIngrediente(catalogId, info?.categoria);
    const unidadCatalogo = String(info?.unidad ?? 'g').toLowerCase();

    // Precio: usar precioUnitario y, si es 0, el promedio
    const precioUnitario =
      Number(info?.precioUnitario) ||
      Number((info as any)?.precio?.promedio) ||
      0;

    // Solo calcular si la unidad coincide con la del catálogo
    const precioEstimado =
      data.unidad.toLowerCase() === unidadCatalogo
        ? precioUnitario * data.cantidad
        : 0;

    const display = formatearDisplay(data.cantidad, data.unidad);

    items.push({
      ingredienteId: catalogId,
      nombre,
      cantidad: display.cantidad,
      unidad: display.unidad,
      categoria,
      precioEstimado,
    });
  }

  const porCategoria = new Map<string, ItemLista[]>();
  for (const item of items) {
    const arr = porCategoria.get(item.categoria) ?? [];
    arr.push(item);
    porCategoria.set(item.categoria, arr);
  }

  const ordenCategorias = [
    'verduras',
    'carnes',
    'lacteos',
    'granos',
    'leguminosas',
    'grasas',
    'especias',
    'salsas',
    'bebidas',
    'otros',
  ];
  const categorias: CategoriaLista[] = [];

  for (const cat of ordenCategorias) {
    const arr = porCategoria.get(cat);
    if (!arr || arr.length === 0) continue;
    const meta = CATEGORIAS[cat] ?? CATEGORIAS.otros;
    const subtotal = arr.reduce((s, i) => s + i.precioEstimado, 0);
    categorias.push({
      categoria: meta.label,
      emoji: meta.emoji,
      items: arr.sort((a, b) => a.nombre.localeCompare(b.nombre)),
      subtotal,
    });
  }

  const totalItems = items.length;
  const totalEstimado = items.reduce((s, i) => s + i.precioEstimado, 0);

  return {
    categorias,
    totalItems,
    totalEstimado,
    generadaEn: new Date().toISOString(),
  };
}

// ======================================================
// HTML PARA PDF
// ======================================================

export function generarHtmlLista(
  lista: ListaCompras,
  opciones: { presupuesto?: number; nombreUsuario?: string } = {},
): string {
  const { presupuesto, nombreUsuario } = opciones;
  const fecha = new Date(lista.generadaEn).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const categoriasHtml = lista.categorias
    .map(
      (cat) => `
      <div class="categoria">
        <h2>${cat.emoji} ${cat.categoria}</h2>
        <ul>
          ${cat.items
            .map(
              (item) => `
            <li>
              <span class="nombre">${item.nombre}</span>
              <span class="cantidad">${item.cantidad} ${item.unidad}</span>
              <span class="precio">${formatearPrecio(item.precioEstimado)}</span>
            </li>
          `,
            )
            .join('')}
        </ul>
        <div class="subtotal">Subtotal: ${formatearPrecio(cat.subtotal)}</div>
      </div>
    `,
    )
    .join('');

  const presupuestoHtml =
    presupuesto !== undefined
      ? `
        <div class="presupuesto ${lista.totalEstimado <= presupuesto ? 'ok' : 'excedido'}">
          Presupuesto semanal: ${formatearPrecio(presupuesto)} ·
          ${lista.totalEstimado <= presupuesto ? '✅ Dentro del presupuesto' : '⚠️ Excedido'}
        </div>
      `
      : '';

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          * { box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            padding: 32px;
            color: #1a1a1a;
            font-size: 14px;
          }
          h1 {
            font-size: 24px;
            margin: 0 0 4px 0;
            color: #d97706;
          }
          .header {
            border-bottom: 2px solid #d97706;
            padding-bottom: 16px;
            margin-bottom: 24px;
          }
          .eyebrow {
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 1.8px;
            color: #d97706;
            text-transform: uppercase;
          }
          .fecha {
            font-size: 12px;
            color: #666;
            margin-top: 4px;
          }
          .categoria {
            margin-bottom: 20px;
            page-break-inside: avoid;
          }
          .categoria h2 {
            font-size: 14px;
            margin: 0 0 8px 0;
            color: #1a1a1a;
            font-weight: 900;
          }
          .categoria ul {
            list-style: none;
            padding: 0;
            margin: 0;
          }
          .categoria li {
            display: flex;
            justify-content: space-between;
            padding: 6px 0;
            border-bottom: 1px solid #eee;
            font-size: 13px;
          }
          .nombre { flex: 2; font-weight: 700; }
          .cantidad { flex: 1; text-align: right; color: #666; }
          .precio { flex: 1; text-align: right; color: #d97706; font-weight: 900; }
          .subtotal {
            text-align: right;
            font-size: 11px;
            color: #666;
            margin-top: 4px;
            font-weight: 700;
          }
          .totales {
            border-top: 2px solid #d97706;
            margin-top: 24px;
            padding-top: 16px;
            font-size: 16px;
            font-weight: 900;
          }
          .totales .row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 6px;
          }
          .presupuesto {
            margin-top: 12px;
            padding: 10px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 700;
          }
          .presupuesto.ok { background: #d1fae5; color: #065f46; }
          .presupuesto.excedido { background: #fee2e2; color: #991b1b; }
          .footer {
            margin-top: 32px;
            text-align: center;
            font-size: 10px;
            color: #999;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="eyebrow">Chef Luna · Lista de compras</div>
          <h1>Tu lista de compras semanal</h1>
          <div class="fecha">${fecha}${nombreUsuario ? ` · Para ${nombreUsuario}` : ''}</div>
        </div>
        ${categoriasHtml}
        <div class="totales">
          <div class="row">
            <span>Total de ingredientes</span>
            <span>${lista.totalItems}</span>
          </div>
          <div class="row">
            <span>Costo estimado</span>
            <span>${formatearPrecio(lista.totalEstimado)}</span>
          </div>
        </div>
        ${presupuestoHtml}
        <div class="footer">
          Generado por Chef Luna · ${fecha}
        </div>
      </body>
    </html>
  `;
}