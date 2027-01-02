// services/chef-engine.ts
import type {
  ResultadoBusqueda,
} from '@/types/receta';
import { formatearTiempo } from '@/data/recetas';
import {
  calcularChefScore,
} from '@/utils/chefScore';

import type {
  ChefMode,
} from '@/utils/chefMode';

import {
  encontrarIngredienteClave,
} from '@/utils/desbloqueo';

import {
  obtenerMensajeChef,
} from '@/utils/chefMessages';

import {
  obtenerIngrediente,
} from '@/data/catalogo-ingredientes';

// ======================================================
// 🧠 TIPOS INTERNOS
// ======================================================

type DashboardContext = {
  resultados: ResultadoBusqueda[];
  presupuesto: number;
  modo: ChefMode;
};

type TipoRecomendacion = 'chef' | 'crisis' | 'ahorro' | 'rapido' | 'antojo' | 'oportunidad' | 'sin-resultados';

type RecomendacionPrincipal = {
  tipo: TipoRecomendacion;
  titulo: string;
  subtitulo: string;
  receta: ResultadoBusqueda | null;
};

type EstadisticasChef = {
  total: number;
  listas: number;
  parciales: number;
  casiListas: number;
  fueraPresupuesto: number;
  crisis: number;
};

// ======================================================
// 🌙 CHEF ENGINE
// ======================================================

export class ChefEngine {

  private static scoreGeneral(receta: ResultadoBusqueda, modo: ChefMode): number {
    return calcularChefScore({
      compatibilidad: receta.compatibilidad,
      costo: receta.costoTotal,
      costoCompra: receta.costoFaltantes,
      tiempo: receta.tiempoMinutos,
      puedeCocinar: receta.puedeCocinar,
      faltantes: receta.faltantes.length,
      popularidad: receta.popularidad ?? 0,
      dentroPresupuesto: receta.dentroPresupuesto,
      modo,
    });
  }

  private static desempatar(a: ResultadoBusqueda, b: ResultadoBusqueda): number {
    if (a.puedeCocinar !== b.puedeCocinar) return a.puedeCocinar ? -1 : 1;
    if (a.dentroPresupuesto !== b.dentroPresupuesto) return a.dentroPresupuesto ? -1 : 1;
    if (a.faltantes.length !== b.faltantes.length) return a.faltantes.length - b.faltantes.length;
    if (b.compatibilidad !== a.compatibilidad) return b.compatibilidad - a.compatibilidad;
    if (a.tiempoMinutos !== b.tiempoMinutos) return a.tiempoMinutos - b.tiempoMinutos;
    return a.costoTotal - b.costoTotal;
  }

  // ✅ esComidaPrincipal ya usa rolCulinario si está presente
  private static esComidaPrincipal(receta: ResultadoBusqueda): boolean {
    if (receta.rolCulinario) {
      return receta.rolCulinario === 'plato_principal';
    }
    return (
      receta.categoria === 'desayuno' ||
      receta.categoria === 'comida' ||
      receta.categoria === 'cena'
    );
  }

  // ✅ esComplementaria ahora también detecta por rolCulinario y excluye
  //    bebidas, salsas, bases, postres, snacks y acompañamientos.
  private static esComplementaria(receta: ResultadoBusqueda): boolean {
    if (receta.rolCulinario) {
      return (
        receta.rolCulinario === 'bebida' ||
        receta.rolCulinario === 'salsa' ||
        receta.rolCulinario === 'base' ||
        receta.rolCulinario === 'postre' ||
        receta.rolCulinario === 'snack' ||
        receta.rolCulinario === 'acompanamiento'
      );
    }
    return (
      receta.categoria === 'bebida' ||
      receta.categoria === 'salsa' ||
      receta.categoria === 'base_culinaria' ||
      receta.categoria === 'postre' ||
      receta.categoria === 'snack'
    );
  }

  // ✅ Universo de decisión: en TODOS los modos se excluyen complementarias
  //    (con fallback si no queda nada). En Rápido se filtra tiempo DESPUÉS.
  private static obtenerUniversoDecision(
    recetas: ResultadoBusqueda[],
    modo: ChefMode
  ): ResultadoBusqueda[] {
    if (recetas.length === 0) return [];

    const noComplementarias = recetas.filter(r => !this.esComplementaria(r));
    const comidasPrincipales = recetas.filter(r => this.esComidaPrincipal(r));

    if (modo === 'crisis') {
      if (comidasPrincipales.length > 0) return comidasPrincipales;
      if (noComplementarias.length > 0) return noComplementarias;
      return recetas;
    }

    if (modo === 'rapido') {
      // Primero quitamos complementarias, luego aplicamos tiempo
      const base = noComplementarias.length > 0 ? noComplementarias : recetas;
      const rapidas20 = base.filter(r => r.tiempoMinutos <= 20);
      if (rapidas20.length > 0) return rapidas20;
      const rapidas30 = base.filter(r => r.tiempoMinutos <= 30);
      if (rapidas30.length > 0) return rapidas30;
      return base;
    }

    // ahorro y antojo: no complementarias primero, luego todas
    if (noComplementarias.length > 0) return noComplementarias;
    return recetas;
  }

  private static ordenarPorModo(
    candidatas: ResultadoBusqueda[],
    modo: ChefMode
  ): ResultadoBusqueda[] {
    const sorted = [...candidatas];
    switch (modo) {
      case 'ahorro':
        return sorted.sort((a, b) => {
          const faltA = a.puedeCocinar ? 0 : (a.costoFaltantes ?? a.costoTotal);
          const faltB = b.puedeCocinar ? 0 : (b.costoFaltantes ?? b.costoTotal);
          if (faltA !== faltB) return faltA - faltB;

          // ✅ Ahorro: costo por porción (más barato por porción = mejor)
          const cppA = (a as any).costoPorPorcion ?? (a.costoTotal / Math.max(1, (a as any).porciones ?? 1));
          const cppB = (b as any).costoPorPorcion ?? (b.costoTotal / Math.max(1, (b as any).porciones ?? 1));
          if (cppA !== cppB) return cppA - cppB;

          // Desempate: más porciones por el mismo gasto
          const porcA = (a as any).porciones ?? 0;
          const porcB = (b as any).porciones ?? 0;
          if (porcA !== porcB) return porcB - porcA;

          return this.desempatar(a, b);
        });

      case 'rapido':
        return sorted.sort((a, b) => {
          if (a.tiempoMinutos !== b.tiempoMinutos)
            return a.tiempoMinutos - b.tiempoMinutos;
          return this.desempatar(a, b);
        });

      case 'antojo':
        return sorted.sort((a, b) => {
          const popA = a.popularidad ?? 0;
          const popB = b.popularidad ?? 0;
          if (popB !== popA) return popB - popA;
          if (b.costoTotal !== a.costoTotal) return b.costoTotal - a.costoTotal;
          if (b.tiempoMinutos !== a.tiempoMinutos)
            return b.tiempoMinutos - a.tiempoMinutos;
          return this.desempatar(a, b);
        });

      case 'crisis':
      default:
        return sorted.sort((a, b) => {
          const scoreA = this.scoreGeneral(a, modo);
          const scoreB = this.scoreGeneral(b, modo);
          if (scoreB !== scoreA) return scoreB - scoreA;
          return this.desempatar(a, b);
        });
    }
  }

  static mejorReceta(
    recetas: ResultadoBusqueda[] = [],
    modo: ChefMode = 'crisis',
    excluirTitulos: string[] = []
  ): ResultadoBusqueda | null {
    if (recetas.length === 0) return null;

    let universo = this.obtenerUniversoDecision(recetas, modo);
    if (universo.length === 0) return null;

    if (excluirTitulos.length > 0) {
      const filtradas = universo.filter(r => !excluirTitulos.includes(r.titulo));
      if (filtradas.length > 0) universo = filtradas;
    }

    let candidatas = universo;

   // Pool base: cookables + casi-cookables (1 faltante, dentro de presupuesto)
const listas = candidatas.filter(r => r.puedeCocinar);
const casiListas = candidatas.filter(
  r => !r.puedeCocinar && r.faltantes.length === 1 && r.dentroPresupuesto,
);

// ¿Hay suficiente variedad entre los cookables?
// Si hay 3+ recetas que ya puedes cocinar, los modos comparten ese
// pool "seguro" (no mostrar recetas que requieren comprar). Si hay
// menos, expandimos a casi-listas para que los modos puedan mostrar
// opciones DISTINTAS (Rápido → la más rápida, Antojo → la más popular).
const hayVariedadCocinable = listas.length >= 3;

if (modo === 'crisis') {
  // Crisis = no quiero/ puedo comprar. Solo cookables. Fallback: casi.
  if (listas.length > 0) candidatas = listas;
  else if (casiListas.length > 0) candidatas = casiListas;
} else if (modo === 'rapido') {
  // Rápido = poco tiempo. Si hay variedad cookable, usar solo esas.
  // Si no, expandir para poder mostrar la más rápida aunque falte 1.
  const pool = hayVariedadCocinable ? listas : [...listas, ...casiListas];
  if (pool.length > 0) candidatas = pool;
  // ordenarPorModo('rapido') prioriza tiempo → la más rápida gana
} else if (modo === 'ahorro') {
  // Ahorro = poco dinero. Igual: si hay variedad, usar cookables.
  // Si no, expandir a casi-listas (1 compra barata puede valer la pena).
  const pool = hayVariedadCocinable ? listas : [...listas, ...casiListas];
  if (pool.length > 0) candidatas = pool;
} else if (modo === 'antojo') {
  // Antojo = darse un gusto. Igual: si hay variedad, usar cookables.
  // Si no, expandir para poder mostrar la más popular.
  const pool = hayVariedadCocinable ? listas : [...listas, ...casiListas];
  if (pool.length > 0) candidatas = pool;
  // ordenarPorModo('antojo') prioriza popularidad → la más popular gana
}
    return this.ordenarPorModo(candidatas, modo)[0] ?? null;
  }

  static recetasListas(recetas: ResultadoBusqueda[] = []): ResultadoBusqueda[] {
    return recetas.filter(r => r.puedeCocinar).sort((a, b) => this.desempatar(a, b));
  }

  static recetasCocinables(recetas: ResultadoBusqueda[] = []): ResultadoBusqueda[] {
    return this.recetasListas(recetas);
  }

  static recetasParciales(recetas: ResultadoBusqueda[] = []): ResultadoBusqueda[] {
    return recetas.filter(r => !r.puedeCocinar).sort((a, b) => {
      if (a.dentroPresupuesto !== b.dentroPresupuesto) return a.dentroPresupuesto ? -1 : 1;
      if (a.faltantes.length !== b.faltantes.length) return a.faltantes.length - b.faltantes.length;
      if (b.compatibilidad !== a.compatibilidad) return b.compatibilidad - a.compatibilidad;
      if (a.tiempoMinutos !== b.tiempoMinutos) return a.tiempoMinutos - b.tiempoMinutos;
      return a.costoTotal - b.costoTotal;
    });
  }

  static recetasModoCrisis(recetas: ResultadoBusqueda[] = []): ResultadoBusqueda[] {
    const universo = this.obtenerUniversoDecision(recetas, 'crisis');
    return universo.filter(r => {
      if (r.puedeCocinar) return true;
      if (r.faltantes.length !== 1) return false;
      if (!r.dentroPresupuesto) return false;
      return r.tiempoMinutos <= 60;
    }).sort((a, b) => {
      const scoreA = this.scoreGeneral(a, 'crisis');
      const scoreB = this.scoreGeneral(b, 'crisis');
      if (scoreB !== scoreA) return scoreB - scoreA;
      return this.desempatar(a, b);
    });
  }

  static salvameLaComida(recetas: ResultadoBusqueda[] = []): ResultadoBusqueda | null {
    if (recetas.length === 0) return null;
    const crisis = this.recetasModoCrisis(recetas);
    if (crisis.length > 0) return crisis[0];
    const mejor = this.mejorReceta(recetas, 'crisis');
    if (!mejor) return null;
    const viable =
      mejor.puedeCocinar ||
      (mejor.dentroPresupuesto && mejor.faltantes.length <= 1);
    return viable ? mejor : null;
  }

  static recetaMasBarata(recetas: ResultadoBusqueda[] = []): ResultadoBusqueda | null {
    if (recetas.length === 0) return null;
    const listas = this.recetasListas(recetas);
    const fuente = listas.length > 0 ? listas : recetas.filter(r => r.dentroPresupuesto);
    const fuenteFinal = fuente.length > 0 ? fuente : recetas;
    return [...fuenteFinal].sort((a, b) => {
      if (a.faltantes.length !== b.faltantes.length) return a.faltantes.length - b.faltantes.length;
      return a.costoTotal - b.costoTotal;
    })[0];
  }

  static recetaMasRapida(recetas: ResultadoBusqueda[] = []): ResultadoBusqueda | null {
    if (recetas.length === 0) return null;
    const listas = this.recetasListas(recetas);
    const cercanas = recetas.filter(r => r.dentroPresupuesto && r.faltantes.length <= 1);
    const fuente = listas.length > 0 ? listas : cercanas.length > 0 ? cercanas : recetas;
    return [...fuente].sort((a, b) => {
      if (a.tiempoMinutos !== b.tiempoMinutos) return a.tiempoMinutos - b.tiempoMinutos;
      if (a.faltantes.length !== b.faltantes.length) return a.faltantes.length - b.faltantes.length;
      return a.costoTotal - b.costoTotal;
    })[0];
  }

  static razonesMejorReceta(receta: ResultadoBusqueda): string[] {
    const razones: string[] = [];
    if (receta.puedeCocinar) razones.push('Puedes prepararla con lo que ya tienes.');
    else if (receta.faltantes.length === 1) razones.push('Estás a un solo ingrediente de poder cocinarla.');
    else if (receta.faltantes.length === 2) razones.push('Te faltan solamente dos ingredientes.');

    if (receta.compatibilidad >= 90) razones.push(`Coincidencia excelente con tu despensa: ${receta.compatibilidad}%.`);
    else if (receta.compatibilidad >= 70) razones.push(`Aprovecha muy bien tu despensa: ${receta.compatibilidad}% de compatibilidad.`);
    else if (receta.compatibilidad >= 50) razones.push(`Ya tienes buena parte de lo necesario: ${receta.compatibilidad}%.`);

    if (receta.puedeCocinar) razones.push('No necesitas comprar nada para completar esta receta.');
    else if (receta.dentroPresupuesto) razones.push('Lo que te falta entra en el presupuesto que elegiste.');
    else razones.push('Lo que necesitas comprar supera tu presupuesto actual.');

    if (receta.tiempoMinutos <= 15) razones.push('Es una preparación especialmente rápida.');
    else if (receta.tiempoMinutos <= 30) razones.push('Tiene un tiempo práctico para cocinar hoy.');
    if (receta.porciones >= 4) razones.push(`Rinde ${receta.porciones} porciones.`);
    return razones.slice(0, 5);
  }

  static razonesCrisis(receta: ResultadoBusqueda): string[] {
    const razones: string[] = [];
    if (receta.puedeCocinar) razones.push('No necesitas seguir pensando: ya puedes preparar esta receta.');
    if (!receta.puedeCocinar && receta.faltantes.length === 1) {
      razones.push(receta.dentroPresupuesto ? 'Solo necesitas resolver un ingrediente para cocinarla.' : 'Solo falta un ingrediente, pero actualmente supera tu presupuesto.');
    }
    if (receta.compatibilidad >= 80) razones.push('Aprovecha casi todo lo que ya tienes.');
    if (receta.tiempoMinutos <= 30) razones.push('Es una decisión práctica para cocinar hoy.');
    if (!receta.puedeCocinar && receta.dentroPresupuesto) razones.push('La compra pendiente entra en el presupuesto que marcaste.');
    return razones.slice(0, 4);
  }

  static consejoDesbloqueo(
  recetas: ResultadoBusqueda[],
  modo: ChefMode = 'crisis',
) {
  const resultado = encontrarIngredienteClave(recetas, modo);
  if (!resultado) return null;

  const recetasNuevas = resultado.recetasNuevas ?? [];
  const cantidad =
    recetasNuevas.length > 0
      ? recetasNuevas.length
      : (resultado.recetasDesbloqueadas ?? 0);
  if (cantidad <= 0) return null;

  const ingredienteInfo = obtenerIngrediente(resultado.ingrediente);
  const nombreIngrediente = ingredienteInfo?.nombre ?? resultado.ingrediente;

  return {
    mensajeChef:
      cantidad === 1
        ? `Con ${nombreIngrediente} desbloqueas una receta nueva.`
        : `Con ${nombreIngrediente} desbloqueas ${cantidad} recetas nuevas.`,
    ingrediente: resultado.ingrediente,
    cantidad,
    recetasDesbloqueadas: cantidad,
    recetasNuevas,
    costo: resultado.costo ?? 0,
    razon: resultado.razon ?? '',
  };
}
  static resumenChef(receta: ResultadoBusqueda): string[] {
    const resumen: string[] = [
      `${receta.compatibilidad}% compatible`,
      `$${Math.round(receta.costoTotal)} valor aprox.`,
      `${formatearTiempo(receta.tiempoMinutos)}`,
      `${receta.porciones} porciones`,
    ];
    if (receta.puedeCocinar) resumen.unshift('Lista para cocinar');
    else if (receta.faltantes.length === 1) resumen.unshift(receta.dentroPresupuesto ? 'A una compra de cocinar' : 'A un ingrediente de cocinar');
    return resumen;
  }

  static personalidadChef(receta: ResultadoBusqueda, modo: ChefMode = 'crisis'): string {
    if (modo === 'crisis') {
      if (receta.puedeCocinar) return 'Ya está. No le des más vueltas: esta es la receta que Chef Luna elegiría hoy.';
      if (receta.faltantes.length === 1 && receta.dentroPresupuesto) return 'Estás muy cerca. Resuelve ese ingrediente y salimos de la crisis culinaria.';
      return 'Chef Luna ya redujo las opciones. Esta es la salida más razonable con lo que tienes.';
    }
    let nivel = 1;
    if (receta.puedeCocinar && receta.compatibilidad >= 80) nivel = 3;
    else if (receta.faltantes.length <= 1 || receta.compatibilidad >= 60) nivel = 2;
    return obtenerMensajeChef(modo, nivel);
  }

  static alternativasChef(
    recetas: ResultadoBusqueda[],
    principal: ResultadoBusqueda | null,
    modo: ChefMode = 'crisis'
  ): ResultadoBusqueda[] {
    if (!principal) return [];

    let pool = recetas.filter(r => r.id !== principal.id);

    // ✅ Excluir complementarias de las alternativas (para no ofrecer bebidas/postres)
    const noComp = pool.filter(r => !this.esComplementaria(r));
    if (noComp.length > 0) pool = noComp;

    // Preferir cookables si hay suficientes
    const cookables = pool.filter(r => r.puedeCocinar);
    if (cookables.length >= 3) pool = cookables;

    return this.ordenarPorModo(pool, modo).slice(0, 15);
  }

  static consejoChef(presupuesto: number, recetas: ResultadoBusqueda[], modo: ChefMode = 'crisis'): string {
    const listas = this.recetasListas(recetas);
    const casiListas = recetas.filter(r => !r.puedeCocinar && r.faltantes.length === 1 && r.dentroPresupuesto);

    if (recetas.length === 0) return 'Dime qué tienes en tu cocina y Chef Luna encontrará una opción para ti.';
    if (modo === 'crisis') {
      if (listas.length > 0) return 'Crisis culinaria resuelta. Ya tienes opciones que puedes cocinar y Chef Luna eligió una para hoy.';
      if (casiListas.length > 0) return 'Estás muy cerca. Hay recetas que necesitan solamente una compra y esa compra entra en tu presupuesto.';
      return 'Chef Luna ya redujo las opciones y buscará la salida más cercana a lo que tienes.';
    }
    if (modo === 'ahorro') {
      if (listas.length > 0) return 'Tienes recetas que puedes preparar sin comprar nada adicional. Conviene aprovechar primero tu despensa.';
      if (presupuesto <= 50) return 'Con este presupuesto conviene comprar únicamente ingredientes que desbloqueen una receta de inmediato.';
      return 'Chef Luna buscará aprovechar tu despensa y reducir compras innecesarias.';
    }
    if (modo === 'rapido') {
      const rapida = this.recetaMasRapida(recetas);
      if (rapida) return `Chef Luna está priorizando tiempo. La mejor salida disponible ronda los ${formatearTiempo(rapida.tiempoMinutos)}.`;
    }
    if (modo === 'antojo') return 'Hoy Chef Luna prioriza una receta atractiva y disfrutable sin perder de vista tu despensa.';
    return `Encontré ${listas.length} ${listas.length === 1 ? 'opción lista' : 'opciones listas'} para cocinar.`;
  }

  static razonamientoChef(receta: ResultadoBusqueda, modo: ChefMode): string[] {
    if (modo === 'crisis') return this.razonesCrisis(receta);
    const razones: string[] = [];
    if (modo === 'ahorro') {
      if (receta.puedeCocinar) razones.push('No necesitas comprar nada para completarla.');
      else if (receta.dentroPresupuesto) razones.push(`Solo faltan $${Math.round(receta.costoFaltantes ?? 0)} para completarla.`);
      if (receta.costoTotal <= 40) razones.push('Es una receta económica de base.');
    }
    if (modo === 'rapido') {
      if (receta.tiempoMinutos <= 15) razones.push(`Es una opción exprés: ${formatearTiempo(receta.tiempoMinutos)}.`);
      else if (receta.tiempoMinutos <= 30) razones.push(`Tiempo práctico: ${formatearTiempo(receta.tiempoMinutos)}.`);
    }
    if (modo === 'antojo') {
      if ((receta.popularidad ?? 0) >= 70) razones.push('Es una receta especialmente atractiva.');
      if (receta.puedeCocinar) razones.push('Puedes darte el gusto sin completar la despensa.');
    }
    if (receta.compatibilidad >= 80) razones.push('Aprovecha gran parte de lo que ya tienes.');
    if (receta.faltantes.length === 1 && receta.dentroPresupuesto) razones.push('Una sola compra la desbloquea.');
    return razones.slice(0, 4);
  }

  static recomendacionPrincipal(recetas: ResultadoBusqueda[], presupuesto: number, modo: ChefMode = 'crisis'): RecomendacionPrincipal {
    if (recetas.length === 0) {
      return {
        tipo: 'sin-resultados',
        titulo: '¿Qué tienes en casa?',
        subtitulo: 'Agrega algunos ingredientes y Chef Luna encontrará una salida.',
        receta: null,
      };
    }
    if (modo === 'crisis') {
      const receta = this.salvameLaComida(recetas);
      if (receta?.puedeCocinar) {
        return {
          tipo: 'crisis',
          titulo: 'Chef Luna decidió por ti',
          subtitulo: 'No le des más vueltas. Ya tienes lo necesario para preparar esta opción.',
          receta,
        };
      }
      if (receta && receta.faltantes.length === 1 && receta.dentroPresupuesto) {
        return {
          tipo: 'oportunidad',
          titulo: 'Estás a una compra de resolver la comida',
          subtitulo: 'Esta es la opción viable más cercana a lo que ya tienes.',
          receta,
        };
      }
      return {
        tipo: 'crisis',
        titulo: 'Esta es tu mejor salida',
        subtitulo: 'Chef Luna redujo las opciones para que no tengas que decidir entre demasiadas recetas.',
        receta,
      };
    }
    const listas = this.recetasListas(recetas);
    if (listas.length === 0) {
      const oportunidad = recetas
        .filter(r => r.faltantes.length === 1 && r.dentroPresupuesto)
        .sort((a, b) => {
          const scoreA = this.scoreGeneral(a, modo);
          const scoreB = this.scoreGeneral(b, modo);
          if (scoreB !== scoreA) return scoreB - scoreA;
          return this.desempatar(a, b);
        })[0];
      if (oportunidad) {
        return {
          tipo: 'oportunidad',
          titulo: 'A una compra de cocinar',
          subtitulo: 'Chef Luna encontró una receta que puedes desbloquear con una sola compra dentro de tu presupuesto.',
          receta: oportunidad,
        };
      }
      const mejor = this.mejorReceta(recetas, modo);
      return {
        tipo: 'oportunidad',
        titulo: 'Mejor opción para completar',
        subtitulo: `Chef Luna buscó la alternativa más cercana con un presupuesto de $${Math.round(Math.max(0, presupuesto))}.`,
        receta: mejor,
      };
    }
    if (modo === 'rapido') {
      const receta = this.mejorReceta(listas, 'rapido');
      return {
        tipo: 'rapido',
        titulo: receta ? `Listo en ${formatearTiempo(receta.tiempoMinutos)}` : 'Lo más rápido para cocinar',
        subtitulo: 'Sin compras complicadas. Directo a la sartén.',
        receta,
      };
    }
    if (modo === 'ahorro') {
      const receta = this.mejorReceta(listas, 'ahorro');
      const faltante = receta && !receta.puedeCocinar ? Math.round(receta.costoFaltantes ?? 0) : 0;
      return {
        tipo: 'ahorro',
        titulo: faltante > 0 ? `Gastas $${faltante} y cocinas` : 'Mejor opción para ahorrar',
        subtitulo: faltante > 0
          ? 'Chef Luna eligió lo más barato de completar.'
          : 'Puedes cocinar sin gastar un peso adicional.',
        receta,
      };
    }
    if (modo === 'antojo') {
      const receta = this.mejorReceta(listas, 'antojo');
      return {
        tipo: 'antojo',
        titulo: 'Hoy toca darte un gusto',
        subtitulo: 'Esta receta es especial y aprovecha lo que tienes.',
        receta,
      };
    }

    return {
      tipo: 'chef',
      titulo: 'Recomendación de Chef Luna',
      subtitulo: 'La mejor combinación entre despensa, tiempo y presupuesto.',
      receta: this.mejorReceta(listas, modo),
    };
  }

  // ====================================================
  // 📊 DASHBOARD
  // ====================================================

  static dashboard({ resultados = [], presupuesto, modo }: DashboardContext) {
    const mejor = this.mejorReceta(resultados, modo);
    const listas = this.recetasListas(resultados);
    const parciales = this.recetasParciales(resultados);
    const crisis = this.recetasModoCrisis(resultados);

    const casiListas = resultados.filter(r => !r.puedeCocinar && r.faltantes.length === 1 && r.dentroPresupuesto);
    const fueraPresupuesto = resultados.filter(r => !r.puedeCocinar && !r.dentroPresupuesto);

    const estadisticas: EstadisticasChef = {
      total: resultados.length,
      listas: listas.length,
      parciales: parciales.length,
      casiListas: casiListas.length,
      fueraPresupuesto: fueraPresupuesto.length,
      crisis: crisis.length,
    };

    return {
      mejorReceta: mejor,
      recomendacionPrincipal: this.recomendacionPrincipal(resultados, presupuesto, modo),
      razonesChef: mejor ? this.razonamientoChef(mejor, modo) : [],
      razonamientoChef: mejor ? this.razonamientoChef(mejor, modo) : [],
      personalidad: mejor ? this.personalidadChef(mejor, modo) : null,
      resumenChef: mejor ? this.resumenChef(mejor) : [],
      desbloqueo: this.consejoDesbloqueo(resultados, modo),
      consejo: this.consejoChef(presupuesto, resultados, modo),
      alternativas: this.alternativasChef(resultados, mejor, modo),
      recetaMasBarata: this.recetaMasBarata(resultados),
      recetaMasRapida: this.recetaMasRapida(resultados),
      recetasListas: listas,
      recetasCocinables: listas,
      recetasParciales: parciales,
      recetasCrisis: crisis,
      estadisticas,
    };
  }

  static organizarResultados(recetas: ResultadoBusqueda[], modo: ChefMode = 'crisis') {
    return {
      mejorReceta: modo === 'crisis' ? this.salvameLaComida(recetas) : this.mejorReceta(recetas, modo),
      recetasListas: this.recetasListas(recetas),
      recetasCocinables: this.recetasCocinables(recetas),
      recetasParciales: this.recetasParciales(recetas),
      recetasCrisis: this.recetasModoCrisis(recetas),
    };
  }
}