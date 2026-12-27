// services/semana.service.ts
import { ChefEngine } from '@/services/chef-engine';
import type { ResultadoBusqueda } from '@/types/receta';

export type DiaSemana =
  | 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves'
  | 'Viernes' | 'Sábado' | 'Domingo';

export type ChefMode = 'crisis' | 'ahorro' | 'rapido' | 'antojo';

export type DiaPropuesto = {
  dia: DiaSemana;
  recetaId: string;
  titulo: string;
  costoTotal: number;
  costoFaltantes: number;
  compatibilidad: number;
  tiempoMinutos: number;
  porciones: number;
  puedeCocinar: boolean;
  faltantes: string[];
  modo: ChefMode;
};

export type SemanaPropuesta = {
  dias: DiaPropuesto[];
  costoTotal: number;
  costoCompra: number;
  valorDespensa: number;
  ahorroEstimado: number;
  faltantesUnicos: string[];
  generadaEn: string;
  presupuestoSemanal: number;
};

// Plan de modos por día: hace la semana variada (no solo lo más barato)
const PLAN_SEMANA: { dia: DiaSemana; modo: ChefMode }[] = [
  { dia: 'Lunes', modo: 'ahorro' },
  { dia: 'Martes', modo: 'crisis' },
  { dia: 'Miércoles', modo: 'ahorro' },
  { dia: 'Jueves', modo: 'rapido' },
  { dia: 'Viernes', modo: 'antojo' },
  { dia: 'Sábado', modo: 'antojo' },
  { dia: 'Domingo', modo: 'ahorro' },
];

function esComidaPrincipal(r: ResultadoBusqueda): boolean {
  if (r.rolCulinario) return r.rolCulinario === 'plato_principal';
  return (
    r.categoria === 'desayuno' ||
    r.categoria === 'comida' ||
    r.categoria === 'cena'
  );
}

export function generarSemana({
  resultados,
  presupuesto,
  diasOcupados = [],
}: {
  resultados: ResultadoBusqueda[];
  presupuesto: number;
  diasOcupados?: DiaSemana[];
}): SemanaPropuesta | null {
  if (resultados.length === 0 || presupuesto <= 0) return null;

  const comidas = resultados.filter(esComidaPrincipal);
  if (comidas.length === 0) return null;

  const usadas = new Set<string>();
  const dias: DiaPropuesto[] = [];
  let restante = presupuesto;

  for (const { dia, modo } of PLAN_SEMANA) {
    if (diasOcupados.includes(dia)) continue;

    // 1. Preferimos recetas que quepan en el presupuesto restante
    let pool = comidas.filter(r => !usadas.has(r.id) && r.costoTotal <= restante);

    // 2. Si no cabe ninguna, relajamos presupuesto pero NO repetimos
    if (pool.length === 0) {
      pool = comidas.filter(r => !usadas.has(r.id));
    }
    if (pool.length === 0) break;

    // 3. ChefEngine decide la mejor según modo (crisis/ahorro/rapido/antojo)
    const mejor = ChefEngine.mejorReceta(pool, modo);
    if (!mejor) break;

    dias.push({
      dia,
      recetaId: mejor.id,
      titulo: mejor.titulo,
      costoTotal: mejor.costoTotal,
      costoFaltantes: mejor.costoFaltantes,
      compatibilidad: mejor.compatibilidad,
      tiempoMinutos: mejor.tiempoMinutos,
      porciones: mejor.porciones ?? 2,
      puedeCocinar: mejor.puedeCocinar,
      faltantes: mejor.faltantes,
      modo,
    });

    usadas.add(mejor.id);
    restante -= mejor.costoTotal;
  }

  if (dias.length === 0) return null;

  const costoTotal = dias.reduce((s, d) => s + d.costoTotal, 0);
  const costoCompra = dias.reduce((s, d) => s + d.costoFaltantes, 0);
  const valorDespensa = Math.max(0, costoTotal - costoCompra);

  const faltantesSet = new Set<string>();
  dias.forEach(d => d.faltantes.forEach(f => faltantesSet.add(f)));

  return {
    dias,
    costoTotal,
    costoCompra,
    valorDespensa,
    ahorroEstimado: valorDespensa,
    faltantesUnicos: Array.from(faltantesSet),
    generadaEn: new Date().toISOString(),
    presupuestoSemanal: presupuesto,
  };
}