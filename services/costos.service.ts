// services/costos.service.ts
//
// 💰 Servicio de cálculo de costos de recetas.
//
// Responsable de:
//   - Convertir unidades entre receta y catálogo (peso ↔ volumen ↔ piezas ↔ botellas)
//   - Calcular costo por ingrediente (con ajuste de precio regional)
//   - Calcular costo total y por porción de una receta completa
//
// ⚡ Cambios recientes (v2):
//   - Fix: conversión `botella ↔ litro` (1 botella = 750 ml = 0.75 L)
//     → arregla Risotto, Coq au Vin, Boeuf Bourguignon, Bouillabaisse,
//       Cassoulet, Canard à l'Orange
//   - Fix: fallback de pesos por pieza (`PESO_FALLBACK_PIEZA`) para
//     ingredientes sin `pesoPorUnidad` en catálogo ni en `PESO_POR_UNIDAD`
//     → arregla Pad Thai, Ramen Tonkotsu, Bouillabaisse, Ratatouille,
//       Queso relleno yucateco, Tikin Xic
//   - Mejora: `normalizarUnidad` ahora reconoce `'botellas'` (plural)
//   - Mejora: JSDoc + orden de operaciones más claro

import { RECETAS } from '@/data/recetas';
import type { IngredienteCatalogo } from '@/data/catalogo-ingredientes';
import { resolverIngrediente } from '@/utils/resolverIngrediente';
import {
  REGION_NACIONAL_ID,
  ajustarPrecioRegional,
  type RegionId,
} from '@/data/regiones-mexico';
import type {
  IngredienteReceta,
  Receta,
  RecetaConCosto,
} from '@/types/receta';
import {
  PESO_POR_UNIDAD,
  PESO_POR_ENVASE,
  PESO_POR_MEDIDA,
} from '@/utils/conversionIngredientes';
import { DENSIDADES_G_POR_ML } from '@/data/conversiones-unidades';

// ======================================================
// 🍷 CONSTANTES DE CONVERSIÓN
// ======================================================

/** 1 botella estándar de vino = 750 ml = 0.75 litros */
const BOTELLA_LITROS = 0.75;

/**
 * 🆕 Fallback local de pesos por pieza.
 *
 * Solo se usa como ÚLTIMO recurso si:
 *   1. El catálogo no tiene `pesoPorUnidad` en el ingrediente
 *   2. `PESO_POR_UNIDAD` (tabla externa) no tiene el id canónico
 *   3. `PESO_POR_UNIDAD` no tiene el id original (alias)
 *
 * Si quieres migrar estos valores a la tabla externa, agrégalos también
 * a `utils/conversionIngredientes.ts` → `PESO_POR_UNIDAD`.
 */
const PESO_FALLBACK_PIEZA: Record<string, number> = {
  // Chalotas y cebollas tiernas
  chalota: 30,
  cebollin: 15,
  puerro: 150,

  // Chiles secos
  chile_seco: 20,
  chile_guajillo: 20,
  chile_ancho: 25,
  chile_pasilla: 20,

  // Algas
  alga_nori: 3,
  alga_kombu: 10,

  // Pimientos
  pimiento_rojo: 150,
  pimiento_verde: 130,
  pimiento_amarillo: 140,

  // Verduras comunes (por si acaso)
  jitomate: 120,
  cebolla_blanca: 150,
  aguacate: 200,
  limon: 80,
  papa: 150,
  zanahoria: 100,
    // Embutidos
  salchicha: 50,
  salchicha_cerdo: 50,
  salchicha_pavo: 45,
  chorizo: 60,
  longaniza: 70,
  tocino: 15,
  jamon: 30,
};

// ======================================================
// ⚠️ WARNINGS DE CONVERSIÓN (dedupe por clave)
// ======================================================

const conversionesAdvertidas = new Set<string>();

function advertirConversionPendiente(
  ingrediente: string,
  cantidad: number,
  unidadReceta: string,
  unidadCatalogo: string,
  recetaId?: string,
  recetaTitulo?: string
) {
  if (!__DEV__) return;

  const recetasCoincidentes = RECETAS.filter(receta =>
    receta.ingredientes.some(item => {
      const resuelto = resolverIngrediente(item.id);
      return (
        resuelto?.id === ingrediente &&
        item.cantidad === cantidad &&
        normalizarUnidad(item.unidad) === normalizarUnidad(unidadReceta)
      );
    })
  ).map(receta => ({ id: receta.id, titulo: receta.titulo }));

  const clave = [
    ingrediente,
    cantidad,
    unidadReceta,
    unidadCatalogo,
    ...recetasCoincidentes.map(r => r.id),
  ].join('::');

  if (conversionesAdvertidas.has(clave)) return;
  conversionesAdvertidas.add(clave);

  console.warn('⚠️ Conversión pendiente:', {
    recetaId: recetaId ?? 'desconocida',
    recetaTitulo: recetaTitulo ?? 'desconocida',
    recetasCoincidentes,
    cantidad,
    ingrediente,
    unidadCatalogo,
    unidadReceta,
  });
}

// ======================================================
// 🔤 NORMALIZAR UNIDAD
// ======================================================

/**
 * Normaliza el nombre de una unidad: minúsculas, sin acentos, sin plural.
 *
 * Ejemplos:
 *   "Gramos"      → "g"
 *   "Kilogramos"  → "kg"
 *   "Litros"      → "litro"
 *   "Botellas"    → "botella"  🆕
 *   "Piezas"      → "pieza"
 */
export function normalizarUnidad(unidad: string): string {
  const normalizada = unidad
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  switch (normalizada) {
    case 'gramos':
    case 'gramo':
      return 'g';

    case 'kilogramo':
    case 'kilogramos':
      return 'kg';

    case 'mililitro':
    case 'mililitros':
      return 'ml';

    case 'litros':
      return 'litro';

    case 'botellas':           // 🆕
      return 'botella';

    case 'piezas':
      return 'pieza';

    case 'porciones':
    case 'porción':
      return 'porcion';

    case 'latas':
      return 'lata';

    case 'cucharadas':
      return 'cucharada';

    case 'cucharaditas':
      return 'cucharadita';

    case 'tazas':
      return 'taza';

    case 'manojos':
      return 'manojo';

    case 'paquetes':
      return 'paquete';

    default:
      return normalizada;
  }
}

// ======================================================
// ⚖️ CONVERTIR GRAMOS A UNIDAD DEL CATÁLOGO
// ======================================================

function convertirGramosAUnidadCatalogo(
  gramos: number,
  unidadCatalogo: string
): number | null {
  if (!Number.isFinite(gramos) || gramos <= 0) return null;
  if (unidadCatalogo === 'kg') return gramos / 1000;
  if (unidadCatalogo === 'g') return gramos;
  return null;
}

// ======================================================
// ⚖️ PESO POR PIEZA (catálogo → tabla externa → fallback)
// ======================================================

function obtenerPesoPieza(
  ingrediente: IngredienteCatalogo,
  ingredienteOriginal?: string
): number | null {
  // 1) Catálogo tiene `pesoPorUnidad` explícito → máxima autoridad
  if (
    typeof ingrediente.pesoPorUnidad === 'number' &&
    Number.isFinite(ingrediente.pesoPorUnidad) &&
    ingrediente.pesoPorUnidad > 0
  ) {
    return ingrediente.pesoPorUnidad;
  }

  // 2) Tabla externa por id original (alias de la receta)
  if (ingredienteOriginal) {
    const pesoOriginal = PESO_POR_UNIDAD[ingredienteOriginal];
    if (
      typeof pesoOriginal === 'number' &&
      Number.isFinite(pesoOriginal) &&
      pesoOriginal > 0
    ) {
      return pesoOriginal;
    }
  }

  // 3) Tabla externa por id canónico
  const pesoTabla = PESO_POR_UNIDAD[ingrediente.id];
  if (
    typeof pesoTabla === 'number' &&
    Number.isFinite(pesoTabla) &&
    pesoTabla > 0
  ) {
    return pesoTabla;
  }

  // 4) 🆕 Fallback local por id canónico
  const fallbackCanon = PESO_FALLBACK_PIEZA[ingrediente.id];
  if (
    typeof fallbackCanon === 'number' &&
    Number.isFinite(fallbackCanon) &&
    fallbackCanon > 0
  ) {
    return fallbackCanon;
  }

  // 5) 🆕 Fallback local por id original
  if (ingredienteOriginal) {
    const fallbackOrig = PESO_FALLBACK_PIEZA[ingredienteOriginal];
    if (
      typeof fallbackOrig === 'number' &&
      Number.isFinite(fallbackOrig) &&
      fallbackOrig > 0
    ) {
      return fallbackOrig;
    }
  }

  return null;
}

// ======================================================
// 🥄 MEDIDAS CASERAS (cda, cdta, taza) → ML
// ======================================================

const MEDIDA_A_ML: Record<string, number> = {
  cda: 15,
  cucharada: 15,
  cdta: 5,
  cucharadita: 5,
  taza: 240,
};

// ======================================================
// 🧪 OBTENER DENSIDAD (catálogo → tabla → original)
// ======================================================

function obtenerDensidad(
  ingrediente: IngredienteCatalogo,
  ingredienteOriginal?: string
): number | null {
  if (
    typeof ingrediente.densidadGPorMl === 'number' &&
    Number.isFinite(ingrediente.densidadGPorMl) &&
    ingrediente.densidadGPorMl > 0
  ) {
    return ingrediente.densidadGPorMl;
  }

  if (ingredienteOriginal) {
    const porOriginal = DENSIDADES_G_POR_ML[ingredienteOriginal];
    if (
      typeof porOriginal === 'number' &&
      Number.isFinite(porOriginal) &&
      porOriginal > 0
    ) {
      return porOriginal;
    }
  }

  const porId = DENSIDADES_G_POR_ML[ingrediente.id];
  if (
    typeof porId === 'number' &&
    Number.isFinite(porId) &&
    porId > 0
  ) {
    return porId;
  }

  return null;
}

// ======================================================
// 🔄 CONVERTIR CANTIDAD
// ======================================================

/**
 * Convierte una cantidad de la unidad de la receta a la unidad del catálogo.
 *
 * Soporta:
 *   - g ↔ kg
 *   - ml ↔ litro
 *   - 🆕 botella ↔ litro (1 botella = 0.75 L)
 *   - 🆕 botella ↔ ml
 *   - 🆕 botella → g/kg (normaliza a litro y usa densidad)
 *   - volumen → peso (vía densidad)
 *   - pieza → peso (vía pesoPorUnidad / PESO_POR_UNIDAD / PESO_FALLBACK_PIEZA)
 *   - lata → peso (vía PESO_POR_ENVASE)
 *   - cda/cdta/taza → ml o peso
 *   - porción → factorConversion explícito
 *
 * @returns Cantidad en la unidad del catálogo, o `null` si no se puede convertir
 */
export function convertirCantidad(
  cantidad: number,
  unidadRecetaOriginal: string,
  ingrediente: IngredienteCatalogo,
  ingredienteOriginal?: string,
  recetaId?: string,
  recetaTitulo?: string
): number | null {
  // ─── Setup ───
  let unidadReceta = normalizarUnidad(unidadRecetaOriginal);
  const unidadCatalogo = normalizarUnidad(ingrediente.unidad);

  // ─── Validación ───
  if (!Number.isFinite(cantidad) || cantidad <= 0) {
    return null;
  }

  // ─── Misma unidad → sin conversión ───
  if (unidadReceta === unidadCatalogo) {
    return cantidad;
  }

  // ════════════════════════════════════════════════════
  // 🍷 BOTELLA ↔ LITRO / ML
  // ════════════════════════════════════════════════════

  if (unidadReceta === 'botella' && unidadCatalogo === 'litro') {
    return cantidad * BOTELLA_LITROS;
  }

  if (unidadReceta === 'litro' && unidadCatalogo === 'botella') {
    return cantidad / BOTELLA_LITROS;
  }

  if (unidadReceta === 'botella' && unidadCatalogo === 'ml') {
    return cantidad * BOTELLA_LITROS * 1000;
  }

  if (unidadReceta === 'ml' && unidadCatalogo === 'botella') {
    return cantidad / (BOTELLA_LITROS * 1000);
  }

  // Botella → g/kg: normalizamos a litro y dejamos que el bloque de
  // volumen → peso con densidad se encargue
  if (
    unidadReceta === 'botella' &&
    (unidadCatalogo === 'g' || unidadCatalogo === 'kg')
  ) {
    cantidad = cantidad * BOTELLA_LITROS;
    unidadReceta = 'litro';
    // fall through ↓
  }

  // Catálogo es botella pero receta usa algo no convertible (pieza, g, kg…)
  if (unidadCatalogo === 'botella' && unidadReceta !== 'botella') {
    advertirConversionPendiente(
      ingrediente.id,
      cantidad,
      unidadReceta,
      unidadCatalogo,
      recetaId,
      recetaTitulo
    );
    return null;
  }

  // ════════════════════════════════════════════════════
  // ⚖️ g ↔ kg
  // ════════════════════════════════════════════════════

  if (unidadReceta === 'g' && unidadCatalogo === 'kg') {
    return cantidad / 1000;
  }

  if (unidadReceta === 'kg' && unidadCatalogo === 'g') {
    return cantidad * 1000;
  }

  // ════════════════════════════════════════════════════
  // 🥛 ml ↔ litro
  // ════════════════════════════════════════════════════

  if (unidadReceta === 'ml' && unidadCatalogo === 'litro') {
    return cantidad / 1000;
  }

  if (unidadReceta === 'litro' && unidadCatalogo === 'ml') {
    return cantidad * 1000;
  }

  // ════════════════════════════════════════════════════
  // 🥛 VOLUMEN → PESO (vía densidad)
  // ════════════════════════════════════════════════════

  if (
    (unidadReceta === 'ml' || unidadReceta === 'litro') &&
    (unidadCatalogo === 'g' || unidadCatalogo === 'kg')
  ) {
    const densidad = obtenerDensidad(ingrediente, ingredienteOriginal);

    if (densidad !== null) {
      const mililitros =
        unidadReceta === 'litro' ? cantidad * 1000 : cantidad;

      return convertirGramosAUnidadCatalogo(
        mililitros * densidad,
        unidadCatalogo
      );
    }
  }

  // ════════════════════════════════════════════════════
  // 🧺 PIEZA → PESO
  // ════════════════════════════════════════════════════

  if (
    unidadReceta === 'pieza' &&
    (unidadCatalogo === 'kg' || unidadCatalogo === 'g')
  ) {
    const pesoGramos = obtenerPesoPieza(ingrediente, ingredienteOriginal);

    if (pesoGramos !== null) {
      return convertirGramosAUnidadCatalogo(
        cantidad * pesoGramos,
        unidadCatalogo
      );
    }
  }

  // ════════════════════════════════════════════════════
  // 🥫 LATA → PESO
  // ════════════════════════════════════════════════════

  if (
    unidadReceta === 'lata' &&
    (unidadCatalogo === 'kg' || unidadCatalogo === 'g')
  ) {
    const pesoEnvase = PESO_POR_ENVASE[ingrediente.id];

    if (
      typeof pesoEnvase === 'number' &&
      Number.isFinite(pesoEnvase) &&
      pesoEnvase > 0
    ) {
      return convertirGramosAUnidadCatalogo(
        cantidad * pesoEnvase,
        unidadCatalogo
      );
    }
  }

  // ════════════════════════════════════════════════════
  // 🥄 MEDIDAS CULINARIAS → PESO (tabla específica)
  // ════════════════════════════════════════════════════

  const tablaMedida = PESO_POR_MEDIDA[unidadReceta];

  if (
    tablaMedida &&
    (unidadCatalogo === 'kg' || unidadCatalogo === 'g')
  ) {
    const pesoGramos = tablaMedida[ingrediente.id];

    if (
      typeof pesoGramos === 'number' &&
      Number.isFinite(pesoGramos) &&
      pesoGramos > 0
    ) {
      return convertirGramosAUnidadCatalogo(
        cantidad * pesoGramos,
        unidadCatalogo
      );
    }
  }

  // ════════════════════════════════════════════════════
  // 🥄 MEDIDAS CASERAS → VOLUMEN (cda/cdta/taza → ml/litro)
  // ════════════════════════════════════════════════════

  if (
    MEDIDA_A_ML[unidadReceta] &&
    (unidadCatalogo === 'ml' || unidadCatalogo === 'litro')
  ) {
    const ml = cantidad * MEDIDA_A_ML[unidadReceta];

    return unidadCatalogo === 'ml' ? ml : ml / 1000;
  }

  // ════════════════════════════════════════════════════
  // 🥄 MEDIDAS CASERAS → PESO (fallback vía densidad)
  // ════════════════════════════════════════════════════

  if (
    MEDIDA_A_ML[unidadReceta] &&
    (unidadCatalogo === 'g' || unidadCatalogo === 'kg')
  ) {
    const densidad = obtenerDensidad(ingrediente, ingredienteOriginal);

    if (densidad !== null) {
      const ml = cantidad * MEDIDA_A_ML[unidadReceta];

      return convertirGramosAUnidadCatalogo(
        ml * densidad,
        unidadCatalogo
      );
    }
  }

  // ════════════════════════════════════════════════════
  // 🥣 PORCIÓN
  // ════════════════════════════════════════════════════

  if (unidadReceta === 'porcion' && unidadCatalogo !== 'porcion') {
    if (
      typeof ingrediente.factorConversion === 'number' &&
      Number.isFinite(ingrediente.factorConversion) &&
      ingrediente.factorConversion > 0
    ) {
      return cantidad * ingrediente.factorConversion;
    }

    advertirConversionPendiente(
      ingrediente.id,
      cantidad,
      unidadReceta,
      unidadCatalogo,
      recetaId,
      recetaTitulo
    );
    return null;
  }

  // ════════════════════════════════════════════════════
  // 🔁 FACTOR DE CONVERSIÓN EXPLÍCITO
  // ════════════════════════════════════════════════════

  if (
    typeof ingrediente.factorConversion === 'number' &&
    Number.isFinite(ingrediente.factorConversion) &&
    ingrediente.factorConversion > 0
  ) {
    return cantidad * ingrediente.factorConversion;
  }

  // ════════════════════════════════════════════════════
  // ⚠️ CONVERSIÓN DESCONOCIDA
  // ════════════════════════════════════════════════════

  advertirConversionPendiente(
    ingrediente.id,
    cantidad,
    unidadReceta,
    unidadCatalogo,
    recetaId,
    recetaTitulo
  );

  return null;
}

// ======================================================
// 💰 COSTO DE UN INGREDIENTE
// ======================================================

/**
 * Calcula el costo de un ingrediente individual en el contexto de una receta.
 *
 * @param item - Ingrediente de la receta (id, cantidad, unidad)
 * @param regionId - Región de México para ajuste de precio regional
 * @param recetaId - (opcional) para warnings en dev
 * @param recetaTitulo - (opcional) para warnings en dev
 * @returns Costo redondeado a 2 decimales, o 0 si no se puede calcular
 */
export function calcularCostoIngrediente(
  item: IngredienteReceta,
  regionId: RegionId = REGION_NACIONAL_ID,
  recetaId?: string,
  recetaTitulo?: string
): number {
  const catalogo = resolverIngrediente(item.id);

  if (!catalogo) {
    if (__DEV__) {
      console.warn('⚠️ Ingrediente no encontrado:', item.id);
    }
    return 0;
  }

  const precioRegional = ajustarPrecioRegional(
    catalogo.precioUnitario,
    catalogo.id,
    regionId
  );

  if (!Number.isFinite(precioRegional) || precioRegional < 0) {
    if (__DEV__) {
      console.warn('⚠️ Precio regional inválido:', {
        ingrediente: catalogo.id,
        precioRegional,
        regionId,
      });
    }
    return 0;
  }

  const cantidadReal = convertirCantidad(
    item.cantidad,
    item.unidad,
    catalogo,
    item.id,
    recetaId,
    recetaTitulo
  );

  if (cantidadReal === null) {
    return 0;
  }

  const costo = cantidadReal * precioRegional;
  return Math.round(costo * 100) / 100;
}

// ======================================================
// 🍳 COSTO DE RECETA COMPLETA
// ======================================================

/**
 * Calcula el costo total, costo por porción y desglose de una receta.
 *
 * En modo `__DEV__`, valida que todos los ingredientes tengan costo
 * y muestra un warning con los que quedaron incompletos.
 */
export function calcularCostoReceta(
  receta: Receta,
  regionId: RegionId = REGION_NACIONAL_ID
): RecetaConCosto {
  // ─── Validación de costos en dev ───
  if (__DEV__) {
    const ingredientesSinCosto = receta.ingredientes.filter(item => {
      const catalogo = resolverIngrediente(item.id);

      if (!catalogo) return true;

      const precioRegional = ajustarPrecioRegional(
        catalogo.precioUnitario,
        catalogo.id,
        regionId
      );

      if (!Number.isFinite(precioRegional) || precioRegional < 0) {
        return true;
      }

      const cantidadConvertida = convertirCantidad(
        item.cantidad,
        item.unidad,
        catalogo,
        item.id,
        receta.id,
        receta.titulo
      );

      return (
        cantidadConvertida === null ||
        (cantidadConvertida > 0 && precioRegional === 0)
      );
    });

    if (ingredientesSinCosto.length > 0) {
      console.warn('⚠️ CHEF LUNA: costo incompleto', {
        receta: receta.titulo,
        recetaId: receta.id,
        ingredientes: ingredientesSinCosto.map(item => ({
          id: item.id,
          cantidad: item.cantidad,
          unidad: item.unidad,
        })),
      });
    }
  }

  // ─── Desglose por ingrediente ───
  const desglose = receta.ingredientes.map(item => {
    const catalogo = resolverIngrediente(item.id);
    const costo = calcularCostoIngrediente(
      item,
      regionId,
      receta.id,
      receta.titulo
    );

    return {
      nombre: catalogo?.nombre ?? item.id,
      costo,
    };
  });

  // ─── Totales ───
  const costoTotalSinRedondear = desglose.reduce(
    (total, item) => total + item.costo,
    0
  );

  const costoTotal = Math.round(costoTotalSinRedondear * 100) / 100;

  const costoPorPorcion =
    receta.porciones > 0
      ? Math.round((costoTotal / receta.porciones) * 100) / 100
      : 0;

  // ─── IDs canónicos de ingredientes (para análisis de despensa) ───
  const ingredientesClave = [
    ...new Set(
      receta.ingredientes.map(ingrediente => {
        const resuelto = resolverIngrediente(ingrediente.id);
        return resuelto?.id ?? ingrediente.id;
      })
    ),
  ];

  return {
    ...receta,
    costoTotal,
    costoPorPorcion,
    ingredientesClave,
    desglose,
  };
}

// ======================================================
// 📚 TODAS LAS RECETAS CON COSTO
// ======================================================

/**
 * Calcula el costo de todas las recetas del catálogo para una región.
 *
 * @param regionId - Región de México (default: nacional)
 * @returns Array de recetas con costo total, por porción, desglose e IDs
 */
export function obtenerRecetasConCosto(
  regionId: RegionId = REGION_NACIONAL_ID
): RecetaConCosto[] {
  return RECETAS.map(receta => calcularCostoReceta(receta, regionId));
}