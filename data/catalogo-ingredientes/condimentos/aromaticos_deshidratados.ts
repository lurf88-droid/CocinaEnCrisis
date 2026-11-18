import type { IngredienteCatalogo } from '@/data/catalogo-ingredientes';
import { SABOR_BASE } from '@/types/saborBase';

export const AROMATICOS_DESHIDRATADOS: IngredienteCatalogo[] = [

  // ====================================================
  // 🧄 AJO EN POLVO
  // ====================================================

 {
  id: 'ajo_polvo',
  nombre: 'Ajo en polvo',
  aliases: ['ajo molido', 'garlic powder', 'ajo deshidratado', 'polvo de ajo'],
  precioUnitario: 300,
  unidad: 'kg',
  precio: { minimo: 200, promedio: 300, maximo: 450, moneda: 'MXN', actualizado: '2026-08' },
  categoria: 'condimentos',
  subcategoria: 'especias',
  basico: false,
  tags: ['aromatico', 'especia', 'base_cocina'],
  cocinas: ['mexicana', 'internacional'],
  tecnicas: ['sazonar', 'mezclar'],
  nivel: 'basico',
  familias: ['especias', 'alliums', 'condimentos_secos'],
  usos: ['carnes', 'papas', 'salsas', 'marinados', 'snacks'],
  roles: ['aroma', 'sabor'],
  combinaCon: ['sal', 'pimienta', 'pimenton', 'comino'],
  sustitutos: ['ajo_fresco'],
  sustitutosEconomicos: ['ajo_fresco'],
  perfilSabor: {
    ...SABOR_BASE,
    dulce: 1, acido: 0, salado: 0, amargo: 1, umami: 6, picante: 3,
    ahumado: 2, graso: 0, fresco: 1, aromatico: 10,
  },
  sabores: ['aromatico', 'umami'],
  texturas: ['polvo'],
  temporada: ['todo_el_año'],
  conservacion: 'lugar_seco_y_cerrado',
  recetasCompatibles: ['alitas-bbq', 'papas-gajo'],
},

  // ====================================================
  // 🧅 CEBOLLA EN POLVO
  // ====================================================

  {
    id: 'cebolla_polvo',

    nombre: 'Cebolla en polvo',

    aliases: [
      'cebolla deshidratada',
      'onion powder',
    ],

    precioUnitario: 150,

    unidad: 'kg',

    precio: {
      minimo: 100,
      promedio: 150,
      maximo: 250,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'condimentos',

    subcategoria: 'especias_individuales',

    basico: true,

    tags: [
      'aromatico',
      'base',
      'dulzor',
    ],

    cocinas: [
      'mexicana',
      'americana',
      'internacional',
    ],

    tecnicas: [
      'sazonar',
      'mezclar',
    ],

    nivel: 'basico',

    familias: [
      'especias',
      'aromaticos',
      'cebolla',
    ],

    usos: [
      'sopas',
      'salsas',
      'guisos',
      'carnes',
    ],

    roles: [
      'aroma',
      'profundidad',
      'dulzor',
    ],

    combinaCon: [
      'ajo',
      'carne',
      'pollo',
      'tomate',
    ],

    sustitutos: [
      'cebolla fresca',
    ],

    sustitutosEconomicos: [
      'cebolla fresca',
    ],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 4,
      acido: 0,
      salado: 0,
      amargo: 1,
      umami: 4,
      picante: 0,

      ahumado: 0,
      graso: 0,
      fresco: 2,
      aromatico: 8,
    },

    sabores: [
      'cebolla',
      'dulce',
      'caramelo',
    ],

    texturas: [
      'polvo_fino',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'lugar_seco_y_cerrado',

    recetasCompatibles: [
      'guisos',
      'sazonadores caseros',
      'sopas',
    ],
  },

];