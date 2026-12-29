// utils/lista-compras.ts
import {
  obtenerIngrediente,
  type IngredienteCatalogo,
} from '@/data/catalogo-ingredientes';
import { formatearPrecio, RECETAS_POR_ID } from '@/data/recetas';

// ======================================================
// TABLAS LOCALES DE CONVERSIÓN (autocontenidas)
// ======================================================

const PESO_POR_UNIDAD: Record<string, number> = {
  chile_guajillo: 8,
  chile_ancho: 15,
  chile_pasilla: 12,
  chile_morita: 8,
  chile_mulato: 15,
  chipotle: 10,
  ajo: 10,
  cebolla_blanca: 150,
  cebolla_morada: 150,
  laurel: 1,
  canela: 5,
  tostada_maiz: 15,
  tortilla_maiz: 30,
  hoja_maiz: 5,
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
  hoja_maguey: 80,
  hoja_platano: 200,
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
  pasta_lasagna: 15,
  atun_lata: 140,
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

export type RecetaParaLista = {
  id: string;
  titulo: string;
  tipo?: 'comida' | 'bebida';
  porciones?: number;
  costoTotal?: number;

  // Indica que las cantidades ya fueron escaladas
  // en la pantalla que construyó esta receta.
  cantidadesEscaladas?: boolean;

  ingredientes: Array<{
    id: string;
    cantidad: number;
    unidad: string;
  }>;
};

export type DiaMenuLista = {
  dia: string;
  comida: RecetaParaLista | null;
  bebida: RecetaParaLista | null;
};

// ✅ NUEVOS TIPOS: lista agrupada por receta

export type RecetaEnLista = {
  id: string;
  titulo: string;
  tipo?: 'comida' | 'bebida';
  porciones?: number;
  items: ItemLista[];
  subtotal: number;
};

export type ListaPorRecetas = {
  recetas: RecetaEnLista[];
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
function escaparHtml(valor: unknown): string {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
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


function getPesoPiezaGramos(
  ingredienteId: string,
  info: IngredienteCatalogo | undefined,
): number | null {
  if (
    info &&
    typeof info.pesoPorUnidad === 'number' &&
    info.pesoPorUnidad > 0
  ) {
    return info.pesoPorUnidad;
  }

  const raw = ingredienteId.toLowerCase().trim();
  const norm = normalizarIdLocal(ingredienteId);

  const directo = PESO_POR_UNIDAD[raw] ?? PESO_POR_UNIDAD[norm];

  return typeof directo === 'number' && directo > 0
    ? directo
    : null;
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

  if (unidadNorm === unidadCatalogo) {
    return { cantidad, unidad: unidadCatalogo };
  }
  if (unidadCatalogo === 'kg' && unidadNorm === 'g')
    return { cantidad: cantidad / 1000, unidad: 'kg' };
  if (unidadCatalogo === 'g' && unidadNorm === 'kg')
    return { cantidad: cantidad * 1000, unidad: 'g' };
  if (unidadCatalogo === 'litro' && unidadNorm === 'ml')
    return { cantidad: cantidad / 1000, unidad: 'litro' };
  if (unidadCatalogo === 'ml' && unidadNorm === 'litro')
    return { cantidad: cantidad * 1000, unidad: 'ml' };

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
  if ((unidadNorm === 'kg' || unidadNorm === 'g') && unidadCatalogo === 'pieza') {
    const pesoGramos = getPesoPiezaGramos(ingredienteId, info);
    if (pesoGramos) {
      const gramos = unidadNorm === 'kg' ? cantidad * 1000 : cantidad;
      return { cantidad: gramos / pesoGramos, unidad: 'pieza' };
    }
    return null;
  }

  const pesoMedida = pesoPorMedidaLocal(ingredienteId, unidadNorm);
  if (pesoMedida) {
    const gramos = cantidad * pesoMedida;
    if (unidadCatalogo === 'kg') return { cantidad: gramos / 1000, unidad: 'kg' };
    if (unidadCatalogo === 'g') return { cantidad: gramos, unidad: 'g' };
    if (unidadCatalogo === 'ml') return { cantidad: gramos, unidad: 'ml' };
    if (unidadCatalogo === 'litro') return { cantidad: gramos / 1000, unidad: 'litro' };
  }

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
// ACUMULADOR (para lista por categoría)
// ======================================================

type RecetaConIngredientes = {
  id: string;
  titulo?: string;
  porciones?: number;
   cantidadesEscaladas?: boolean;
  ingredientes?: Array<{ id: string; cantidad: number; unidad: string }>;
};

type Acumulador = Map<string, { cantidad: number; unidad: string }>;

type IngredienteListaBase = {
  id: string;
  cantidad: number;
  unidad: string;
};

function obtenerIngredientesEscalados(receta: {
  id: string;
  porciones?: number;
  cantidadesEscaladas?: boolean;
  ingredientes?: IngredienteListaBase[];
}): IngredienteListaBase[] {
  let ingredientes = receta.ingredientes;

  if (!Array.isArray(ingredientes) || ingredientes.length === 0) {
    const fallback = RECETAS_POR_ID.get(receta.id) as any;

    if (
      Array.isArray(fallback?.ingredientes) &&
      fallback.ingredientes.length > 0
    ) {
      ingredientes = fallback.ingredientes;
    }
  }

  if (!Array.isArray(ingredientes)) return [];

  // Si la pantalla ya escaló las cantidades, no volvemos a hacerlo.
  if (receta.cantidadesEscaladas === true) {
    return ingredientes;
  }

  const baseReceta = RECETAS_POR_ID.get(receta.id) as any;
  const basePorciones = Number(baseReceta?.porciones);
  const porcionesObjetivo = Number(receta.porciones);

  let factor = 1;

  if (
    Number.isFinite(basePorciones) &&
    basePorciones > 0 &&
    Number.isFinite(porcionesObjetivo) &&
    porcionesObjetivo > 0
  ) {
    factor = porcionesObjetivo / basePorciones;
  }

  return ingredientes.map((ingrediente) => ({
    ...ingrediente,
    cantidad: Number(ingrediente.cantidad) * factor,
  }));
}


function agregarRecetaAlAcumulador(
  receta: RecetaConIngredientes & { cantidadesEscaladas?: boolean },
  acumulador: Acumulador,
) {
  const ingredientes = obtenerIngredientesEscalados(receta);

  for (const ing of ingredientes) {
    const cantidad = Number(ing.cantidad) || 0;
    if (cantidad <= 0) continue;

    const info = obtenerIngrediente(ing.id);
    const catalogId = info?.id ?? ing.id;

    const convertido = convertirACatalogo(
      cantidad,
      ing.unidad,
      ing.id,
    );

    if (!convertido) {
      const key = `${catalogId}__${ing.unidad}`;
      const actual = acumulador.get(key);

      if (actual) {
        actual.cantidad += cantidad;
      } else {
        acumulador.set(key, {
          cantidad,
          unidad: ing.unidad,
        });
      }

      continue;
    }

    const actual = acumulador.get(catalogId);

    if (actual && actual.unidad === convertido.unidad) {
      actual.cantidad += convertido.cantidad;
    } else if (!actual) {
      acumulador.set(catalogId, convertido);
    } else {
      // No sobrescribir cantidades que tengan otra unidad.
      const key = `${catalogId}__${convertido.unidad}`;
      const existente = acumulador.get(key);

      if (existente) {
        existente.cantidad += convertido.cantidad;
      } else {
        acumulador.set(key, convertido);
      }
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
// GENERAR LISTA POR CATEGORÍA (como ya la tenías)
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

    const precioUnitario =
      Number(info?.precioUnitario) ||
      Number((info as any)?.precio?.promedio) ||
      0;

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
// ✅ NUEVO: LISTA POR RECETA
// ======================================================


function construirRecetaEnLista(receta: RecetaParaLista): RecetaEnLista {
  const items: ItemLista[] = [];

  const ingredientes = obtenerIngredientesEscalados(receta);

  for (const ing of ingredientes) {
    const cantidad = Number(ing.cantidad) || 0;
    if (cantidad <= 0) continue;

    const info = obtenerIngrediente(ing.id);
    const catalogId = info?.id ?? ing.id;
    const nombre = info?.nombre ?? ing.id;
    const categoria = categoriaDeIngrediente(catalogId, info?.categoria);

    const precioUnitario =
      Number(info?.precioUnitario) ||
      Number((info as any)?.precio?.promedio) ||
      0;

    const convertido = convertirACatalogo(
      cantidad,
      ing.unidad,
      ing.id,
    );

    // Nunca calcular un precio con unidades incompatibles.
    const precioEstimado = convertido
      ? precioUnitario * convertido.cantidad
      : 0;

    const display = formatearDisplay(cantidad, ing.unidad);

    items.push({
      ingredienteId: catalogId,
      nombre,
      cantidad: display.cantidad,
      unidad: display.unidad,
      categoria,
      precioEstimado: Math.round(precioEstimado * 100) / 100,
    });
  }

  const subtotal =
    Math.round(
      items.reduce((s, i) => s + i.precioEstimado, 0) * 100,
    ) / 100;

  return {
    id: receta.id,
    titulo: receta.titulo,
    tipo: receta.tipo,
    porciones: receta.porciones,
    items,
    subtotal,
  };
}



export function generarListaPorRecetas(
  recetas: RecetaParaLista[],
): ListaPorRecetas {
  const recetasEnLista = recetas.map(construirRecetaEnLista);
  const totalItems = recetasEnLista.reduce((s, r) => s + r.items.length, 0);
  const totalEstimado =
    Math.round(recetasEnLista.reduce((s, r) => s + r.subtotal, 0) * 100) / 100;

  return {
    recetas: recetasEnLista,
    totalItems,
    totalEstimado,
    generadaEn: new Date().toISOString(),
  };
}

// ======================================================
// TEXTO PARA WHATSAPP / COMPARTIR
// ======================================================

export function generarTextoListaPorRecetas(opts: {
  recetas: RecetaParaLista[];
  presupuesto?: number;
  lista?: ListaCompras;
}): string {
  const { recetas, presupuesto, lista } = opts;
  const listaFinal = lista ?? generarListaCompras(recetas);

  const lines: string[] = [];
  lines.push('🛒 Lista de compras · Chef Luna');
  lines.push(
    recetas.length === 1 ? 'Para 1 receta' : `Para ${recetas.length} recetas`,
  );
  lines.push('');

  if (recetas.length === 0 && listaFinal.categorias.length === 0) {
    lines.push('No hay ingredientes para listar.');
    lines.push('Revisa que las recetas tengan ingredientes configurados.');
    lines.push('');
  } else if (recetas.length > 0) {
    for (const receta of recetas) {
      const porcTag = receta.porciones ? ` · ${receta.porciones} porciones` : '';
      lines.push(`🍽️ ${receta.titulo || 'Receta'}${porcTag}`);
     const ings = obtenerIngredientesEscalados(receta).filter(
  (i) => Number(i.cantidad) > 0,
);
      if (ings.length === 0) {
        lines.push('  (Sin ingredientes registrados)');
      } else {
        for (const ing of ings) {
          const info = obtenerIngrediente(ing.id);
          const nombre = info?.nombre ?? ing.id;
          const display = formatearDisplay(Number(ing.cantidad), ing.unidad);
          lines.push(`☐ ${nombre} — ${display.cantidad} ${display.unidad}`);
        }
      }
      lines.push('');
    }
  } else {
    for (const cat of listaFinal.categorias) {
      lines.push(`${cat.emoji} ${cat.categoria}`);
      for (const item of cat.items) {
        lines.push(`☐ ${item.nombre} — ${item.cantidad} ${item.unidad}`);
      }
      lines.push('');
    }
  }

  lines.push(`💰 Total estimado: ${formatearPrecio(listaFinal.totalEstimado)}`);

  if (presupuesto !== undefined && presupuesto >= 0) {
    lines.push(`💵 Presupuesto restante: ${formatearPrecio(presupuesto)}`);
    if (listaFinal.totalEstimado > presupuesto) {
      lines.push(
        `⚠️ Excede tu presupuesto por ${formatearPrecio(
          listaFinal.totalEstimado - presupuesto,
        )}`,
      );
    } else {
      lines.push(
        `✅ Te quedan ${formatearPrecio(
          presupuesto - listaFinal.totalEstimado,
        )}`,
      );
    }
  }

  return lines.join('\n');
}

export function generarTextoMenuSemanal(opts: {
  dias: DiaMenuLista[];
  presupuesto?: number;
}): string {
  const { dias, presupuesto } = opts;

  const recetasTodas: RecetaParaLista[] = [];
  for (const d of dias) {
    if (d.comida) recetasTodas.push(d.comida);
    if (d.bebida) recetasTodas.push(d.bebida);
  }

  const lista = generarListaCompras(recetasTodas);
  const lines: string[] = [];

  lines.push('🛒 Lista de compras · Chef Luna');
  lines.push(
    recetasTodas.length === 1
      ? 'Para 1 receta'
      : `Para ${recetasTodas.length} recetas`,
  );
  lines.push('');

  if (recetasTodas.length === 0) {
    lines.push('No hay recetas en tu menú semanal.');
    lines.push('Agrega recetas al menú para generar la lista.');
    lines.push('');
  } else {
    for (const d of dias) {
      if (!d.comida && !d.bebida) continue;
      lines.push(`📅 ${d.dia}`);

      if (d.comida) {
        const porcTag = d.comida.porciones ? ` · ${d.comida.porciones} porciones` : '';
        lines.push(`🍽️ ${d.comida.titulo}${porcTag}`);
       const ings = obtenerIngredientesEscalados(d.comida).filter(
  (i) => Number(i.cantidad) > 0,
);
        if (ings.length === 0) lines.push('  (Sin ingredientes)');
        for (const ing of ings) {
          const info = obtenerIngrediente(ing.id);
          const nombre = info?.nombre ?? ing.id;
          const display = formatearDisplay(Number(ing.cantidad), ing.unidad);
          lines.push(`☐ ${nombre} — ${display.cantidad} ${display.unidad}`);
        }
      }

      if (d.bebida) {
        const porcTag = d.bebida.porciones ? ` · ${d.bebida.porciones} porciones` : '';
        lines.push(`🥤 ${d.bebida.titulo}${porcTag}`);
      const ings = obtenerIngredientesEscalados(d.bebida).filter(
  (i) => Number(i.cantidad) > 0,
);
        if (ings.length === 0) lines.push('  (Sin ingredientes)');
        for (const ing of ings) {
          const info = obtenerIngrediente(ing.id);
          const nombre = info?.nombre ?? ing.id;
          const display = formatearDisplay(Number(ing.cantidad), ing.unidad);
          lines.push(`☐ ${nombre} — ${display.cantidad} ${display.unidad}`);
        }
      }

      lines.push('');
    }
  }

  lines.push(`💰 Total estimado: ${formatearPrecio(lista.totalEstimado)}`);

  if (presupuesto !== undefined && presupuesto >= 0) {
    lines.push(`💵 Presupuesto restante: ${formatearPrecio(presupuesto)}`);
    if (lista.totalEstimado > presupuesto) {
      lines.push(
        `⚠️ Excede tu presupuesto por ${formatearPrecio(
          lista.totalEstimado - presupuesto,
        )}`,
      );
    } else {
      lines.push(
        `✅ Te quedan ${formatearPrecio(
          presupuesto - lista.totalEstimado,
        )}`,
      );
    }
  }

  return lines.join('\n');
}

export function generarTextoReceta(
  receta: RecetaParaLista,
  presupuesto?: number,
): string {
  return generarTextoListaPorRecetas({ recetas: [receta], presupuesto });
}

// ======================================================
// HTML — LISTA POR CATEGORÍA (lo que ya tenías)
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
    .map((categoria) => {
      const itemsHtml = categoria.items
        .map(
          (item) => `
            <li>
              <span class="check">☐</span>
              <span class="nombre">${escaparHtml(item.nombre)}</span>
              <span class="cantidad">
                ${item.cantidad} ${escaparHtml(item.unidad)}
              </span>
              <span class="precio">
                ${formatearPrecio(item.precioEstimado)}
              </span>
            </li>
          `,
        )
        .join('');

      return `
        <section class="categoria">
          <div class="categoria-header">
            <h2>
              ${escaparHtml(categoria.emoji)}
              ${escaparHtml(categoria.categoria)}
            </h2>
            <span class="subtotal">
              ${formatearPrecio(categoria.subtotal)}
            </span>
          </div>

          <ul>
            ${itemsHtml}
          </ul>
        </section>
      `;
    })
    .join('');

  const presupuestoHtml =
    presupuesto !== undefined
      ? `
        <div class="presupuesto ${
          lista.totalEstimado <= presupuesto ? 'ok' : 'excedido'
        }">
          <strong>Presupuesto:</strong>
          ${formatearPrecio(presupuesto)}
          <br />
          ${
            lista.totalEstimado <= presupuesto
              ? `Te quedan ${formatearPrecio(
                  presupuesto - lista.totalEstimado,
                )}`
              : `Excedido por ${formatearPrecio(
                  lista.totalEstimado - presupuesto,
                )}`
          }
        </div>
      `
      : '';

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <style>
          * {
            box-sizing: border-box;
          }

          body {
            font-family: Arial, sans-serif;
            padding: 30px;
            color: #222;
            font-size: 13px;
          }

          .header {
            border-bottom: 3px solid #d97706;
            padding-bottom: 18px;
            margin-bottom: 24px;
          }

          .eyebrow {
            color: #d97706;
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 2px;
            text-transform: uppercase;
          }

          h1 {
            font-size: 25px;
            margin: 8px 0;
          }

          .fecha {
            color: #777;
            font-size: 12px;
          }

          .categoria {
            margin-bottom: 24px;
            page-break-inside: avoid;
          }

          .categoria-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #eee;
            padding-bottom: 9px;
            margin-bottom: 8px;
          }

          .categoria-header h2 {
            font-size: 16px;
            margin: 0;
            color: #333;
          }

          .subtotal {
            color: #d97706;
            font-weight: 900;
          }

          ul {
            list-style: none;
            padding: 0;
            margin: 0;
          }

          li {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 9px 0;
            border-bottom: 1px solid #eee;
          }

          .check {
            width: 18px;
            font-size: 16px;
          }

          .nombre {
            flex: 2;
            font-weight: 700;
          }

          .cantidad {
            flex: 1;
            text-align: right;
            color: #666;
          }

          .precio {
            flex: 1;
            text-align: right;
            color: #d97706;
            font-weight: 700;
          }

          .totales {
            border-top: 3px solid #d97706;
            margin-top: 25px;
            padding-top: 18px;
          }

          .total-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            font-size: 15px;
            font-weight: 800;
          }

          .total-principal {
            font-size: 20px;
            color: #d97706;
          }

          .presupuesto {
            margin-top: 16px;
            padding: 12px;
            border-radius: 8px;
            font-weight: 700;
            line-height: 1.8;
          }

          .presupuesto.ok {
            background: #d1fae5;
            color: #065f46;
          }

          .presupuesto.excedido {
            background: #fee2e2;
            color: #991b1b;
          }

          .vacio {
            text-align: center;
            padding: 30px;
            color: #777;
          }

          .footer {
            margin-top: 35px;
            padding-top: 12px;
            border-top: 1px solid #eee;
            text-align: center;
            color: #999;
            font-size: 10px;
          }
        </style>
      </head>

      <body>
        <header class="header">
          <div class="eyebrow">Chef Luna · Lista de compras</div>

          <h1>Tu lista de supermercado</h1>

          <div class="fecha">
            ${fecha}
            ${nombreUsuario ? ` · Para ${escaparHtml(nombreUsuario)}` : ''}
          </div>
        </header>

        ${
          categoriasHtml ||
          '<p class="vacio">No hay ingredientes en tu lista.</p>'
        }

        <div class="totales">
          <div class="total-row">
            <span>Total de ingredientes</span>
            <span>${lista.totalItems}</span>
          </div>

          <div class="total-row">
            <span>Categorías</span>
            <span>${lista.categorias.length}</span>
          </div>

          <div class="total-row total-principal">
            <span>Total estimado</span>
            <span>${formatearPrecio(lista.totalEstimado)}</span>
          </div>
        </div>

        ${presupuestoHtml}

        <footer class="footer">
          Generado por Chef Luna · ${fecha}
        </footer>
      </body>
    </html>
  `;
}


// ======================================================
// ✅ NUEVO: HTML — LISTA AGRUPADA POR RECETA
// ======================================================

export function generarHtmlListaPorRecetas(
  lista: ListaPorRecetas,
  opciones: { presupuesto?: number; nombreUsuario?: string } = {},
): string {
  const { presupuesto, nombreUsuario } = opciones;
  const fecha = new Date(lista.generadaEn).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const recetasHtml = lista.recetas
    .map((receta) => {
      const tipoEmoji = receta.tipo === 'bebida' ? '🥤' : '🍽️';
      const tipoLabel = receta.tipo === 'bebida' ? 'Bebida' : 'Comida';
      const porcionesLabel = receta.porciones
        ? `Rinde ${receta.porciones} ${receta.porciones === 1 ? 'porción' : 'porciones'}`
        : '';

      const itemsHtml = receta.items
        .map(
          (item) => `
          <li>
            <span class="check">☐</span>
            <span class="nombre">${item.nombre}</span>
            <span class="cantidad">${item.cantidad} ${item.unidad}</span>
            <span class="precio">${formatearPrecio(item.precioEstimado)}</span>
          </li>
        `,
        )
        .join('');

      return `
        <div class="receta">
          <div class="receta-header">
            <h2>${tipoEmoji} ${receta.titulo}</h2>
            <div class="receta-tags">
              <span class="tag">${tipoLabel}</span>
              ${porcionesLabel ? `<span class="tag">${porcionesLabel}</span>` : ''}
            </div>
          </div>
          <ul>${itemsHtml}</ul>
          <div class="subtotal">Subtotal receta: ${formatearPrecio(receta.subtotal)}</div>
        </div>
      `;
    })
    .join('');

  const presupuestoHtml =
    presupuesto !== undefined
      ? `
        <div class="presupuesto ${lista.totalEstimado <= presupuesto ? 'ok' : 'excedido'}">
          Presupuesto restante: ${formatearPrecio(presupuesto)} ·
          ${
            lista.totalEstimado <= presupuesto
              ? `✅ Te quedan ${formatearPrecio(presupuesto - lista.totalEstimado)}`
              : `⚠️ Excedido por ${formatearPrecio(lista.totalEstimado - presupuesto)}`
          }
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
          h1 { font-size: 24px; margin: 0 0 4px 0; color: #d97706; }
          .header { border-bottom: 2px solid #d97706; padding-bottom: 16px; margin-bottom: 24px; }
          .eyebrow { font-size: 10px; font-weight: 900; letter-spacing: 1.8px; color: #d97706; text-transform: uppercase; }
          .fecha { font-size: 12px; color: #666; margin-top: 4px; }
          .receta { margin-bottom: 26px; page-break-inside: avoid; border: 1px solid #eee; border-radius: 10px; padding: 14px 16px; }
          .receta-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
          .receta-header h2 { font-size: 16px; margin: 0; color: #1a1a1a; font-weight: 900; }
          .receta-tags { display: flex; gap: 6px; flex-shrink: 0; }
          .tag { font-size: 9px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; color: #d97706; background: #fef3c7; padding: 3px 8px; border-radius: 999px; }
          .receta ul { list-style: none; padding: 0; margin: 0; }
          .receta li { display: flex; align-items: center; padding: 6px 0; border-bottom: 1px solid #f3f3f3; font-size: 13px; }
          .check { width: 18px; font-size: 14px; }
          .nombre { flex: 2; font-weight: 700; }
          .cantidad { flex: 1; text-align: right; color: #666; }
          .precio { flex: 1; text-align: right; color: #d97706; font-weight: 900; }
          .subtotal { text-align: right; font-size: 12px; color: #d97706; margin-top: 8px; font-weight: 900; }
          .totales { border-top: 2px solid #d97706; margin-top: 24px; padding-top: 16px; font-size: 16px; font-weight: 900; }
          .totales .row { display: flex; justify-content: space-between; margin-bottom: 6px; }
          .presupuesto { margin-top: 12px; padding: 10px; border-radius: 8px; font-size: 12px; font-weight: 700; }
          .presupuesto.ok { background: #d1fae5; color: #065f46; }
          .presupuesto.excedido { background: #fee2e2; color: #991b1b; }
          .footer { margin-top: 32px; text-align: center; font-size: 10px; color: #999; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="eyebrow">Chef Luna · Lista de compras</div>
          <h1>Tu lista de compras por receta</h1>
          <div class="fecha">${fecha}${nombreUsuario ? ` · Para ${nombreUsuario}` : ''}</div>
        </div>
        ${recetasHtml}
        <div class="totales">
          <div class="row">
            <span>Total de recetas</span>
            <span>${lista.recetas.length}</span>
          </div>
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
        <div class="footer">Generado por Chef Luna · ${fecha}</div>
      </body>
    </html>
  `;
}

// ======================================================
// ✅ NUEVO: HTML — MENÚ SEMANAL (por día → receta → ingredientes)
// ======================================================

export function generarHtmlMenuSemanal(opts: {
  dias: DiaMenuLista[];
  presupuesto?: number;
  nombreUsuario?: string;
}): string {
  const { dias, presupuesto, nombreUsuario } = opts;
  const fecha = new Date().toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  let totalGeneral = 0;
  let totalRecetas = 0;

  const diasHtml = dias
    .filter((d) => d.comida || d.bebida)
    .map((d) => {
      let subtotalDia = 0;
      const bloques: string[] = [];

      const renderReceta = (
        receta: RecetaParaLista,
        emoji: string,
      ): string => {
        const enLista = construirRecetaEnLista(receta);
        subtotalDia += enLista.subtotal;
        totalRecetas += 1;
        const porcionesLabel = enLista.porciones
          ? `Rinde ${enLista.porciones} ${enLista.porciones === 1 ? 'porción' : 'porciones'}`
          : '';

        return `
          <div class="receta">
            <div class="receta-header">
              <h3>${emoji} ${enLista.titulo}</h3>
              ${porcionesLabel ? `<span class="tag">${porcionesLabel}</span>` : ''}
            </div>
            <ul>
              ${enLista.items
                .map(
                  (item) => `
                <li>
                  <span class="check">☐</span>
                  <span class="nombre">${item.nombre}</span>
                  <span class="cantidad">${item.cantidad} ${item.unidad}</span>
                  <span class="precio">${formatearPrecio(item.precioEstimado)}</span>
                </li>
              `,
                )
                .join('')}
            </ul>
            <div class="subtotal">Costo receta: ${formatearPrecio(enLista.subtotal)}</div>
          </div>
        `;
      };

      if (d.comida) bloques.push(renderReceta(d.comida, '🍽️'));
      if (d.bebida) bloques.push(renderReceta(d.bebida, '🥤'));

      totalGeneral += subtotalDia;

      return `
        <div class="dia">
          <div class="dia-header">
            <h2>📅 ${d.dia}</h2>
            <span class="dia-total">${formatearPrecio(subtotalDia)}</span>
          </div>
          ${bloques.join('')}
        </div>
      `;
    })
    .join('');

  const presupuestoHtml =
    presupuesto !== undefined
      ? `
        <div class="presupuesto ${totalGeneral <= presupuesto ? 'ok' : 'excedido'}">
          Presupuesto restante: ${formatearPrecio(presupuesto)} ·
          ${
            totalGeneral <= presupuesto
              ? `✅ Te quedan ${formatearPrecio(presupuesto - totalGeneral)}`
              : `⚠️ Excedido por ${formatearPrecio(totalGeneral - presupuesto)}`
          }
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
          h1 { font-size: 24px; margin: 0 0 4px 0; color: #d97706; }
          .header { border-bottom: 2px solid #d97706; padding-bottom: 16px; margin-bottom: 24px; }
          .eyebrow { font-size: 10px; font-weight: 900; letter-spacing: 1.8px; color: #d97706; text-transform: uppercase; }
          .fecha { font-size: 12px; color: #666; margin-top: 4px; }
          .dia { margin-bottom: 30px; page-break-inside: avoid; }
          .dia-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 2px solid #f3f3f3; }
          .dia-header h2 { font-size: 18px; margin: 0; color: #d97706; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; }
          .dia-total { font-size: 14px; font-weight: 900; color: #1a1a1a; }
          .receta { margin-bottom: 14px; border: 1px solid #eee; border-radius: 10px; padding: 12px 14px; }
          .receta-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
          .receta-header h3 { font-size: 14px; margin: 0; color: #1a1a1a; font-weight: 900; }
          .tag { font-size: 9px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; color: #d97706; background: #fef3c7; padding: 3px 8px; border-radius: 999px; flex-shrink: 0; }
          .receta ul { list-style: none; padding: 0; margin: 0; }
          .receta li { display: flex; align-items: center; padding: 5px 0; border-bottom: 1px solid #f3f3f3; font-size: 12px; }
          .check { width: 16px; font-size: 12px; }
          .nombre { flex: 2; font-weight: 700; }
          .cantidad { flex: 1; text-align: right; color: #666; }
          .precio { flex: 1; text-align: right; color: #d97706; font-weight: 900; }
          .subtotal { text-align: right; font-size: 11px; color: #d97706; margin-top: 6px; font-weight: 900; }
          .totales { border-top: 2px solid #d97706; margin-top: 24px; padding-top: 16px; font-size: 16px; font-weight: 900; }
          .totales .row { display: flex; justify-content: space-between; margin-bottom: 6px; }
          .presupuesto { margin-top: 12px; padding: 10px; border-radius: 8px; font-size: 12px; font-weight: 700; }
          .presupuesto.ok { background: #d1fae5; color: #065f46; }
          .presupuesto.excedido { background: #fee2e2; color: #991b1b; }
          .footer { margin-top: 32px; text-align: center; font-size: 10px; color: #999; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="eyebrow">Chef Luna · Menú semanal</div>
          <h1>Tu menú de la semana</h1>
          <div class="fecha">${fecha}${nombreUsuario ? ` · Para ${nombreUsuario}` : ''}</div>
        </div>
        ${diasHtml || '<p>No hay recetas asignadas en el menú semanal.</p>'}
        <div class="totales">
          <div class="row">
            <span>Total de recetas</span>
            <span>${totalRecetas}</span>
          </div>
          <div class="row">
            <span>Costo estimado de la semana</span>
            <span>${formatearPrecio(totalGeneral)}</span>
          </div>
        </div>
        ${presupuestoHtml}
        <div class="footer">Generado por Chef Luna · ${fecha}</div>
      </body>
    </html>
  `;
}

// ======================================================
// HTML — UNA SOLA RECETA (lo que ya tenías)
// ======================================================


export function generarHtmlReceta(
  receta: RecetaParaLista,
  opciones: { presupuesto?: number } = {},
): string {
  const { presupuesto } = opciones;

  // Utilizamos la misma lógica de escalado que la lista de compras.
  const recetaLista = construirRecetaEnLista(receta);

  const fecha = new Date().toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const itemsHtml = recetaLista.items
    .map((item) => {
      return `
        <li>
          <span class="check">☐</span>
          <span class="nombre">${escaparHtml(item.nombre)}</span>
          <span class="cantidad">
            ${item.cantidad} ${escaparHtml(item.unidad)}
          </span>
          <span class="precio">
            ${formatearPrecio(item.precioEstimado)}
          </span>
        </li>
      `;
    })
    .join('');

  const totalEstimado = recetaLista.subtotal;

  const presupuestoHtml =
    presupuesto !== undefined
      ? `
        <div class="presupuesto ${
          totalEstimado <= presupuesto ? 'ok' : 'excedido'
        }">
          Presupuesto: ${formatearPrecio(presupuesto)}
          <br />
          ${
            totalEstimado <= presupuesto
              ? `Te quedan ${formatearPrecio(
                  presupuesto - totalEstimado,
                )}`
              : `Excedido por ${formatearPrecio(
                  totalEstimado - presupuesto,
                )}`
          }
        </div>
      `
      : '';

  const porcionesLabel = recetaLista.porciones
    ? `Rinde ${recetaLista.porciones} ${
        recetaLista.porciones === 1 ? 'porción' : 'porciones'
      }`
    : '';

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />

        <style>
          * {
            box-sizing: border-box;
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont,
              'Segoe UI', Roboto, sans-serif;
            padding: 32px;
            color: #1a1a1a;
            font-size: 14px;
          }

          h1 {
            font-size: 22px;
            margin: 0 0 4px 0;
            color: #d97706;
          }

          .header {
            border-bottom: 2px solid #d97706;
            padding-bottom: 14px;
            margin-bottom: 20px;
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

          .porciones {
            display: inline-block;
            margin-top: 8px;
            font-size: 10px;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #d97706;
            background: #fef3c7;
            padding: 4px 10px;
            border-radius: 999px;
          }

          .subtitulo {
            font-size: 16px;
            font-weight: 900;
            margin: 24px 0 12px;
          }

          ul {
            list-style: none;
            padding: 0;
            margin: 0;
          }

          li {
            display: flex;
            align-items: center;
            padding: 9px 0;
            border-bottom: 1px solid #eee;
            font-size: 13px;
            gap: 8px;
          }

          .check {
            width: 20px;
            font-size: 16px;
          }

          .nombre {
            flex: 2;
            font-weight: 700;
          }

          .cantidad {
            flex: 1;
            text-align: right;
            color: #666;
          }

          .precio {
            flex: 1;
            text-align: right;
            color: #d97706;
            font-weight: 900;
          }

          .totales {
            border-top: 2px solid #d97706;
            margin-top: 20px;
            padding-top: 14px;
            font-size: 15px;
            font-weight: 900;
          }

          .total-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
          }

          .presupuesto {
            margin-top: 16px;
            padding: 12px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 700;
            line-height: 1.7;
          }

          .presupuesto.ok {
            background: #d1fae5;
            color: #065f46;
          }

          .presupuesto.excedido {
            background: #fee2e2;
            color: #991b1b;
          }

          .footer {
            margin-top: 32px;
            text-align: center;
            font-size: 10px;
            color: #999;
          }

          .vacio {
            color: #777;
            padding: 16px 0;
          }
        </style>
      </head>

      <body>
        <div class="header">
          <div class="eyebrow">
            Chef Luna · Lista de compras
          </div>

          <h1>${escaparHtml(recetaLista.titulo)}</h1>

          <div class="fecha">
            ${fecha}
          </div>

          ${
            porcionesLabel
              ? `<div class="porciones">${porcionesLabel}</div>`
              : ''
          }
        </div>

        <div class="subtitulo">
          Ingredientes
        </div>

        ${
          itemsHtml
            ? `<ul>${itemsHtml}</ul>`
            : `<p class="vacio">Esta receta no tiene ingredientes registrados.</p>`
        }

        <div class="totales">
          <div class="total-row">
            <span>Total de ingredientes</span>
            <span>${recetaLista.items.length}</span>
          </div>

          <div class="total-row">
            <span>Costo estimado</span>
            <span>${formatearPrecio(totalEstimado)}</span>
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
