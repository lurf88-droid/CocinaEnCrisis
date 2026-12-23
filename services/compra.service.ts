import type { Receta } from '@/types/receta';

import { resolverIngrediente } from '@/utils/resolverIngrediente';

import {
  calcularCostoIngrediente,
  calcularCostoReceta,
  convertirCantidad,
  normalizarUnidad,
} from './costos.service';

import { evaluarReceta } from './recetas.service';

import {
  REGION_NACIONAL_ID,
  ajustarPrecioRegional,
  type RegionId,
} from '@/data/regiones-mexico';

// ======================================================
// 🛒 INGREDIENTE DE COMPRA
// ======================================================

export type IngredienteCompra = {
  clave: string;
  id: string;
  nombre: string;
  cantidad: number;
  unidad: string;
  costo: number;
  costoUso: number;
  costoCompra: number | null;
  compraCalculable: boolean;
  unidadCompra?: string;
  cantidadCompra?: number;
  numeroCompras?: number;
};

// ======================================================
// 🔢 UTILIDAD
// ======================================================

function redondearDinero(valor: number): number {
  return Math.round(valor * 100) / 100;
}

// ======================================================
// 🧾 ESTIMAR COMPRA REAL
// ======================================================

function estimarCompraReal(
  item: IngredienteCompra,
  regionId: RegionId,
): Pick<
  IngredienteCompra,
  | 'costoCompra'
  | 'compraCalculable'
  | 'unidadCompra'
  | 'cantidadCompra'
  | 'numeroCompras'
> {
  const catalogo = resolverIngrediente(item.id);

  if (!catalogo) {
    return {
      costoCompra: null,
      compraCalculable: false,
    };
  }

  const cantidadCatalogo = convertirCantidad(
    item.cantidad,
    item.unidad,
    catalogo,
    item.id,
  );

  if (
    cantidadCatalogo === null ||
    !Number.isFinite(cantidadCatalogo) ||
    cantidadCatalogo <= 0
  ) {
    return {
      costoCompra: null,
      compraCalculable: false,
      unidadCompra: catalogo.unidadCompra,
      cantidadCompra: catalogo.cantidadCompra,
    };
  }

  const precioRegional = ajustarPrecioRegional(
    catalogo.precioUnitario,
    catalogo.id,
    regionId,
  );

  if (!Number.isFinite(precioRegional) || precioRegional < 0) {
    return {
      costoCompra: null,
      compraCalculable: false,
      unidadCompra: catalogo.unidadCompra,
      cantidadCompra: catalogo.cantidadCompra,
    };
  }

  if (catalogo.compraFraccionable === true) {
    return {
      costoCompra: redondearDinero(cantidadCatalogo * precioRegional),
      compraCalculable: true,
      unidadCompra: catalogo.unidadCompra ?? catalogo.unidad,
    };
  }

  const cantidadCompra = catalogo.cantidadCompra;

  if (
    typeof cantidadCompra !== 'number' ||
    !Number.isFinite(cantidadCompra) ||
    cantidadCompra <= 0
  ) {
    return {
      costoCompra: null,
      compraCalculable: false,
      unidadCompra: catalogo.unidadCompra,
    };
  }

  const numeroCompras = Math.ceil(cantidadCatalogo / cantidadCompra);
  const costoCompra = numeroCompras * cantidadCompra * precioRegional;

  return {
    costoCompra: redondearDinero(costoCompra),
    compraCalculable: true,
    unidadCompra: catalogo.unidadCompra ?? catalogo.unidad,
    cantidadCompra,
    numeroCompras,
  };
}

// ======================================================
// 🛒 CREAR LISTA DE COMPRA
// ======================================================

export function crearListaCompra(
  recetas: Receta[],
  despensa: string[],
  regionId: RegionId = REGION_NACIONAL_ID,
): IngredienteCompra[] {
  const agrupados = new Map<string, IngredienteCompra>();

  for (const receta of recetas) {
    const estado = evaluarReceta(
      calcularCostoReceta(receta, regionId),
      new Set(despensa),
      0,
      regionId,
    );

    const faltantes = new Set(estado?.faltantes ?? []);

    for (const item of receta.ingredientes) {
      const catalogo = resolverIngrediente(item.id);

      if (!catalogo || !faltantes.has(catalogo.id)) {
        continue;
      }

      const unidad = normalizarUnidad(item.unidad);
      const clave = `${catalogo.id}::${unidad}`;

      const costoUso = calcularCostoIngrediente(
        item,
        regionId,
        receta.id,
        receta.titulo,
      );

      const existente = agrupados.get(clave);

      if (existente) {
        existente.cantidad += item.cantidad;
        existente.costo += costoUso;
        existente.costoUso += costoUso;
      } else {
        agrupados.set(clave, {
          clave,
          id: catalogo.id,
          nombre: catalogo.nombre,
          cantidad: item.cantidad,
          unidad,
          costo: costoUso,
          costoUso,
          costoCompra: null,
          compraCalculable: false,
        });
      }
    }
  }

  return Array.from(agrupados.values()).map(item => {
    const cantidad = Math.round(item.cantidad * 1000) / 1000;
    const costoUso = redondearDinero(item.costoUso);

    const base: IngredienteCompra = {
      ...item,
      cantidad,
      costo: costoUso,
      costoUso,
    };

    const compra = estimarCompraReal(base, regionId);

    return {
      ...base,
      ...compra,
    };
  });
}

// ======================================================
// 💰 RESUMEN REAL DE COMPRA
// ======================================================

export type ResumenCompra = {
  costoUsoTotal: number;
  costoCompraTotal: number | null;
  costoCompraParcial: number;
  compraCalculable: boolean;
  ingredientesSinCalculo: string[];
};

export function calcularResumenCompra(
  lista: IngredienteCompra[],
  regionId: RegionId = REGION_NACIONAL_ID,
): ResumenCompra {
  const costoUsoTotal = redondearDinero(
    lista.reduce((total, item) => total + item.costoUso, 0),
  );

  const cantidades = new Map<
    string,
    {
      nombre: string;
      cantidad: number;
    }
  >();

  const ingredientesSinCalculo = new Set<string>();

  for (const item of lista) {
    const catalogo = resolverIngrediente(item.id);

    if (!catalogo) {
      ingredientesSinCalculo.add(item.nombre);
      continue;
    }

    const cantidadBase = convertirCantidad(
      item.cantidad,
      item.unidad,
      catalogo,
      item.id,
    );

    if (
      cantidadBase === null ||
      !Number.isFinite(cantidadBase) ||
      cantidadBase < 0
    ) {
      ingredientesSinCalculo.add(item.nombre);
      continue;
    }

    const existente = cantidades.get(catalogo.id);

    if (existente) {
      existente.cantidad += cantidadBase;
    } else {
      cantidades.set(catalogo.id, {
        nombre: catalogo.nombre,
        cantidad: cantidadBase,
      });
    }
  }

  let costoCompraTotal = 0;

  for (const [ingredienteId, datos] of cantidades) {
    const catalogo = resolverIngrediente(ingredienteId);

    if (!catalogo) {
      ingredientesSinCalculo.add(datos.nombre);
      continue;
    }

    const precioRegional = ajustarPrecioRegional(
      catalogo.precioUnitario,
      catalogo.id,
      regionId,
    );

    if (!Number.isFinite(precioRegional) || precioRegional < 0) {
      ingredientesSinCalculo.add(datos.nombre);
      continue;
    }

    if (catalogo.compraFraccionable === true) {
      costoCompraTotal += datos.cantidad * precioRegional;
      continue;
    }

    const cantidadCompra = catalogo.cantidadCompra;

    if (
      typeof cantidadCompra !== 'number' ||
      !Number.isFinite(cantidadCompra) ||
      cantidadCompra <= 0
    ) {
      ingredientesSinCalculo.add(datos.nombre);
      continue;
    }

    const numeroCompras = Math.ceil(datos.cantidad / cantidadCompra);
    costoCompraTotal += numeroCompras * cantidadCompra * precioRegional;
  }

  const parcial = redondearDinero(costoCompraTotal);

  return {
    costoUsoTotal,
    costoCompraTotal: ingredientesSinCalculo.size > 0 ? null : parcial,
    costoCompraParcial: parcial,
    compraCalculable: ingredientesSinCalculo.size === 0,
    ingredientesSinCalculo: [...ingredientesSinCalculo],
  };
}

// ======================================================
// ✅ INGREDIENTES COMPLETAMENTE COMPRADOS
// ======================================================

export function obtenerCompradosCompletos(
  lista: IngredienteCompra[],
  marcados: string[],
): string[] {
  const seleccionados = new Set(marcados);

  return [...new Set(lista.map(item => item.id))].filter(id =>
    lista
      .filter(item => item.id === id)
      .every(item => seleccionados.has(item.clave)),
  );
}