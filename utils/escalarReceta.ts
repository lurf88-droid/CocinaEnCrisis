// ======================================================
// 🍳 ESCALADO DE PORCIONES
// ======================================================

import type { IngredienteReceta } from '@/types/receta';

// ======================================================
// 🧮 FACTOR
// ======================================================

export function calcularFactor(
  porcionesBase: number,
  porcionesNuevas: number,
): number {
  if (porcionesBase <= 0 || porcionesNuevas <= 0) return 1;
  return porcionesNuevas / porcionesBase;
}

// ======================================================
// 🧺 ESCALAR INGREDIENTES
// ======================================================

export function escalarIngredientes(
  ingredientes: IngredienteReceta[],
  porcionesBase: number,
  porcionesNuevas: number,
): IngredienteReceta[] {
  const factor = calcularFactor(porcionesBase, porcionesNuevas);
  return ingredientes.map((ing) => ({
    ...ing,
    cantidad: ing.cantidad * factor,
  }));
}

// ======================================================
// 🍽️ PLURALIZACIÓN
// ======================================================

const PLURALES_UNIDAD: Record<string, string> = {
  pieza: 'piezas',
  pz: 'piezas',
  u: 'piezas',
  unidad: 'unidades',
  diente: 'dientes',
  hoja: 'hojas',
  rama: 'ramas',
  ramita: 'ramitas',
  manojo: 'manojos',
  cucharada: 'cucharadas',
  cucharadita: 'cucharaditas',
  taza: 'tazas',
  pizca: 'pizcas',
  lata: 'latas',
  sobre: 'sobres',
  bolsa: 'bolsas',
  botella: 'botellas',
};

function pluralizarUnidad(unidad: string, valor: number): string {
  const u = unidad.trim().toLowerCase();
  if (Math.abs(valor - 1) < 0.01) return u;
  return PLURALES_UNIDAD[u] ?? u;
}

// ======================================================
// 🥄 FRACCIONES CULINARIAS
// ======================================================

const FRACCIONES: Array<{ valor: number; texto: string }> = [
  { valor: 0.25, texto: '¼' },
  { valor: 0.5, texto: '½' },
  { valor: 0.75, texto: '¾' },
];

function redondearCulinario(
  n: number,
  permitirCuartos: boolean,
): { valor: number; texto: string } {
  if (!Number.isFinite(n) || n <= 0) return { valor: 0, texto: '0' };

  if (n >= 10) {
    const v = Math.round(n);
    return { valor: v, texto: String(v) };
  }

  const precision = permitirCuartos ? 4 : 2;
  const redondeado = Math.round(n * precision) / precision;
  const entero = Math.floor(redondeado + 1e-9);
  const resto = redondeado - entero;

  if (resto < 0.01) {
    return { valor: entero, texto: String(entero) };
  }

  const fraccion = FRACCIONES.find((f) => Math.abs(f.valor - resto) < 0.01);
  if (!fraccion) {
    return {
      valor: redondeado,
      texto: redondeado.toFixed(1).replace(/\.0$/, ''),
    };
  }

  return {
    valor: redondeado,
    texto: entero === 0 ? fraccion.texto : `${entero}${fraccion.texto}`,
  };
}

// ======================================================
// 📏 NORMALIZAR CANTIDAD
// ======================================================

type CantidadNormalizada = {
  valor: number;
  unidad: string;
};

export function normalizarCantidad(
  cantidad: number,
  unidad: string,
): CantidadNormalizada {
  if (!Number.isFinite(cantidad) || cantidad <= 0) {
    return { valor: 0, unidad };
  }

  const u = unidad.trim().toLowerCase();

  // ===== Masa =====
  if (u === 'kg' || u === 'kilogramo' || u === 'kilos' || u === 'kilo') {
    if (cantidad < 1) {
      return { valor: Math.round(cantidad * 1000), unidad: 'g' };
    }
    return { valor: Math.round(cantidad * 100) / 100, unidad: 'kg' };
  }

  if (u === 'g' || u === 'gramo' || u === 'gramos' || u === 'gr') {
    if (cantidad >= 1000) {
      return { valor: Math.round((cantidad / 1000) * 100) / 100, unidad: 'kg' };
    }
    return { valor: Math.round(cantidad), unidad: 'g' };
  }

  // ===== Volumen =====
  if (u === 'l' || u === 'lt' || u === 'litro' || u === 'litros') {
    if (cantidad < 1) {
      return { valor: Math.round(cantidad * 1000), unidad: 'ml' };
    }
    return { valor: Math.round(cantidad * 100) / 100, unidad: 'L' };
  }

  if (u === 'ml' || u === 'mililitro' || u === 'mililitros') {
    if (cantidad >= 1000) {
      return { valor: Math.round((cantidad / 1000) * 100) / 100, unidad: 'L' };
    }
    return { valor: Math.round(cantidad), unidad: 'ml' };
  }

  // ===== Piezas / unidades =====
  if (
    u === 'pieza' ||
    u === 'piezas' ||
    u === 'pz' ||
    u === 'u' ||
    u === 'unidad' ||
    u === 'unidades'
  ) {
    if (cantidad < 0.25) {
      return { valor: 0.25, unidad: 'pieza' };
    }
    const redondeado = Math.round(cantidad * 2) / 2;
    return { valor: redondeado, unidad: 'pieza' };
  }

  // ===== Cucharadas / tazas / pizcas =====
  if (
    u === 'cucharada' ||
    u === 'cucharadas' ||
    u === 'cucharadita' ||
    u === 'cucharaditas' ||
    u === 'taza' ||
    u === 'tazas' ||
    u === 'pizca' ||
    u === 'pizcas'
  ) {
    const redondeado = Math.round(cantidad * 4) / 4;
    return { valor: redondeado, unidad: u };
  }

  // ===== Cualquier otra =====
  return { valor: Math.round(cantidad * 100) / 100, unidad };
}

// ======================================================
// 🎨 FORMATEAR CANTIDAD
// ======================================================

export function formatearCantidad(cantidad: number, unidad: string): string {
  if (!Number.isFinite(cantidad) || cantidad <= 0) {
    return `0 ${unidad}`;
  }

  const u = unidad.trim().toLowerCase();

  // Gramos muy pequeños → pizca
  if (u === 'g' || u === 'gramo' || u === 'gramos' || u === 'gr') {
    if (cantidad < 1) return 'una pizca';
  }

  const norm = normalizarCantidad(cantidad, unidad);

  // Piezas / unidades → fracciones de media (½)
  if (
    norm.unidad === 'pieza' ||
    u === 'pieza' ||
    u === 'piezas' ||
    u === 'pz' ||
    u === 'u' ||
    u === 'unidad' ||
    u === 'unidades'
  ) {
    const { texto } = redondearCulinario(norm.valor, false);
    const unidadFinal = pluralizarUnidad('pieza', norm.valor);
    return `${texto} ${unidadFinal}`;
  }

  // Cucharadas, tazas, pizcas → cuartos
  if (
    u === 'cucharada' ||
    u === 'cucharadas' ||
    u === 'cucharadita' ||
    u === 'cucharaditas' ||
    u === 'taza' ||
    u === 'tazas' ||
    u === 'pizca' ||
    u === 'pizcas'
  ) {
    const { texto } = redondearCulinario(norm.valor, true);
    const unidadFinal = pluralizarUnidad(u, norm.valor);
    return `${texto} ${unidadFinal}`;
  }

  // Resto (g, kg, ml, L u otras): entero si aplica, si no 2 decimales
  const valor = norm.valor;
  const unidadFinal = pluralizarUnidad(norm.unidad, valor);
  const texto =
    valor % 1 === 0
      ? String(valor)
      : valor.toFixed(2).replace(/\.?0+$/, '');

  return `${texto} ${unidadFinal}`;
}

// ======================================================
// 💰 ESCALAR COSTOS
// ======================================================

export type CostoEscalado = {
  costoTotal: number;
  costoPorPorcion: number;
  costoConMerma: number;
  costoPorPorcionConMerma: number;
};

export function escalarCostos(
  costoBase: number,
  porcionesBase: number,
  porcionesNuevas: number,
  mermaPorcentaje = 15,
): CostoEscalado {
  const factor = calcularFactor(porcionesBase, porcionesNuevas);
  const costoTotal = costoBase * factor;
  const costoConMerma = costoTotal * (1 + mermaPorcentaje / 100);
  const costoPorPorcion = porcionesNuevas > 0 ? costoTotal / porcionesNuevas : 0;
  const costoPorPorcionConMerma =
    porcionesNuevas > 0 ? costoConMerma / porcionesNuevas : 0;

  return {
    costoTotal,
    costoPorPorcion,
    costoConMerma,
    costoPorPorcionConMerma,
  };
}

// ======================================================
// 👨‍🍳 MODO PROFESIONAL
// ======================================================

export type ModoProfesional = {
  mermaPorcentaje: number;
  multiplicadorPrecio: number;
};

export type CosteoProfesional = CostoEscalado & {
  precioVentaPorPorcion: number;
  precioVentaTotal: number;
  margenPorPorcion: number;
  margenTotal: number;
  margenPorcentaje: number;
};

export function calcularCosteoProfesional(
  costoBase: number,
  porcionesBase: number,
  porcionesNuevas: number,
  opciones: Partial<ModoProfesional> = {},
): CosteoProfesional {
  const mermaPorcentaje = opciones.mermaPorcentaje ?? 15;
  const multiplicadorPrecio = opciones.multiplicadorPrecio ?? 3;

  const costos = escalarCostos(
    costoBase,
    porcionesBase,
    porcionesNuevas,
    mermaPorcentaje,
  );

  const precioVentaPorPorcion =
    costos.costoPorPorcionConMerma * multiplicadorPrecio;
  const precioVentaTotal = precioVentaPorPorcion * porcionesNuevas;
  const margenPorPorcion =
    precioVentaPorPorcion - costos.costoPorPorcionConMerma;
  const margenTotal = margenPorPorcion * porcionesNuevas;
  const margenPorcentaje =
    precioVentaTotal > 0 ? (margenTotal / precioVentaTotal) * 100 : 0;

  return {
    ...costos,
    precioVentaPorPorcion,
    precioVentaTotal,
    margenPorPorcion,
    margenTotal,
    margenPorcentaje,
  };
}

// ======================================================
// 🎯 PORCIONES COMUNES
// ======================================================

export const PORCIONES_SUGERIDAS = [4, 10, 20, 50, 80, 100] as const;

export function porcionesParaSelector(porcionesBase: number): number[] {
  const set = new Set<number>([porcionesBase, ...PORCIONES_SUGERIDAS]);
  return [...set].sort((a, b) => a - b);
}