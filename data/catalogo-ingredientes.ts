// data/catalogo-ingredientes/index.ts
// ======================================================
// 🧺 CATÁLOGO DE INGREDIENTES · CHEF LUNA
// ======================================================
// Arquitectura:
//
// - CATALOGO_INGREDIENTES se construye UNA vez al cargar el módulo.
// - Se valida cada entrada; una entrada inválida se descarta con
//   warning en __DEV__ (no tumba el módulo, no rompe la app).
// - Los índices (exacto, id, categoría, búsqueda) se construyen UNA vez.
// - Las búsquedas NO re-normalizan strings: usan índice pre-normalizado.
// - El catálogo, sus items y los arrays expuestos están congelados
//   (Object.freeze) para evitar mutaciones accidentales en runtime.
// - Todos los console.warn / console.log de debug están bajo __DEV__.
//
// Para agregar un ingrediente nuevo: edita el archivo de su categoría
// (catalogo-ingredientes/verduras.ts, etc.), NO este archivo.
// ======================================================

import { BASES_CULINARIAS } from './catalogo-ingredientes/bases';
import { CONDIMENTOS } from './catalogo-ingredientes/condimentos';
import { DESPENSA } from './catalogo-ingredientes/despensa';
import { CATALOGO_FRUTAS } from './catalogo-ingredientes/frutas';
import { LACTEOS } from './catalogo-ingredientes/lacteos';
import { PROTEINAS } from './catalogo-ingredientes/proteinas';
import { PROTEINAS_VEGETALES } from './catalogo-ingredientes/proteinas-vegetales';
import { SEMILLAS_CEREALES } from './catalogo-ingredientes/semillas-cereales';
import { CATALOGO_VERDURAS } from './catalogo-ingredientes/verduras';
import { BEBIDAS } from './catalogo-ingredientes/bebidas';
import { PANADERIA } from './catalogo-ingredientes/panaderia';
import { REPOSTERIA } from './catalogo-ingredientes/reposteria/reposteria';
import type { PerfilSabor } from '@/types/perfilSabor';

// ======================================================
// 🧺 TIPOS
// ======================================================

export const CATEGORIAS_INGREDIENTE = [
  'despensa',
  'refrigerador',
  'lacteos',
  'proteinas',
  'verduras',
  'frutas',
  'especias',
  'condimentos',
  'panaderia',
  'reposteria',
  'bebidas',
  'botanas',
  'proteinas_vegetales',
  'salsas_base',
  'bases_culinarias',
  'salsas',
  'preparaciones',
  'chiles',
  'carnes',
  'chiles_secos',
] as const;

export type CategoriaIngrediente = (typeof CATEGORIAS_INGREDIENTE)[number];

export type IngredienteCatalogo = {
  id: string;
  nombre: string;
  aliases: string[];
  emoji?: string;

  // 💰 COSTO Y MEDIDAS
  precioUnitario: number;
  unidad: string;
  unidadCompra?: string;
  cantidadCompra?: number;
  compraFraccionable?: boolean;
  pesoPorUnidad?: number;
  densidadGPorMl?: number;
  factorConversion?: number;

  precio?: {
    minimo: number;
    promedio: number;
    maximo: number;
    moneda: 'MXN';
    actualizado: string;
  };

  // 📦 CLASIFICACIÓN
  categoria: CategoriaIngrediente;
  subcategoria?: string;

  // 🧾 GENERAL
  basico?: boolean;
  tags?: string[];
  cocinas?: string[];
  tecnicas?: string[];
  nivel?: 'basico' | 'intermedio' | 'avanzado' | 'chef';

  // 🌙 CHEF LUNA / MOTOR
  familias?: string[];
  usos?: string[];
  roles?: string[];
  combinaCon?: string[];
  sustitutos?: string[];
  sustitutosEconomicos?: string[];

  // 👅 SABOR Y PRODUCTO
  perfilSabor?: PerfilSabor;
  sabores?: string[];
  texturas?: string[];
  temporada?: string[];
  conservacion?: string;

  // 🍳 RECETAS
  recetasCompatibles?: string[];
};

// ======================================================
// 📚 CATÁLOGO BASE
// ======================================================

const CATALOGO_BASE: IngredienteCatalogo[] = [
  ...CONDIMENTOS,
  ...DESPENSA,
  ...CATALOGO_FRUTAS,
  ...LACTEOS,
  ...PROTEINAS,
  ...PROTEINAS_VEGETALES,
  ...SEMILLAS_CEREALES,
  ...CATALOGO_VERDURAS,
  ...BASES_CULINARIAS,
  ...BEBIDAS,
  ...PANADERIA,
  ...REPOSTERIA,
];

// ======================================================
// ⚖️ ENRIQUECIMIENTO AUTOMÁTICO
// ======================================================
// Ingredientes que se venden por peso o volumen (kg/g/litro/ml) y no
// traen presentación ni bandera de fraccionable se marcan automáticamente
// para que el cálculo de compra use precio proporcional.

const UNIDADES_FRACCIONABLES = new Set(['kg', 'g', 'litro', 'ml']);

function enriquecerCatalogo(base: IngredienteCatalogo[]): IngredienteCatalogo[] {
  return base.map((item) => {
    const unidad = String(item.unidad ?? '').toLowerCase();
    const sinPresentacion = item.cantidadCompra === undefined;
    const sinBandera = item.compraFraccionable === undefined;

    if (sinBandera && sinPresentacion && UNIDADES_FRACCIONABLES.has(unidad)) {
      return { ...item, compraFraccionable: true };
    }

    return item;
  });
}

// ======================================================
// ✅ VALIDACIÓN
// ======================================================

/**
 * Valida que un objeto tenga la forma mínima para poder indexarse
 * sin riesgo de lanzar TypeError durante la construcción de índices.
 * No valida tipos opcionales ni coherencia de negocio (eso es del PR).
 */
function esIngredienteValido(ing: unknown): ing is IngredienteCatalogo {
  if (!ing || typeof ing !== 'object') return false;
  const x = ing as Record<string, unknown>;
  if (typeof x.id !== 'string' || !x.id.trim()) return false;
  if (typeof x.nombre !== 'string' || !x.nombre.trim()) return false;
  if (!Array.isArray(x.aliases)) return false;
  if (typeof x.categoria !== 'string' || !x.categoria) return false;
  if (typeof x.precioUnitario !== 'number' || Number.isNaN(x.precioUnitario)) {
    return false;
  }
  return true;
}

// ======================================================
// 🧊 CATÁLOGO CONGELADO Y EXPORTADO
// ======================================================

const CATALOGO_ENRIQUECIDO = enriquecerCatalogo(CATALOGO_BASE);

const CATALOGO_VALIDADO = CATALOGO_ENRIQUECIDO.filter((ing, i) => {
  if (esIngredienteValido(ing)) return true;
  if (typeof __DEV__ !== 'undefined' && __DEV__) {
    console.warn(
      `[CATÁLOGO] Ingrediente inválido en posición ${i}, descartado:`,
      ing,
    );
  }
  return false;
});

export const CATALOGO_INGREDIENTES: readonly IngredienteCatalogo[] =
  Object.freeze(CATALOGO_VALIDADO.map((ing) => Object.freeze(ing)));

// ======================================================
// 🔤 NORMALIZACIÓN
// ======================================================

/**
 * Normaliza texto para matching:
 * lowercase · sin acentos · `-`/`_` → espacio · solo alfanumérico · trim.
 *
 * Ejemplos:
 *   "Jitomate"         → "jitomate"
 *   "Chile-Ancho"      → "chile ancho"
 *   "  Ají_amarillo  " → "aji amarillo"
 *
 * Nunca lanza: si recibe algo que no es string, devuelve ''.
 */
export function normalizarIngrediente(texto: string): string {
  if (typeof texto !== 'string') return '';
  return texto
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-_]/g, ' ')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Igual que `normalizarIngrediente` pero con `_` como separador (útil para IDs). */
export function normalizarID(texto: string): string {
  const norm = normalizarIngrediente(texto);
  return norm ? norm.replace(/\s+/g, '_') : '';
}

// ======================================================
// 🎨 EMOJIS DE RESPALDO
// ======================================================

const EMOJIS_POR_CATEGORIA: Record<CategoriaIngrediente | 'default', string> = {
  frutas: '🍎',
  verduras: '🥦',
  proteinas: '🥩',
  carnes: '🥩',
  proteinas_vegetales: '🌱',
  lacteos: '🧀',
  panaderia: '🍞',
  reposteria: '🧁',
  bebidas: '🥤',
  condimentos: '🧂',
  especias: '🌿',
  despensa: '🥫',
  refrigerador: '🍽️',
  botanas: '🍽️',
  salsas_base: '🍽️',
  bases_culinarias: '🍽️',
  salsas: '🍽️',
  preparaciones: '🍽️',
  chiles: '🌶️',
  chiles_secos: '🌶️',
  default: '🍽️',
};

// ======================================================
// ⚡ ÍNDICES (se construyen UNA vez)
// ======================================================

type EntradaBusqueda = {
  ingrediente: IngredienteCatalogo;
  /** Variantes (id, nombre, aliases, tags) YA normalizadas */
  opciones: string[];
  /** Nombre normalizado (para ordenar coincidencias exactas primero) */
  nombreNormalizado: string;
};

/** 🎯 Exact match: id, nombre, alias normalizados → ingrediente */
const INDICE_EXACTO = new Map<string, IngredienteCatalogo>();

/** 🆔 ID normalizado → ingrediente (O(1)) */
const INDICE_POR_ID = new Map<string, IngredienteCatalogo>();

/** 🔎 Búsqueda libre: cada ingrediente con sus opciones pre-normalizadas */
const INDICE_BUSQUEDA: EntradaBusqueda[] = [];

/** 📦 Categoría → ingredientes (arrays congelados al final) */
const INDICE_POR_CATEGORIA = new Map<
  CategoriaIngrediente,
  IngredienteCatalogo[]
>();

/** 🧪 Colisiones detectadas al construir (solo informativo en dev) */
type ColisionIngrediente = {
  clave: string;
  existente: string;
  nuevo: string;
  tipo: 'alias' | 'id';
};

const COLISIONES: ColisionIngrediente[] = [];


 // ======================================================
// 🏗 CONSTRUIR ÍNDICES
// ======================================================

for (const ingrediente of CATALOGO_INGREDIENTES) {
  // 1) Índice de ID
  const idNorm = normalizarID(ingrediente.id);

  if (!idNorm) {
    if (typeof __DEV__ !== 'undefined' && __DEV__) {
      console.warn('[CATÁLOGO] ID no normalizable:', ingrediente);
    }
    continue;
  }

  const yaExisteId = INDICE_POR_ID.get(idNorm);

  if (yaExisteId) {
    COLISIONES.push({
      clave: ingrediente.id,
      existente: yaExisteId.id,
      nuevo: ingrediente.id,
      tipo: 'id',
    });
    continue;
  }

  INDICE_POR_ID.set(idNorm, ingrediente);

  // 2) Índice exacto: ID, nombre y alias
  const aliases = ingrediente.aliases ?? [];
  const opcionesExactas = [ingrediente.id, ingrediente.nombre, ...aliases];

  for (const opcion of opcionesExactas) {
    const clave = normalizarIngrediente(opcion);
    if (!clave) continue;

    const existente = INDICE_EXACTO.get(clave);

    if (existente) {
      // Repetición del mismo ingrediente: no es colisión.
      if (existente.id === ingrediente.id) continue;

      // Dos ingredientes diferentes comparten una clave.
      COLISIONES.push({
        clave,
        existente: existente.id,
        nuevo: ingrediente.id,
        tipo: 'alias',
      });

      continue;
    }

    INDICE_EXACTO.set(clave, ingrediente);
  } // ← ESTA LLAVE FALTABA

  // 3) Índice por categoría
  const cat = ingrediente.categoria;

  if (!INDICE_POR_CATEGORIA.has(cat)) {
    INDICE_POR_CATEGORIA.set(cat, []);
  }

  INDICE_POR_CATEGORIA.get(cat)!.push(ingrediente);

  // 4) Índice de búsqueda
  const opcionesBusqueda = [
    ingrediente.id,
    ingrediente.nombre,
    ...aliases,
    ...(ingrediente.tags ?? []),
  ]
    .map((op) => normalizarIngrediente(op))
    .filter(Boolean);

  INDICE_BUSQUEDA.push({
    ingrediente,
    opciones: opcionesBusqueda,
    nombreNormalizado: normalizarIngrediente(ingrediente.nombre),
  });
}

// Congelar arrays de categoría
for (const [cat, lista] of INDICE_POR_CATEGORIA.entries()) {
  INDICE_POR_CATEGORIA.set(cat, Object.freeze(lista) as IngredienteCatalogo[]);
}

// ======================================================
// 🧪 AVISO DE COLISIONES
// ======================================================

if (typeof __DEV__ !== 'undefined' && __DEV__ && COLISIONES.length > 0) {
  console.warn(
    `⚠️ CATÁLOGO: ${COLISIONES.length} ${
      COLISIONES.length === 1 ? 'colisión detectada' : 'colisiones detectadas'
    }.`,
  );

  COLISIONES.forEach((c, i) => {
    const etiqueta = c.tipo === 'id' ? 'ID duplicado' : 'alias duplicado';

    console.warn(
      `⚠️ ${etiqueta} ${i + 1}: "${c.clave}" → ${c.existente} / ${c.nuevo}`,
    );
  });
}


// ======================================================
// 🎯 API · OBTENER
// ======================================================

/**
 * Busca un ingrediente por nombre, id o alias (match exacto, normalizado).
 * Devuelve `undefined` si no existe o si el input no es un string utilizable.
 */
export function obtenerIngrediente(
  texto: string,
): IngredienteCatalogo | undefined {
  const normalizado = normalizarIngrediente(texto);
  if (!normalizado) return undefined;
  return INDICE_EXACTO.get(normalizado);
}

/**
 * Busca un ingrediente por su ID (normalizado). Complejidad O(1).
 * Útil para resolver referencias en recetas y despensa.
 */
export function obtenerIngredientePorId(
  id: string,
): IngredienteCatalogo | undefined {
  if (typeof id !== 'string' || !id) return undefined;
  return INDICE_POR_ID.get(normalizarID(id));
}

/**
 * Devuelve el emoji del ingrediente:
 * 1) `emoji` propio si existe,
 * 2) emoji de su categoría,
 * 3) fallback 🍽️.
 */
export function obtenerEmojiIngrediente(idONombre: string): string {
  const ingrediente =
    obtenerIngrediente(idONombre) ?? obtenerIngredientePorId(idONombre);
  if (!ingrediente) return EMOJIS_POR_CATEGORIA.default;
  if (ingrediente.emoji) return ingrediente.emoji;
  return (
    EMOJIS_POR_CATEGORIA[ingrediente.categoria] ?? EMOJIS_POR_CATEGORIA.default
  );
}

// ======================================================
// 🔎 BÚSQUEDA LIBRE
// ======================================================

/**
 * Memoización de búsquedas. El catálogo es estático tras la carga,
 * así que el cache es seguro de por vida del módulo.
 * Tope duro para no crecer sin control con queries arbitrarias.
 */
const CACHE_BUSQUEDA = new Map<string, IngredienteCatalogo[]>();
const CACHE_BUSQUEDA_MAX = 50;

/**
 * Busca ingredientes que contengan el texto en id, nombre, aliases o tags.
 *
 * - Usa índice pre-normalizado (sin normalizar en cada llamada).
 * - Query de 1 char: solo devuelve exact match (evita resultados masivos).
 * - El check inverso (query contiene opción) exige coincidencia de
 *   PALABRA COMPLETA en la query, para evitar falsos positivos como
 *   "salmon" → "sal".
 * - Orden:
 *     1) exact match (por id/nombre/alias) primero,
 *     2) coincidencia exacta de nombre,
 *     3) alfabético (locale es).
 *
 * @param texto  Query del usuario (cualquier case, acentos, etc.)
 * @param limite Opcional. Si se pasa, corta el resultado a N elementos.
 */
export function buscarIngrediente(
  texto: string,
  limite?: number,
): IngredienteCatalogo[] {
  const normalizado = normalizarIngrediente(texto);
  if (!normalizado) return [];

  const exacto = INDICE_EXACTO.get(normalizado);

  // Query de 1 char → solo exact match
  if (normalizado.length < 2) {
    return exacto ? [exacto] : [];
  }

  // Cache hit
  const cacheKey = `${normalizado}|${limite ?? ''}`;
  const cacheado = CACHE_BUSQUEDA.get(cacheKey);
  if (cacheado) return cacheado;

  const palabrasQuery = normalizado.split(' ').filter(Boolean);

  type Match = {
    ingrediente: IngredienteCatalogo;
    nombreCoincide: boolean;
  };

  const matches: Match[] = [];

  for (const entry of INDICE_BUSQUEDA) {
    const coincide = entry.opciones.some((opcion) => {
      // 1) La opción contiene la query → match directo
      if (opcion.includes(normalizado)) return true;

      // 2) La query contiene la opción → solo si la opción forma
      //    palabra completa dentro de la query (evita "salmon" → "sal")
      if (normalizado.length >= 3) {
        return palabrasQuery.some(
          (palabra) =>
            palabra === opcion ||
            (opcion.length >= 4 && palabra.includes(opcion)),
        );
      }
      return false;
    });

    if (coincide) {
      matches.push({
        ingrediente: entry.ingrediente,
        nombreCoincide: entry.nombreNormalizado === normalizado,
      });
    }
  }

  const exactoId = exacto?.id;
  matches.sort((a, b) => {
    // 1) Exact match (por id/nombre/alias) primero
    if (exactoId) {
      const aExacto = a.ingrediente.id === exactoId;
      const bExacto = b.ingrediente.id === exactoId;
      if (aExacto !== bExacto) return aExacto ? -1 : 1;
    }

    // 2) Coincidencia exacta de nombre
    if (a.nombreCoincide !== b.nombreCoincide) {
      return a.nombreCoincide ? -1 : 1;
    }

    // 3) Alfabético
    return a.ingrediente.nombre.localeCompare(b.ingrediente.nombre, 'es');
  });

  let resultado = matches.map((m) => m.ingrediente);

  if (typeof limite === 'number' && limite >= 0 && resultado.length > limite) {
    resultado = resultado.slice(0, limite);
  }

  // Guardar en cache (con tope)
  if (CACHE_BUSQUEDA.size >= CACHE_BUSQUEDA_MAX) {
    CACHE_BUSQUEDA.clear();
  }
  CACHE_BUSQUEDA.set(cacheKey, resultado);

  return resultado;
}

// ======================================================
// 📦 HELPERS PÚBLICOS
// ======================================================

const ARRAY_VACIO: readonly IngredienteCatalogo[] = Object.freeze([]);

/** Devuelve todos los ingredientes de una categoría (array congelado). */
export function ingredientesPorCategoria(
  categoria: CategoriaIngrediente,
): readonly IngredienteCatalogo[] {
  return INDICE_POR_CATEGORIA.get(categoria) ?? ARRAY_VACIO;
}

/** Devuelve la lista de categorías con al menos un ingrediente. */
export function categoriasDisponibles(): readonly CategoriaIngrediente[] {
  return Object.freeze([...INDICE_POR_CATEGORIA.keys()]);
}

/**
 * Devuelve las categorías declaradas en el tipo que NO tienen ningún
 * ingrediente cargado. Útil para detectar olvidos en dev / CI.
 */
export function categoriasVacias(): CategoriaIngrediente[] {
  return CATEGORIAS_INGREDIENTE.filter(
    (c) => !INDICE_POR_CATEGORIA.has(c),
  ) as CategoriaIngrediente[];
}

/** Ingredientes marcados como `basico: true` (precomputado). */
const BASICOS: readonly IngredienteCatalogo[] = Object.freeze(
  CATALOGO_INGREDIENTES.filter((i) => i.basico === true),
);

/** Devuelve los ingredientes marcados como `basico: true`. */
export function ingredientesBasicos(): readonly IngredienteCatalogo[] {
  return BASICOS;
}

/**
 * Estadísticas del catálogo (útil para pantallas de debug o analytics).
 * Incluye categorías vacías con valor 0 para visibilidad.
 */
export function statsCatalogo(): {
  total: number;
  porCategoria: Record<CategoriaIngrediente, number>;
  colisiones: number;
  basicos: number;
  categoriasVacias: CategoriaIngrediente[];
} {
  const porCategoria = {} as Record<CategoriaIngrediente, number>;
  for (const cat of CATEGORIAS_INGREDIENTE) {
    porCategoria[cat] = INDICE_POR_CATEGORIA.get(cat)?.length ?? 0;
  }

  return {
    total: CATALOGO_INGREDIENTES.length,
    porCategoria,
    colisiones: COLISIONES.length,
    basicos: BASICOS.length,
    categoriasVacias: categoriasVacias(),
  };
}

// ======================================================
// 🧪 LOG DE DEBUG (solo desarrollo)
// ======================================================

if (typeof __DEV__ !== 'undefined' && __DEV__) {
  const stats = statsCatalogo();
  console.log(
    `[CATÁLOGO] ${stats.total} ingredientes · ${stats.basicos} básicos · ${stats.colisiones} colisiones`,
  );
  console.log('[CATÁLOGO] por categoría:', stats.porCategoria);
  if (stats.categoriasVacias.length > 0) {
    console.log('[CATÁLOGO] categorías vacías:', stats.categoriasVacias);
  }
}