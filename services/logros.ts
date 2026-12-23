import { RECETAS_POR_ID } from '@/data/recetas';
import type { Receta } from '@/types/receta';

// Fuente única de verdad de los 8 temas
import type { ThemeId } from '@/context/ThemeContext';
export type { ThemeId };

export type LogroId =
  | 'primer_sazon'
  | 'antojo_master'
  | 'ruta_yucatan'
  | 'ruta_puebla'
  | 'ruta_oaxaca'
  | 'ruta_veracruz'
  | 'cocinero_inteligente'
  | 'despensa_maestra'
  | 'favorito'
  | 'constante'
  | 'maratonista'
  | 'chef_casa'
  | 'leyenda'
  | 'maestro_sabores'
  | 'gran_chef'
  | 'inmortal';

export type ProgresoUsuario = {
  recetasCocinadas: string[];
  fechasCocinadas: string[];
  usosCarrito: number;
  recetasFavoritas: string[];
};

export type LogroDefinicion = {
  id: LogroId;
  titulo: string;
  descripcion: string;
  emoji: string;
  meta: number;
  unidad: string;
  desbloqueaTema?: ThemeId;
  progreso: (p: ProgresoUsuario) => number;
};

function contarPorTag(ids: string[], tag: string): number {
  return ids.filter((id) => {
    const r = RECETAS_POR_ID.get(id) as (Receta & { costoPorPorcion?: number }) | undefined;
    if (!r) return false;
    const tags = (r.tags ?? []).map((t) => t.toLowerCase());
    const titulo = r.titulo?.toLowerCase() ?? '';
    return tags.includes(tag) || titulo.includes(tag);
  }).length;
}

function contarEconomicas(ids: string[], maxPorcion = 30): number {
  return ids.filter((id) => {
    const r = RECETAS_POR_ID.get(id) as (Receta & { costoPorPorcion?: number }) | undefined;
    if (!r) return false;
    const costo = r.costoPorPorcion;
    return typeof costo === 'number' && costo > 0 && costo <= maxPorcion;
  }).length;
}

export const LOGROS: LogroDefinicion[] = [
  {
    id: 'primer_sazon',
    titulo: 'Primer sazón',
    descripcion: 'Cocina tu primera receta en Chef Luna.',
    emoji: '🍳',
    meta: 1,
    unidad: 'receta',
    progreso: (p) => p.recetasCocinadas.length,
  },
  {
    id: 'antojo_master',
    titulo: 'Amo de los antojitos',
    descripcion: 'Cocina 5 recetas de la cocina mexicana.',
    emoji: '🌮',
    meta: 5,
    unidad: 'recetas',
    progreso: (p) => contarPorTag(p.recetasCocinadas, 'mexicana'),
  },
  {
    id: 'ruta_yucatan',
    titulo: 'Ruta Yucatán',
    descripcion: 'Cocina 4 recetas yucatecas.',
    emoji: '🫔',
    meta: 4,
    unidad: 'recetas',
    progreso: (p) => contarPorTag(p.recetasCocinadas, 'yucatan'),
  },
  {
    id: 'ruta_puebla',
    titulo: 'Ruta Puebla',
    descripcion: 'Cocina 4 recetas poblanas.',
    emoji: '🌋',
    meta: 4,
    unidad: 'recetas',
    progreso: (p) => contarPorTag(p.recetasCocinadas, 'puebla'),
  },
  {
    id: 'ruta_oaxaca',
    titulo: 'Ruta Oaxaca',
    descripcion: 'Cocina 4 recetas oaxaqueñas.',
    emoji: '🫓',
    meta: 4,
    unidad: 'recetas',
    progreso: (p) => contarPorTag(p.recetasCocinadas, 'oaxaca'),
  },
  {
    id: 'ruta_veracruz',
    titulo: 'Ruta Veracruz',
    descripcion: 'Cocina 4 recetas veracruzanas.',
    emoji: '☕',
    meta: 4,
    unidad: 'recetas',
    progreso: (p) => contarPorTag(p.recetasCocinadas, 'veracruz'),
  },
  {
    id: 'cocinero_inteligente',
    titulo: 'Cocinero inteligente',
    descripcion: 'Cocina 3 recetas con costo por porción de $30 MXN o menos.',
    emoji: '💰',
    meta: 3,
    unidad: 'recetas',
    progreso: (p) => contarEconomicas(p.recetasCocinadas, 30),
  },
  {
    id: 'despensa_maestra',
    titulo: 'Despensa maestra',
    descripcion: 'Usa el carrito de compras 5 veces.',
    emoji: '🛒',
    meta: 5,
    unidad: 'usos',
    progreso: (p) => p.usosCarrito,
  },
  {
    id: 'favorito',
    titulo: 'Favorito del chef',
    descripcion: 'Guarda 10 recetas en favoritos.',
    emoji: '❤️',
    meta: 10,
    unidad: 'recetas',
    progreso: (p) => p.recetasFavoritas.length,
  },
  {
    id: 'constante',
    titulo: 'Constante',
    descripcion: 'Cocina en 3 días distintos.',
    emoji: '📅',
    meta: 3,
    unidad: 'días',
    progreso: (p) => p.fechasCocinadas.length,
  },
  {
    id: 'maratonista',
    titulo: 'Maratonista del sabor',
    descripcion: 'Cocina 10 recetas diferentes.',
    emoji: '🔥',
    meta: 10,
    unidad: 'recetas',
    desbloqueaTema: 'brasa',
    progreso: (p) => p.recetasCocinadas.length,
  },
  {
    id: 'chef_casa',
    titulo: 'Chef de casa',
    descripcion: 'Cocina 25 recetas diferentes.',
    emoji: '🌟',
    meta: 25,
    unidad: 'recetas',
    desbloqueaTema: 'neon',
    progreso: (p) => p.recetasCocinadas.length,
  },
  {
    id: 'leyenda',
    titulo: 'Leyenda de Chef Luna',
    descripcion: 'Cocina 50 recetas diferentes.',
    emoji: '🏆',
    meta: 50,
    unidad: 'recetas',
    desbloqueaTema: 'jade',
    progreso: (p) => p.recetasCocinadas.length,
  },
  {
    id: 'maestro_sabores',
    titulo: 'Maestro de sabores',
    descripcion: 'Cocina 75 recetas diferentes.',
    emoji: '🔮',
    meta: 75,
    unidad: 'recetas',
    desbloqueaTema: 'vitral',
    progreso: (p) => p.recetasCocinadas.length,
  },
  // 👇 En pruebas se desbloquean por logro.
  // Para Play Store: borra/commenta las 2 líneas `desbloqueaTema` de abajo
  // y pasarán a ser de pago directo ($49 MXN).
  {
    id: 'gran_chef',
    titulo: 'Gran Chef',
    descripcion: 'Cocina 100 recetas diferentes.',
    emoji: '⚡',
    meta: 100,
    unidad: 'recetas',
    desbloqueaTema: 'cyber',
    progreso: (p) => p.recetasCocinadas.length,
  },
  {
    id: 'inmortal',
    titulo: 'Inmortal de la cocina',
    descripcion: 'Cocina 150 recetas diferentes.',
    emoji: '✨',
    meta: 150,
    unidad: 'recetas',
    desbloqueaTema: 'aurora',
    progreso: (p) => p.recetasCocinadas.length,
  },
];

export function obtenerLogro(id: LogroId): LogroDefinicion | undefined {
  return LOGROS.find((l) => l.id === id);
}

export function estaCompletado(logro: LogroDefinicion, p: ProgresoUsuario): boolean {
  return logro.progreso(p) >= logro.meta;
}

export function calcularLogrosCompletados(p: ProgresoUsuario): LogroId[] {
  return LOGROS.filter((l) => estaCompletado(l, p)).map((l) => l.id);
}