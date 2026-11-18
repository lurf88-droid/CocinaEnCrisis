import type {
  ResultadoBusqueda,
} from '@/types/receta';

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

  private static esComidaPrincipal(receta: ResultadoBusqueda): boolean {
    return receta.categoria === 'desayuno' || receta.categoria === 'comida' || receta.categoria === 'cena';
  }

  private static esComplementaria(receta: ResultadoBusqueda): boolean {
    return receta.categoria === 'bebida' || receta.categoria === 'salsa' || receta.categoria === 'base_culinaria';
  }

  private static obtenerUniversoDecision(recetas: ResultadoBusqueda[], modo: ChefMode): ResultadoBusqueda[] {
    if (recetas.length === 0) return [];
    if (modo === 'crisis') {
      const comidas = recetas.filter(receta => this.esComidaPrincipal(receta));
      if (comidas.length > 0) return comidas;
      const noComplementarias = recetas.filter(receta => !this.esComplementaria(receta));
      if (noComplementarias.length > 0) return noComplementarias;
    }
    if (modo === 'ahorro' || modo === 'rapido') {
      const noComplementarias = recetas.filter(receta => !this.esComplementaria(receta));
      if (noComplementarias.length > 0) return noComplementarias;
    }
    return recetas;
  }

  static mejorReceta(recetas: ResultadoBusqueda[] = [], modo: ChefMode = 'crisis', excluirTitulos: string[] = []): ResultadoBusqueda | null {
    if (recetas.length === 0) return null;
    let universo = this.obtenerUniversoDecision(recetas, modo);
    if (universo.length === 0) return null;

    if (excluirTitulos.length > 0) {
      const filtradas = universo.filter(r => !excluirTitulos.includes(r.titulo));
      if (filtradas.length > 0) universo = filtradas;
    }

    let candidatas = universo;

    if (modo === 'crisis') {
      const listas = candidatas.filter(r => r.puedeCocinar);
      if (listas.length > 0) candidatas = listas;
      else {
        const casi = candidatas.filter(r => r.faltantes.length === 1 && r.dentroPresupuesto && r.tiempoMinutos <= 60);
        if (casi.length > 0) candidatas = casi;
      }
    }
    if (modo === 'rapido') candidatas = [...candidatas].sort((a, b) => a.tiempoMinutos - b.tiempoMinutos).slice(0, 5);
    if (modo === 'ahorro') candidatas = [...candidatas].sort((a, b) => (a.costoFaltantes ?? 0) - (b.costoFaltantes ?? 0)).slice(0, 5);
    if (modo === 'antojo') candidatas = [...candidatas].sort((a, b) => (b.popularidad ?? 0) - (a.popularidad ?? 0)).slice(0, 5);

    return [...candidatas].sort((a, b) => {
      const scoreA = this.scoreGeneral(a, modo);
      const scoreB = this.scoreGeneral(b, modo);
      if (scoreB !== scoreA) return scoreB - scoreA;
      return this.desempatar(a, b);
    })[0];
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
    const viable = mejor.puedeCocinar || (mejor.faltantes.length <= 1 && mejor.dentroPresupuesto) || mejor.compatibilidad >= 60;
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

  static consejoDesbloqueo(recetas: ResultadoBusqueda[], modo: ChefMode = 'crisis') {
    const resultado = encontrarIngredienteClave(recetas, modo);
    if (!resultado) return null;

    const recetasNuevas = resultado.recetasNuevas ?? [];
    const cantidad = recetasNuevas.length > 0 ? recetasNuevas.length : resultado.recetasDesbloqueadas;
    if (cantidad <= 0) return null;

    const ingredienteInfo = obtenerIngrediente(resultado.ingrediente);
    const nombreIngrediente = ingredienteInfo?.nombre ?? resultado.ingrediente;

    return {
      mensajeChef: cantidad === 1 ? `Con ${nombreIngrediente} desbloqueas una receta nueva.` : `Con ${nombreIngrediente} desbloqueas ${cantidad} recetas nuevas.`,
      ingrediente: resultado.ingrediente,
      cantidad,
      recetasDesbloqueadas: cantidad,
      recetasNuevas,
      costo: resultado.costo,
      razon: resultado.razon,
    };
  }

  static resumenChef(receta: ResultadoBusqueda): string[] {
    const resumen: string[] = [
      `${receta.compatibilidad}% compatible`,
      `$${Math.round(receta.costoTotal)} valor aprox.`,
      `${receta.tiempoMinutos} min`,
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

  static alternativasChef(recetas: ResultadoBusqueda[], principal: ResultadoBusqueda | null, modo: ChefMode = 'crisis'): ResultadoBusqueda[] {
    if (!principal) return [];
    return recetas
      .filter(r => r.id !== principal.id)
      .sort((a, b) => {
        const scoreA = this.scoreGeneral(a, modo);
        const scoreB = this.scoreGeneral(b, modo);
        if (scoreB !== scoreA) return scoreB - scoreA;
        return this.desempatar(a, b);
      })
      .slice(0, 3);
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
      if (rapida) return `Chef Luna está priorizando tiempo. La mejor salida disponible ronda los ${rapida.tiempoMinutos} minutos.`;
    }
    if (modo === 'antojo') return 'Hoy Chef Luna prioriza una receta atractiva y disfrutable sin perder de vista tu despensa.';
    return `Encontré ${listas.length} ${listas.length === 1 ? 'opción lista' : 'opciones listas'} para cocinar.`;
  }

  static razonamientoChef(receta: ResultadoBusqueda, modo: ChefMode): string[] {
    if (modo === 'crisis') return this.razonesCrisis(receta);
    const razones: string[] = [];
    if (modo === 'ahorro') {
      if (receta.puedeCocinar) razones.push('No necesitas comprar nada para completar esta receta.');
      else if (receta.dentroPresupuesto) razones.push('Lo que necesitas comprar entra en tu presupuesto.');
      if (receta.costoTotal <= 40) razones.push('Además, el valor completo de la receta es contenido.');
    }
    if (modo === 'rapido') {
      if (receta.tiempoMinutos <= 15) razones.push('Es una opción especialmente rápida.');
      else if (receta.tiempoMinutos <= 30) razones.push('Tiene un tiempo práctico para hoy.');
    }
    if (modo === 'antojo') {
      if ((receta.popularidad ?? 0) >= 70) razones.push('Es una receta especialmente atractiva dentro de tus opciones.');
      if (receta.puedeCocinar) razones.push('Puedes darte el gusto sin necesitar completar la despensa.');
    }
    if (receta.compatibilidad >= 80) razones.push('Aprovecha gran parte de los ingredientes que ya tienes.');
    if (receta.faltantes.length === 1 && receta.dentroPresupuesto) razones.push('Una sola compra podría desbloquearla.');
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
    if (modo === 'rapido') return { tipo: 'rapido', titulo: 'Lo más rápido para cocinar', subtitulo: 'Ya tienes los ingredientes. Chef Luna priorizó tiempo.', receta: this.mejorReceta(listas, 'rapido') };
    if (modo === 'ahorro') return { tipo: 'ahorro', titulo: 'Mejor opción para ahorrar', subtitulo: 'Chef Luna priorizó aprovechar lo que ya tienes y evitar compras.', receta: this.mejorReceta(listas, 'ahorro') };
    if (modo === 'antojo') return { tipo: 'antojo', titulo: 'Hoy toca darte un gusto', subtitulo: 'Chef Luna priorizó una receta atractiva entre las opciones que ya puedes preparar.', receta: this.mejorReceta(listas, 'antojo') };
    
    return {
      tipo: 'chef',
      titulo: 'Recomendación de Chef Luna',
      subtitulo: 'La mejor combinación entre despensa, tiempo y presupuesto.',
      receta: this.mejorReceta(listas, modo),
    };
  }

  // ====================================================
  // 📊 DASHBOARD (COMPLETO Y OPTIMIZADO)
  // ====================================================

  static dashboard({ resultados = [], presupuesto, modo }: DashboardContext) {
    // 1. Cálculos base reutilizables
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

    // 2. Devolvemos TODAS las propiedades para que otras pantallas no fallen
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