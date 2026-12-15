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
// 🧺 TIPO INGREDIENTE DEL CATÁLOGO
// ======================================================

export type IngredienteCatalogo = {
  id: string;
  nombre: string;
  aliases: string[];

  // 👇 NIVEL DIOS: Agregamos el emoji al tipo
  emoji?: string;

  // ====================================================
  // 💰 COSTO Y MEDIDAS
  // ====================================================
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

  // ====================================================
  // 📦 CLASIFICACIÓN
  // ====================================================
  categoria:
    | 'despensa'
    | 'refrigerador'
    | 'lacteos'
    | 'proteinas'
    | 'verduras'
    | 'frutas'
    | 'especias'
    | 'condimentos'
    | 'panaderia'
    | 'reposteria'
    | 'bebidas'
    | 'botanas'
    | 'proteinas_vegetales'
    | 'salsas_base'
    | 'bases_culinarias'
    | 'salsas'
    | 'preparaciones'
    | 'chiles'
    | 'carnes'
    | 'chiles_secos';

  subcategoria?: string;

  // ====================================================
  // 🧾 GENERAL
  // ====================================================
  basico?: boolean;
  tags?: string[];
  cocinas?: string[];
  tecnicas?: string[];
  nivel?: 'basico' | 'intermedio' | 'avanzado' | 'chef';

  // ====================================================
  // 🌙 CHEF LUNA / MOTOR
  // ====================================================
  familias?: string[];
  usos?: string[];
  roles?: string[];
  combinaCon?: string[];
  sustitutos?: string[];
  sustitutosEconomicos?: string[];

  // ====================================================
  // 👅 SABOR Y PRODUCTO
  // ====================================================
  perfilSabor?: PerfilSabor;
  sabores?: string[];
  texturas?: string[];
  temporada?: string[];
  conservacion?: string;

  // ====================================================
  // 🍳 RECETAS
  // ====================================================
  recetasCompatibles?: string[];
};

// ======================================================
// 📚 CATÁLOGO MAESTRO
// ======================================================

export const CATALOGO_INGREDIENTES: IngredienteCatalogo[] = [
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
// 🔤 NORMALIZACIÓN HUMANA
// ======================================================

export function normalizarIngrediente(texto: string): string {
  return texto
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Quita acentos
    .replace(/[-_]/g, ' ')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ');
}

// ======================================================
// 🆔 NORMALIZACIÓN DE ID
// ======================================================

export function normalizarID(texto: string): string {
  return normalizarIngrediente(texto).replace(/\s+/g, '_');
}

// ======================================================
// 🎨 SISTEMA DE EMOJIS DE RESPALDO (NIVEL DIOS)
// ======================================================
// Si un ingrediente no tiene emoji, usamos uno por categoría.
const EMOJIS_POR_CATEGORIA: Record<string, string> = {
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
  default: '🍽️' // El plato genérico (último recurso)
};

// ======================================================
// ⚡ ÍNDICE RÁPIDO
// ======================================================

const INDICE_INGREDIENTES = new Map<string, IngredienteCatalogo>();

// ======================================================
// 🧪 COLISIONES DEL CATÁLOGO
// ======================================================

type ColisionIngrediente = {
  clave: string;
  existente: string;
  nuevo: string;
};

const COLISIONES: ColisionIngrediente[] = [];

// ======================================================
// 🏗 CONSTRUIR ÍNDICE
// ======================================================

for (const ingrediente of CATALOGO_INGREDIENTES) {
  const opciones = [ingrediente.id, ingrediente.nombre, ...ingrediente.aliases];

  for (const opcion of opciones) {
    const clave = normalizarIngrediente(opcion);

    if (!clave) continue;

    const existente = INDICE_INGREDIENTES.get(clave);

    if (existente && existente.id === ingrediente.id) continue;

    if (existente && existente.id !== ingrediente.id) {
      COLISIONES.push({ clave, existente: existente.id, nuevo: ingrediente.id });
      continue;
    }

    INDICE_INGREDIENTES.set(clave, ingrediente);
  }
}

// ======================================================
// 🧪 AVISO DE COLISIONES (Solo en Desarrollo)
// ======================================================

if (__DEV__ && COLISIONES.length > 0) {
  console.warn(
    `⚠️ CATÁLOGO: ${COLISIONES.length} ${
      COLISIONES.length === 1 ? 'alias o nombre duplicado' : 'alias o nombres duplicados'
    }.`
  );

  COLISIONES.forEach((colision, index) => {
    console.warn(
      `⚠️ Colisión ${index + 1}: "${colision.clave}" → ${colision.existente} / ${colision.nuevo}`
    );
  });
}

// ======================================================
// 🎯 BUSCAR EXACTO
// ======================================================

export function obtenerIngrediente(texto: string): IngredienteCatalogo | undefined {
  const normalizado = normalizarIngrediente(texto);
  if (!normalizado) return undefined;
  return INDICE_INGREDIENTES.get(normalizado);
}

// ======================================================
// 🆔 OBTENER POR ID
// ======================================================

export function obtenerIngredientePorId(id: string): IngredienteCatalogo | undefined {
  const idNormalizado = normalizarID(id);
  return CATALOGO_INGREDIENTES.find(
    (ingrediente) => normalizarID(ingrediente.id) === idNormalizado
  );
}

// ======================================================
// 🎨 OBTENER EMOJI (NIVEL DIOS)
// ======================================================
/**
 * Obtiene el emoji de un ingrediente.
 * 1. Busca el emoji explícito en el ingrediente.
 * 2. Si no existe, busca un emoji según su categoría.
 * 3. Si no hay categoría válida, usa el plato (🍽️).
 */
export function obtenerEmojiIngrediente(idONombre: string): string {
  const ingrediente = obtenerIngrediente(idONombre);
  
  if (!ingrediente) return EMOJIS_POR_CATEGORIA.default;
  
  // Si el ingrediente ya tiene un emoji definido en su archivo, úsalo.
  if (ingrediente.emoji) return ingrediente.emoji;
  
  // Si no, usa el de su categoría.
  return EMOJIS_POR_CATEGORIA[ingrediente.categoria] || EMOJIS_POR_CATEGORIA.default;
}

// ======================================================
// 🔎 BUSCADOR LIBRE
// ======================================================

export function buscarIngrediente(texto: string): IngredienteCatalogo[] {
  const normalizado = normalizarIngrediente(texto);
  if (!normalizado) return [];

  const exacto = INDICE_INGREDIENTES.get(normalizado);

  const resultados = CATALOGO_INGREDIENTES.filter((ingrediente) => {
    const opciones = [
      ingrediente.id,
      ingrediente.nombre,
      ...ingrediente.aliases,
      ...(ingrediente.tags ?? []),
    ];

    return opciones.some((opcion) => {
      const opcionNormalizada = normalizarIngrediente(opcion);
      return (
        opcionNormalizada.includes(normalizado) ||
        normalizado.includes(opcionNormalizada)
      );
    });
  }).sort((a, b) => {
    if (exacto?.id === a.id && exacto?.id !== b.id) return -1;
    if (exacto?.id === b.id && exacto?.id !== a.id) return 1;

    const nombreA = normalizarIngrediente(a.nombre);
    const nombreB = normalizarIngrediente(b.nombre);

    if (nombreA === normalizado && nombreB !== normalizado) return -1;
    if (nombreB === normalizado && nombreA !== normalizado) return 1;

    return a.nombre.localeCompare(b.nombre, 'es');
  });

  // Evitar duplicados
  const unicos = new Map<string, IngredienteCatalogo>();
  resultados.forEach((ingrediente) => {
    if (!unicos.has(ingrediente.id)) {
      unicos.set(ingrediente.id, ingrediente);
    }
  });

  return [...unicos.values()];
}