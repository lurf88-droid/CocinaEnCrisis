// services/costos-aprendidos.service.ts
import type { PrecioAprendido } from '@/context/PreciosAprendidosContext';
import type { Receta, RecetaConCosto } from '@/types/receta';
import {
  calcularCostoReceta,
  calcularCostoIngrediente,
  normalizarUnidad,
  convertirCantidad,
} from '@/services/costos.service';
import { resolverIngrediente } from '@/utils/resolverIngrediente';
import {
  REGION_NACIONAL_ID,
  ajustarPrecioRegional,
  type RegionId,
} from '@/data/regiones-mexico';
import { calcularCobertura } from '@/utils/precios-aprendidos';

// ======================================================
// COSTO DE UN INGREDIENTE CON PRECIO APRENDIDO
// ======================================================

export function calcularCostoIngredienteAprendido(
  item: { id: string; cantidad: number; unidad: string },
  precios: Record<string, PrecioAprendido>,
  regionId: RegionId = REGION_NACIONAL_ID,
  recetaId?: string,
  recetaTitulo?: string,
): { costo: number; usadoPrecioReal: boolean; confianza: number } {
  const catalogo = resolverIngrediente(item.id);
  if (!catalogo) return { costo: 0, usadoPrecioReal: false, confianza: 0 };

  const aprendido = precios[catalogo.id] ?? precios[item.id];

  if (aprendido) {
    const unidadReceta = normalizarUnidad(item.unidad);
    const unidadAprendida = normalizarUnidad(aprendido.unidad);

    // Si la unidad coincide, multiplicamos directo
    if (unidadReceta === unidadAprendida) {
      return {
        costo: item.cantidad * aprendido.precioPorUnidad,
        usadoPrecioReal: true,
        confianza: aprendido.confianza,
      };
    }

    // Si no, intentamos convertir con la lógica existente
    const cantidadConvertida = convertirCantidad(
      item.cantidad,
      item.unidad,
      catalogo,
      item.id,
      recetaId,
      recetaTitulo,
    );

    if (cantidadConvertida !== null) {
      // cantidadConvertida está en la unidad del catálogo
      const unidadCatalogo = normalizarUnidad(catalogo.unidad);
      if (unidadCatalogo === unidadAprendida) {
        return {
          costo: cantidadConvertida * aprendido.precioPorUnidad,
          usadoPrecioReal: true,
          confianza: aprendido.confianza,
        };
      }
    }
  }

  // Fallback: costo base con región
  const precioRegional = ajustarPrecioRegional(
    catalogo.precioUnitario,
    catalogo.id,
    regionId,
  );
  const cantidadConvertida = convertirCantidad(
    item.cantidad,
    item.unidad,
    catalogo,
    item.id,
    recetaId,
    recetaTitulo,
  );
  const costoBase =
    cantidadConvertida !== null && Number.isFinite(precioRegional)
      ? cantidadConvertida * precioRegional
      : 0;

  return { costo: costoBase, usadoPrecioReal: false, confianza: 0 };
}

// ======================================================
// COSTO DE RECETA CON PRECIOS APRENDIDOS
// ======================================================

export type RecetaCostoAprendido = RecetaConCosto & {
  costoRealAprendido: number;
  costoRealPorPorcion: number;
  usaPreciosReales: boolean;
  coberturaPrecios: {
    total: number;
    conPrecioReal: number;
    sinPrecioReal: number;
    pctCobertura: number;
    confianzaPromedio: number;
  };
};

export function calcularCostoRecetaAprendido(
  receta: Receta,
  precios: Record<string, PrecioAprendido>,
  regionId: RegionId = REGION_NACIONAL_ID,
): RecetaCostoAprendido {
  const base = calcularCostoReceta(receta, regionId);

  let costoReal = 0;
  let usadoAlguno = false;

  const desgloseReal = receta.ingredientes.map((item) => {
    const r = calcularCostoIngredienteAprendido(
      item,
      precios,
      regionId,
      receta.id,
      receta.titulo,
    );
    costoReal += r.costo;
    if (r.usadoPrecioReal) usadoAlguno = true;
    const catalogo = resolverIngrediente(item.id);
    return {
      nombre: catalogo?.nombre ?? item.id,
      costo: r.costo,
      usadoPrecioReal: r.usadoPrecioReal,
      confianza: r.confianza,
    };
  });

  const costoRealRedondeado = Math.round(costoReal * 100) / 100;
  const porciones = Math.max(1, receta.porciones || 1);

  const cobertura = calcularCobertura(
    receta.ingredientes.map((i) => i.id),
    precios,
  );

  return {
    ...base,
    costoRealAprendido: costoRealRedondeado,
    costoRealPorPorcion: Math.round((costoRealRedondeado / porciones) * 100) / 100,
    usaPreciosReales: usadoAlguno,
    coberturaPrecios: cobertura,
  };
}

// ======================================================
// COSTO DE RECETA USANDO SOLO PRECIOS APRENDIDOS (sin fallback)
// Útil para "¿cuánto me costó realmente esta receta?"
// ======================================================

export function calcularCostoRecetaSoloAprendido(
  receta: Receta,
  precios: Record<string, PrecioAprendido>,
  regionId: RegionId = REGION_NACIONAL_ID,
): { costo: number; coberturaPct: number; ingredientesConPrecio: number } {
  const r = calcularCostoRecetaAprendido(receta, precios, regionId);
  return {
    costo: r.costoRealAprendido,
    coberturaPct: r.coberturaPrecios.pctCobertura,
    ingredientesConPrecio: r.coberturaPrecios.conPrecioReal,
  };
}