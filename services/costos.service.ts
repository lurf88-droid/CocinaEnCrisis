// costos.service.ts

import {
  RECETAS,
} from '@/data/recetas';

import type {
  IngredienteCatalogo,
} from '@/data/catalogo-ingredientes';

import {
  resolverIngrediente,
} from '@/utils/resolverIngrediente';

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

import {
  DENSIDADES_G_POR_ML,
} from '@/data/conversiones-unidades';


// ======================================================
// ⚠️ WARNINGS YA MOSTRADOS
// ======================================================

const conversionesAdvertidas =
  new Set<string>();


function advertirConversionPendiente(
  ingrediente: string,
  cantidad: number,
  unidadReceta: string,
  unidadCatalogo: string,
  recetaId?: string,
  recetaTitulo?: string
) {
  if (!__DEV__) {
    return;
  }

  const recetasCoincidentes =
    RECETAS
      .filter(
        receta =>
          receta.ingredientes.some(
            item => {
              const ingredienteResuelto =
                resolverIngrediente(
                  item.id
                );

              return (
                ingredienteResuelto?.id ===
                  ingrediente &&
                item.cantidad ===
                  cantidad &&
                normalizarUnidad(
                  item.unidad
                ) ===
                  normalizarUnidad(
                    unidadReceta
                  )
              );
            }
          )
      )
      .map(
        receta => ({
          id: receta.id,
          titulo: receta.titulo,
        })
      );

  const clave = [
    ingrediente,
    cantidad,
    unidadReceta,
    unidadCatalogo,
    ...recetasCoincidentes.map(
      receta => receta.id
    ),
  ].join('::');

  if (
    conversionesAdvertidas.has(
      clave
    )
  ) {
    return;
  }

  conversionesAdvertidas.add(
    clave
  );

  console.warn(
    '⚠️ Conversión pendiente:',
    {
      recetaId:
        recetaId ?? 'desconocida',

      recetaTitulo:
        recetaTitulo ?? 'desconocida',

      recetasCoincidentes,

      cantidad,
      ingrediente,
      unidadCatalogo,
      unidadReceta,
    }
  );
}


// ======================================================
// 🔤 NORMALIZAR UNIDAD
// ======================================================

export function normalizarUnidad(
  unidad: string
): string {

  const normalizada =
    unidad
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(
        /[\u0300-\u036f]/g,
        ''
      );

  switch (
    normalizada
  ) {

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

  if (
    !Number.isFinite(gramos) ||
    gramos <= 0
  ) {
    return null;
  }

  if (unidadCatalogo === 'kg') {
    return gramos / 1000;
  }

  if (unidadCatalogo === 'g') {
    return gramos;
  }

  return null;

}


// ======================================================
// ⚖️ PESO POR PIEZA
// ======================================================

function obtenerPesoPieza(
  ingrediente: IngredienteCatalogo,
  ingredienteOriginal?: string
): number | null {

  if (
    typeof ingrediente.pesoPorUnidad === 'number' &&
    Number.isFinite(ingrediente.pesoPorUnidad) &&
    ingrediente.pesoPorUnidad > 0
  ) {
    return ingrediente.pesoPorUnidad;
  }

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

  const pesoTabla = PESO_POR_UNIDAD[ingrediente.id];

  if (
    typeof pesoTabla === 'number' &&
    Number.isFinite(pesoTabla) &&
    pesoTabla > 0
  ) {
    return pesoTabla;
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

export function convertirCantidad(
  cantidad: number,
  unidadRecetaOriginal: string,
  ingrediente: IngredienteCatalogo,
  ingredienteOriginal?: string,
  recetaId?: string,
  recetaTitulo?: string
): number | null {

  const unidadReceta =
    normalizarUnidad(unidadRecetaOriginal);

  const unidadCatalogo =
    normalizarUnidad(ingrediente.unidad);

  // ====================================================
  // 🛡 VALIDAR CANTIDAD
  // ====================================================

  if (
    !Number.isFinite(cantidad) ||
    cantidad <= 0
  ) {
    return null;
  }

  // ====================================================
  // ✅ MISMA UNIDAD
  // ====================================================

  if (unidadReceta === unidadCatalogo) {
    return cantidad;
  }

  // ====================================================
  // ⚖️ g → kg
  // ====================================================

  if (
    unidadReceta === 'g' &&
    unidadCatalogo === 'kg'
  ) {
    return cantidad / 1000;
  }

  // ====================================================
  // ⚖️ kg → g
  // ====================================================

  if (
    unidadReceta === 'kg' &&
    unidadCatalogo === 'g'
  ) {
    return cantidad * 1000;
  }

  // ====================================================
  // 🥛 ml → litro
  // ====================================================

  if (
    unidadReceta === 'ml' &&
    unidadCatalogo === 'litro'
  ) {
    return cantidad / 1000;
  }

  // ====================================================
  // 🥛 litro → ml
  // ====================================================

  if (
    unidadReceta === 'litro' &&
    unidadCatalogo === 'ml'
  ) {
    return cantidad * 1000;
  }

  // ====================================================
  // 🥛 VOLUMEN → PESO CON DENSIDAD (catálogo o tabla)
  // ====================================================

  if (
    (unidadReceta === 'ml' || unidadReceta === 'litro') &&
    (unidadCatalogo === 'g' || unidadCatalogo === 'kg')
  ) {

    const densidad =
      obtenerDensidad(
        ingrediente,
        ingredienteOriginal
      );

    if (densidad !== null) {

      const mililitros =
        unidadReceta === 'litro'
          ? cantidad * 1000
          : cantidad;

      return convertirGramosAUnidadCatalogo(
        mililitros * densidad,
        unidadCatalogo
      );

    }
  }

  // ====================================================
  // 🧺 PIEZA → PESO
  // ====================================================

  if (
    unidadReceta === 'pieza' &&
    (unidadCatalogo === 'kg' || unidadCatalogo === 'g')
  ) {

    const pesoGramos =
      obtenerPesoPieza(
        ingrediente,
        ingredienteOriginal
      );

    if (pesoGramos !== null) {
      return convertirGramosAUnidadCatalogo(
        cantidad * pesoGramos,
        unidadCatalogo
      );
    }

  }

  // ====================================================
  // 🥫 LATA → PESO
  // ====================================================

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

  // ====================================================
  // 🥄 MEDIDAS CULINARIAS → PESO (tabla específica)
  // ====================================================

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

  // ====================================================
  // 🥄 MEDIDAS CASERAS → VOLUMEN (cda/cdta/taza → ml/litro)
  // ====================================================

  if (
    MEDIDA_A_ML[unidadReceta] &&
    (unidadCatalogo === 'ml' || unidadCatalogo === 'litro')
  ) {

    const ml = cantidad * MEDIDA_A_ML[unidadReceta];

    return unidadCatalogo === 'ml'
      ? ml
      : ml / 1000;

  }

  // ====================================================
  // 🥄 MEDIDAS CASERAS → PESO (fallback vía densidad)
  // ====================================================

  if (
    MEDIDA_A_ML[unidadReceta] &&
    (unidadCatalogo === 'g' || unidadCatalogo === 'kg')
  ) {

    const densidad =
      obtenerDensidad(
        ingrediente,
        ingredienteOriginal
      );

    if (densidad !== null) {

      const ml = cantidad * MEDIDA_A_ML[unidadReceta];

      return convertirGramosAUnidadCatalogo(
        ml * densidad,
        unidadCatalogo
      );

    }

  }

  // ====================================================
  // 🥣 PORCIÓN
  // ====================================================

  if (
    unidadReceta === 'porcion' &&
    unidadCatalogo !== 'porcion'
  ) {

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

  // ====================================================
  // 🔁 FACTOR DE CONVERSIÓN EXPLÍCITO
  // ====================================================

  if (
    typeof ingrediente.factorConversion === 'number' &&
    Number.isFinite(ingrediente.factorConversion) &&
    ingrediente.factorConversion > 0
  ) {
    return cantidad * ingrediente.factorConversion;
  }

  // ====================================================
  // ⚠️ CONVERSIÓN DESCONOCIDA
  // ====================================================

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

  const precioRegional =
    ajustarPrecioRegional(
      catalogo.precioUnitario,
      catalogo.id,
      regionId
    );

  if (
    !Number.isFinite(precioRegional) ||
    precioRegional < 0
  ) {

    if (__DEV__) {
      console.warn(
        '⚠️ Precio regional inválido:',
        {
          ingrediente: catalogo.id,
          precioRegional,
          regionId,
        }
      );
    }

    return 0;
  }

  const cantidadReal =
    convertirCantidad(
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

export function calcularCostoReceta(
  receta: Receta,
  regionId: RegionId = REGION_NACIONAL_ID
): RecetaConCosto {
  // ======================================================
  // 🔎 VALIDACIÓN DE COSTOS DE RECETA
  // ======================================================

  if (__DEV__) {
    const ingredientesSinCosto = receta.ingredientes.filter(item => {
      const catalogo = resolverIngrediente(item.id);

      if (!catalogo) {
        return true;
      }

      const precioRegional = ajustarPrecioRegional(
        catalogo.precioUnitario,
        catalogo.id,
        regionId
      );

      if (
        !Number.isFinite(precioRegional) ||
        precioRegional < 0
      ) {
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

  const costoTotalSinRedondear = desglose.reduce(
    (total, item) => total + item.costo,
    0
  );

  const costoTotal =
    Math.round(costoTotalSinRedondear * 100) / 100;

  const costoPorPorcion =
    receta.porciones > 0
      ? Math.round((costoTotal / receta.porciones) * 100) / 100
      : 0;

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

export function obtenerRecetasConCosto(
  regionId: RegionId = REGION_NACIONAL_ID
): RecetaConCosto[] {

  return RECETAS.map(
    receta => calcularCostoReceta(receta, regionId)
  );

}