import type { IngredienteCatalogo } from '@/data/catalogo-ingredientes';
import { SABOR_BASE } from '@/types/saborBase';

export const HARINAS: IngredienteCatalogo[] = [
   // ====================================================
  // 🌰 HARINA DE ALMENDRA (ALMOND FLOUR)
  // ====================================================
  {
    id: 'almendra_molida',
    nombre: 'Harina de almendra (almond flour)',
    aliases: ['harina de almendra', 'almendra molida', 'almond flour', 'almendra en polvo', 'harina de almendras'],
    precioUnitario: 320,
    unidad: 'kg',
    precio: { minimo: 250, promedio: 320, maximo: 420, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'despensa',
    subcategoria: 'harinas_especiales',
    basico: false,
    tags: ['almendra', 'sin_gluten', 'reposteria', 'frances'],
    cocinas: ['francesa', 'italiana', 'mediterranea'],
    tecnicas: ['mezclar', 'tamizar', 'hornear'],
    nivel: 'intermedio',
    familias: ['harinas', 'frutos_secos', 'reposteria'],
    usos: ['macarons', 'financiers', 'tartas', 'galletas'],
    roles: ['estructura', 'sabor', 'textura'],
    combinaCon: ['azucar_glass', 'huevo', 'mantequilla', 'chocolate'],
    sustitutos: ['harina'],
    sustitutosEconomicos: ['harina'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 3, acido: 0, salado: 0, amargo: 1, umami: 1, picante: 0,
      ahumado: 0, graso: 5, fresco: 0, aromatico: 3,
    },
    sabores: ['dulce', 'nuez', 'aromatico'],
    texturas: ['polvo', 'fina'],
    temporada: ['todo_el_año'],
    conservacion: 'lugar_seco_y_cerrado',
    recetasCompatibles: ['macarons', 'financiers', 'tarta de almendra'],
  },
 // ====================================================
  // 🌾 HARINA DE FUERZA (BREAD FLOUR)
  // ====================================================
  {
    id: 'harina_fuerza',
    nombre: 'Harina de fuerza (bread flour)',
    aliases: ['harina de fuerza', 'harina panificable', 'bread flour', 'harina para pan', 'harina 00 de fuerza'],
    precioUnitario: 45,
    unidad: 'kg',
    precio: { minimo: 35, promedio: 45, maximo: 60, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'despensa',
    subcategoria: 'harinas',
    basico: false,
    tags: ['trigo', 'panaderia', 'gluten', 'frances'],
    cocinas: ['francesa', 'italiana', 'mediterranea'],
    tecnicas: ['amasado', 'laminado', 'fermentacion', 'horneado'],
    nivel: 'intermedio',
    familias: ['harinas', 'trigo', 'panaderia'],
    usos: ['croissants', 'pan de masa madre', 'pizza', 'brioche', 'baguette'],
    roles: ['estructura', 'gluten', 'base'],
    combinaCon: ['mantequilla', 'levadura_fresca', 'leche', 'azucar', 'sal'],
    sustitutos: ['harina'],
    sustitutosEconomicos: ['harina'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 1, acido: 0, salado: 0, amargo: 1, umami: 1, picante: 0,
      ahumado: 0, graso: 0, fresco: 0, aromatico: 1,
    },
    sabores: ['neutro', 'trigo'],
    texturas: ['polvo', 'fina'],
    temporada: ['todo_el_año'],
    conservacion: 'lugar_seco_y_cerrado',
    recetasCompatibles: ['croissants', 'baguette', 'brioche', 'pizza margarita'],
  },
  // ====================================================
  // 🌾 HARINA DE TRIGO
  // ====================================================

  {
    id: 'harina_trigo',

    nombre: 'Harina de trigo',

    aliases: [
      'harina',
      'harina trigo',
      'harina de trigo',
      'harina blanca',
      'wheat flour',
    ],

    precioUnitario: 22,

    unidad: 'kg',

    precio: {
      minimo: 15,
      promedio: 22,
      maximo: 40,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'despensa',

    subcategoria: 'harinas',

    basico: true,

    tags: [
      'base',
      'panaderia',
      'reposteria',
      'versatil',
    ],

    cocinas: [
      'mexicana',
      'italiana',
      'francesa',
      'internacional',
    ],

    tecnicas: [
      'amasar',
      'hornear',
      'ligar',
      'empanizar',
    ],

    nivel: 'basico',

    familias: [
      'harinas',
      'trigo',
      'derivados_de_cereales',
    ],

    usos: [
      'pan',
      'tortas',
      'pasteles',
      'salsas',
      'masas',
    ],

    roles: [
      'estructura',
      'base',
      'espesante',
    ],

    combinaCon: [
      'huevo',
      'leche',
      'mantequilla',
      'azucar_blanca',
      'levadura',
    ],

    sustitutos: [
      'harina_avena',
      'harina_maiz',
    ],

    sustitutosEconomicos: [
      'harina_maiz',
    ],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 1,
      acido: 0,
      salado: 0,
      amargo: 0,
      umami: 1,
      picante: 0,

      ahumado: 0,
      graso: 1,
      fresco: 0,
      aromatico: 1,
    },

    sabores: [
      'neutro',
    ],

    texturas: [
      'polvo_fino',
      'elastica_al_hidratar',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'lugar_seco_y_cerrado',

    recetasCompatibles: [
      'pan casero',
      'tortas',
      'hot cakes',
      'galletas',
      'salsas',
    ],
  },


  // ====================================================
  // 🌽 HARINA DE MAÍZ
  // ====================================================

  {
    id: 'harina_maiz',

    nombre: 'Harina de maíz',

    aliases: [
      'masa harina',
      'harina maiz',
      'harina de maiz',
      'harina de maíz',
      'harina nixtamalizada',
    ],

    precioUnitario: 35,

    unidad: 'kg',

    precio: {
      minimo: 25,
      promedio: 35,
      maximo: 60,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'despensa',

    subcategoria: 'harinas',

    basico: true,

    tags: [
      'mexicano',
      'tortilla',
      'tradicional',
    ],

    cocinas: [
      'mexicana',
      'latinoamericana',
    ],

    tecnicas: [
      'amasar',
      'nixtamal',
      'cocer',
    ],

    nivel: 'basico',

    familias: [
      'harinas',
      'maiz',
      'derivados_de_cereales',
    ],

    usos: [
      'tortillas',
      'gorditas',
      'tamales',
      'antojitos',
    ],

    roles: [
      'base',
      'identidad',
      'masa',
    ],

    combinaCon: [
      'frijol',
      'queso',
      'chile',
      'carne',
    ],

    sustitutos: [
      'harina_trigo',
    ],

    sustitutosEconomicos: [],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 2,
      acido: 1,
      salado: 0,
      amargo: 0,
      umami: 2,
      picante: 0,

      ahumado: 2,
      graso: 1,
      fresco: 0,
      aromatico: 3,
    },

    sabores: [
      'maiz',
      'terroso',
    ],

    texturas: [
      'masa',
      'granulada',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'lugar_seco_y_cerrado',

    recetasCompatibles: [
      'tortillas',
      'gorditas',
      'tamales',
      'sopes',
    ],
  },


  // ====================================================
  // 🌾 HARINA DE AVENA
  // ====================================================

  {
    id: 'harina_avena',

    nombre: 'Harina de avena',

    aliases: [
      'avena molida',
      'harina avena',
      'harina de avena',
      'oat flour',
    ],

    precioUnitario: 70,

    unidad: 'kg',

    precio: {
      minimo: 50,
      promedio: 70,
      maximo: 120,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'despensa',

    subcategoria: 'harinas',

    basico: false,

    tags: [
      'saludable',
      'desayuno',
      'sin_trigo',
    ],

    cocinas: [
      'internacional',
    ],

    tecnicas: [
      'hornear',
      'ligar',
    ],

    nivel: 'basico',

    familias: [
      'harinas',
      'cereales',
      'avena',
      'derivados_de_cereales',
    ],

    usos: [
      'galletas',
      'hot cakes',
      'tortitas',
    ],

    roles: [
      'estructura',
      'sabor',
    ],

    combinaCon: [
      'huevo',
      'leche',
      'frutas',
      'miel',
    ],

    sustitutos: [
      'harina_trigo',
      'avena',
    ],

    sustitutosEconomicos: [
      'avena',
    ],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 3,
      acido: 0,
      salado: 0,
      amargo: 1,
      umami: 1,
      picante: 0,

      ahumado: 0,
      graso: 2,
      fresco: 0,
      aromatico: 4,
    },

    sabores: [
      'nuez',
      'cereal',
    ],

    texturas: [
      'suave',
      'ligeramente_granulada',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'lugar_seco_y_cerrado',

    recetasCompatibles: [
      'hot cakes de avena',
      'galletas de avena',
      'barras caseras',
    ],
  },


 
];