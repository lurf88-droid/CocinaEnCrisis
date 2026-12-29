import type { IngredienteCatalogo } from '@/data/catalogo-ingredientes';
import { SABOR_BASE } from '@/types/saborBase';

export const CREMAS: IngredienteCatalogo[] = [

  // ====================================================
  // 🥛 CREMA
  // ====================================================

  {
    id: 'crema',

    nombre: 'Crema',

    aliases: [
      'crema',
      'crema acida',
      'crema ácida',
      'crema agria',
      'crema_agria',
      'crema_acida',
      'sour cream',
      'crema agria mexicana',
    ],

    precioUnitario: 120,

    unidad: 'kg',

    densidadGPorMl: 1,

    precio: {
      minimo: 80,
      promedio: 120,
      maximo: 220,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'lacteos',

    subcategoria: 'cremas_fermentadas',

    basico: true,

    tags: [
      'cremosa',
      'acida',
      'fresca',
      'versatil',
    ],

    cocinas: [
      'mexicana',
      'americana',
      'europea',
      'internacional',
    ],

    tecnicas: [
      'salsa',
      'mezclar',
      'untar',
      'reposteria',
    ],

    nivel: 'basico',

    familias: [
      'cremas',
      'lacteos',
      'fermentados',
    ],

    usos: [
      'tacos',
      'salsas',
      'papas',
      'burritos',
      'postres',
    ],

    roles: [
      'cremosidad',
      'acidez',
      'equilibrio',
      'salsa',
    ],

    combinaCon: [
      'papas',
      'chile',
      'queso',
      'verduras',
      'pollo',
      'carne',
    ],

    sustitutos: [
      'yogurt griego',
      'crema fresca',
      'crème fraiche',
    ],

    sustitutosEconomicos: [
      'yogurt natural',
      'leche evaporada',
    ],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 1,
      acido: 6,
      salado: 1,
      amargo: 0,
      umami: 3,
      picante: 0,

      ahumado: 0,
      graso: 6,
      fresco: 7,
      aromatico: 2,
    },

    sabores: [
      'cremoso',
      'acido',
      'fresco',
    ],

    texturas: [
      'cremosa',
      'untuosa',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'refrigerado',

    recetasCompatibles: [
      'tacos con crema',
      'papa con crema agria',
      'salsa ranch',
      'burritos',
      'cheesecake',
    ],
  },
  {
    id: 'crema_para_batir',
    nombre: 'Crema para batir (35% grasa)',
    aliases: ['crema para batir', 'crema liquida', 'crema doble', 'heavy cream', 'whipping cream'],
    precioUnitario: 110,
    unidad: 'litro',
    precio: { minimo: 85, promedio: 110, maximo: 150, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'lacteos',
    subcategoria: 'cremas',
    basico: false,
    tags: ['lacteo', 'cremoso', 'grasa', 'reposteria', 'frances'],
    cocinas: ['francesa', 'italiana', 'americana', 'mediterranea'],
    tecnicas: ['batir', 'hornear', 'infusionar', 'montar'],
    nivel: 'intermedio',
    familias: ['lacteos', 'cremas', 'grasas'],
    usos: ['creme brulee', 'macarons', 'pasteles', 'salsas', 'helados'],
    roles: ['grasa', 'cremosidad', 'cuerpo'],
    combinaCon: ['huevo', 'azucar', 'vainilla', 'chocolate', 'fresas'],
    sustitutos: ['crema'],
    sustitutosEconomicos: ['crema'],
    perfilSabor: {
      dulce: 4, acido: 1, salado: 1, amargo: 0, umami: 1, picante: 0,
      ahumado: 0, graso: 9, fresco: 2, aromatico: 1,
    },
    sabores: ['lacteo', 'dulce', 'cremoso'],
    texturas: ['liquida', 'cremosa', 'montable'],
    temporada: ['todo_el_año'],
    conservacion: 'refrigerado_una_vez_abierto',
    recetasCompatibles: ['creme brulee', 'macarons', 'helado de vainilla'],
  },
];