// utils/mi-negocio.ts
import type { Venta, ConfigNegocio } from '@/context/MiNegocioContext';

// ======================================================
// COSTEO CON MERMA + MARGEN
// ======================================================

export function costoConMerma(costoBase: number, mermaPct: number): number {
  return costoBase * (1 + mermaPct / 100);
}

export function precioSugerido(costoConMerma: number, margenPct: number): number {
  // margen sobre costo: precio = costo * (1 + margen)
  return costoConMerma * (1 + margenPct / 100);
}

// ======================================================
// GANANCIA POR VENTA
// ======================================================

export type GananciaVenta = {
  ingresos: number;
  costos: number;
  ganancia: number;
  margenPct: number;
};

export function gananciaVenta(v: Venta): GananciaVenta {
  const ingresos = v.precioUnitario * v.cantidad;
  const costos = v.costoUnitario * v.cantidad;
  const ganancia = ingresos - costos;
  const margenPct = ingresos > 0 ? (ganancia / ingresos) * 100 : 0;
  return { ingresos, costos, ganancia, margenPct };
}

// ======================================================
// RESUMEN POR PERIODO
// ======================================================

export type ResumenPeriodo = {
  ingresos: number;
  costos: number;
  ganancia: number;
  margenPct: number;
  unidades: number;
  ventas: number;
};

export function resumenVentas(ventas: Venta[]): ResumenPeriodo {
  let ingresos = 0;
  let costos = 0;
  let unidades = 0;
  for (const v of ventas) {
    const g = gananciaVenta(v);
    ingresos += g.ingresos;
    costos += g.costos;
    unidades += v.cantidad;
  }
  const ganancia = ingresos - costos;
  const margenPct = ingresos > 0 ? (ganancia / ingresos) * 100 : 0;
  return { ingresos, costos, ganancia, margenPct, unidades, ventas: ventas.length };
}

export function filtrarPorDias(ventas: Venta[], dias: number): Venta[] {
  const ahora = new Date();
  const limite = new Date(ahora.getTime() - dias * 24 * 60 * 60 * 1000);
  return ventas.filter((v) => new Date(v.fecha) >= limite);
}

export function filtrarMesActual(ventas: Venta[]): Venta[] {
  const ahora = new Date();
  const inicio = new Date(ahora.getFullYear(), ahora.getMonth(), 1);
  return ventas.filter((v) => new Date(v.fecha) >= inicio);
}

// ======================================================
// TOP PLATILLOS
// ======================================================

export type TopPlatillo = {
  recetaId: string;
  titulo: string;
  unidades: number;
  ingresos: number;
  ganancia: number;
};

export function topPlatillos(ventas: Venta[], limite = 5): TopPlatillo[] {
  const map = new Map<string, TopPlatillo>();
  for (const v of ventas) {
    const g = gananciaVenta(v);
    const actual = map.get(v.recetaId);
    if (actual) {
      actual.unidades += v.cantidad;
      actual.ingresos += g.ingresos;
      actual.ganancia += g.ganancia;
    } else {
      map.set(v.recetaId, {
        recetaId: v.recetaId,
        titulo: v.recetaTitulo,
        unidades: v.cantidad,
        ingresos: g.ingresos,
        ganancia: g.ganancia,
      });
    }
  }
  return [...map.values()].sort((a, b) => b.ganancia - a.ganancia).slice(0, limite);
}

// ======================================================
// PROGRESO HACIA META
// ======================================================

export function progresoMeta(gananciaMes: number, meta: number): {
  pct: number;
  falta: number;
  alcanzada: boolean;
} {
  const pct = meta > 0 ? Math.min(100, (gananciaMes / meta) * 100) : 0;
  const falta = Math.max(0, meta - gananciaMes);
  return { pct, falta, alcanzada: gananciaMes >= meta };
}

// ======================================================
// SERIE DIARIA (últimos N días) para gráfica de barras
// ======================================================

export type PuntoDia = {
  label: string;   // "L", "M", "M"...
  fecha: string;   // YYYY-MM-DD
  ganancia: number;
};

export function serieUltimos7Dias(ventas: Venta[]): PuntoDia[] {
  const labels = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  const hoy = new Date();
  const puntos: PuntoDia[] = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(hoy);
    d.setDate(hoy.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const ganancia = ventas
      .filter((v) => v.fecha.slice(0, 10) === key)
      .reduce((sum, v) => sum + gananciaVenta(v).ganancia, 0);
    puntos.push({
      label: labels[d.getDay()],
      fecha: key,
      ganancia,
    });
  }
  return puntos;
}