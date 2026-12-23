// utils/chefMode.ts

export type ChefMode = 'crisis' | 'ahorro' | 'rapido' | 'antojo';

export type ChefModeConfig = {
  id: ChefMode;
  nombre: string;
  titulo: string;
  descripcion: string;
  objetivo: string;
};

export const CHEF_MODES: Record<ChefMode, ChefModeConfig> = {
  crisis: {
    id: 'crisis',
    nombre: 'Resuélveme la comida',
    titulo: 'No quiero seguir pensando',
    descripcion:
      'Chef Luna elige por ti la opción más equilibrada entre lo que tienes, el tiempo y el presupuesto.',
    objetivo: 'Decidir por ti con la menor fricción.',
  },
  ahorro: {
    id: 'ahorro',
    nombre: 'No quiero gastar de más',
    titulo: 'Cuida mi bolsillo',
    descripcion:
      'Chef Luna prioriza la receta que menos dinero te pide gastar para completarla.',
    objetivo: 'Minimizar lo que tienes que comprar.',
  },
  rapido: {
    id: 'rapido',
    nombre: 'Tengo poco tiempo',
    titulo: 'Necesito resolver rápido',
    descripcion:
      'Chef Luna prioriza la receta más rápida que puedas cocinar con lo que ya tienes.',
    objetivo: 'Minimizar el tiempo de cocina.',
  },
  antojo: {
    id: 'antojo',
    nombre: 'Quiero algo que se me antoje',
    titulo: 'Quiero disfrutar la comida',
    descripcion:
      'Chef Luna busca la receta más especial o popular que sea razonable para tu cocina.',
    objetivo: 'Priorizar el antojo sin ignorar tu despensa.',
  },
};

export function obtenerConfiguracionModo(modo: ChefMode): ChefModeConfig {
  return CHEF_MODES[modo];
}

export function obtenerMultiplicadorModo(modo: ChefMode) {
  const config = obtenerConfiguracionModo(modo);
  return {
    nombre: config.nombre,
    descripcion: config.descripcion,
    costoPeso: 1,
    tiempoPeso: 1,
  };
}