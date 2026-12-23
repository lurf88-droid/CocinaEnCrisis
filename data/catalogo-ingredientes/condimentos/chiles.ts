import type { IngredienteCatalogo } from '@/data/catalogo-ingredientes';
import { SABOR_BASE } from '@/types/saborBase';

export const CHILES: IngredienteCatalogo[] = [
// ====================================================
// 🌶 CHILE XCATIC
// ====================================================

{
  id: 'chile_xcatic',
  nombre: 'Chile xcatic',
  aliases: ['xcatic', 'chile amarillo yucateco', 'chile güero yucateco'],
  precioUnitario: 90,
  unidad: 'kg',
  pesoPorUnidad: 15,
  precio: { minimo: 60, promedio: 90, maximo: 130, moneda: 'MXN', actualizado: '2026-08' },
  categoria: 'condimentos',
  subcategoria: 'chiles_frescos',
  basico: false,
  tags: ['chile', 'yucatan', 'xcatic', 'fresco', 'regional'],
  cocinas: ['mexicana', 'yucateca'],
  tecnicas: ['asar', 'sofreir', 'picar'],
  nivel: 'intermedio',
  familias: ['vegetales', 'chiles', 'frescos'],
  usos: ['sofritos', 'rellenos', 'salsas', 'escabeche'],
  roles: ['sabor', 'aromatico', 'picante_suave'],
  combinaCon: ['cebolla_blanca', 'ajo', 'jitomate', 'epazote'],
  sustitutos: ['chile_güero', 'chile_amarillo', 'chile_dulce'],
  sustitutosEconomicos: ['chile_dulce'],
  perfilSabor: {
    ...SABOR_BASE,
    dulce: 3, acido: 1, salado: 0, amargo: 0, umami: 2,
    picante: 3, ahumado: 0, graso: 0, fresco: 5, aromatico: 5,
  },
  sabores: ['fresco', 'ligeramente_picante', 'dulce'],
  texturas: ['crocante', 'carnosa'],
  temporada: ['todo_el_año'],
  conservacion: 'refrigerado_bolsa_perforada',
  recetasCompatibles: ['queso-relleno-yucateco', 'relleno-negro-yucateco'],
},

// ====================================================
// 🫑 CHILE DULCE (PIMIENTO)
// ====================================================





  // ====================================================
  // 🌶 CHILE EN POLVO
  // ====================================================

  {
    id: 'chile_polvo',

    nombre: 'Chile en polvo',

    aliases: [
      'chile molido',
      'polvo de chile',
    ],

    precioUnitario: 250,

    unidad: 'kg',

    precio: {
      minimo: 150,
      promedio: 250,
      maximo: 450,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'condimentos',

    subcategoria: 'chiles',

    basico: true,

    tags: [
      'mexicano',
      'picante',
      'aromatico',
    ],

    cocinas: [
      'mexicana',
      'latinoamericana',
    ],

    tecnicas: [
      'sazonar',
      'adobar',
      'mezclar',
    ],

    nivel: 'basico',

    familias: [
      'chiles',
      'especias',
    ],

    usos: [
      'tacos',
      'salsas',
      'adobos',
      'guisos',
    ],

    roles: [
      'picante',
      'identidad',
      'aroma',
    ],

    combinaCon: [
      'limon',
      'ajo',
      'comino',
      'carne',
    ],

    sustitutos: [
      'chile_seco',
      'paprika',
    ],

    sustitutosEconomicos: [
      'chile_fresco',
    ],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 2,
      acido: 1,
      salado: 0,
      amargo: 2,
      umami: 2,
      picante: 8,

      ahumado: 3,
      graso: 0,
      fresco: 3,
      aromatico: 8,
    },

    sabores: [
      'picante',
      'terroso',
      'ahumado',
    ],

    texturas: [
      'polvo',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'lugar_seco_y_cerrado',

    recetasCompatibles: [
      'adobos',
      'tacos',
      'salsas mexicanas',
      'carnes sazonadas',
    ],
  },


  // ====================================================
  // 🌶 CHILE SECO TRITURADO
  // ====================================================

  {
    id: 'chile_seco_triturado',

    nombre: 'Chile seco triturado',

    aliases: [
      'hojuelas de chile',
      'chile flakes',
      'pepper flakes',
    ],

    precioUnitario: 300,

    unidad: 'kg',

    precio: {
      minimo: 200,
      promedio: 300,
      maximo: 550,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'condimentos',

    subcategoria: 'chiles',

    basico: false,

    tags: [
      'picante',
      'italiano',
      'mexicano',
      'aromatico',
    ],

    cocinas: [
      'italiana',
      'mexicana',
      'asiatica',
    ],

    tecnicas: [
      'terminar',
      'infusionar',
    ],

    nivel: 'basico',

    familias: [
      'chiles',
      'especias',
    ],

    usos: [
      'pizzas',
      'pastas',
      'salsas',
      'aceites',
    ],

    roles: [
      'picante',
      'aroma',
      'terminado',
    ],

    combinaCon: [
      'aceite_oliva',
      'tomate',
      'ajo',
      'pasta',
    ],

    sustitutos: [
      'chile_polvo',
    ],

    sustitutosEconomicos: [
      'chile_fresco',
    ],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 1,
      acido: 0,
      salado: 0,
      amargo: 2,
      umami: 1,
      picante: 9,

      ahumado: 3,
      graso: 0,
      fresco: 2,
      aromatico: 8,
    },

    sabores: [
      'picante',
      'ahumado',
    ],

    texturas: [
      'escamas',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'lugar_seco_y_cerrado',

    recetasCompatibles: [
      'pasta arrabbiata',
      'pizza picante',
      'aceite enchilado',
    ],
  },


  // ====================================================
  // 🌶 CHIPOTLE SECO
  // ====================================================

  {
    id: 'chile_chipotle_seco',

    nombre: 'Chile chipotle',

    aliases: [
      'chipotle seco',
      'chile chipotle seco',
    ],

    precioUnitario: 180,

    unidad: 'kg',
 pesoPorUnidad: 5, 
    precio: {
      minimo: 120,
      promedio: 180,
      maximo: 300,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'condimentos',

    subcategoria: 'chiles_procesados',

    basico: true,

    tags: [
      'picante',
      'ahumado',
      'mexicano',
      'adobado',
    ],

    cocinas: [
      'mexicana',
      'latinoamericana',
    ],

    tecnicas: [
      'adobar',
      'moler',
      'sazonar',
      'ahumar',
    ],

    nivel: 'basico',

    familias: [
      'chiles',
      'condimentos_mexicanos',
      'aromaticos',
    ],

    usos: [
      'salsas',
      'tacos',
      'guisos',
      'adobos',
    ],

    roles: [
      'picante',
      'aroma',
      'ahumado',
      'identidad',
    ],

    combinaCon: [
      'tomate',
      'ajo',
      'cebolla',
      'carne',
      'pollo',
    ],

    sustitutos: [
      'chile_morita',
      'chile_meco',
    ],

    sustitutosEconomicos: [
      'chile_seco',
    ],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 2,
      acido: 2,
      salado: 2,
      amargo: 1,
      umami: 5,
      picante: 8,

      ahumado: 10,
      graso: 2,
      fresco: 1,
      aromatico: 9,
    },

    sabores: [
      'ahumado',
      'picante',
      'intenso',
    ],

    texturas: [
      'seca',
      'fibrosa',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'lugar_seco_y_cerrado',

    recetasCompatibles: [
      'tinga de pollo',
      'salsa chipotle',
      'adobo',
      'tacos al chipotle',
    ],
  },


  // ====================================================
  // 🌶 CHILE SIMOJOVEL
  // ====================================================

  {
    id: 'chile_simojovel',

    nombre: 'Chile Simojovel',

    aliases: [
      'chile simojovel',
      'chile de simojovel',
      'chilito de simojovel',
      'chilitos de simojovel',
    ],

    precioUnitario: 180,

    unidad: 'kg',

    precio: {
      minimo: 120,
      promedio: 180,
      maximo: 250,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'condimentos',

    subcategoria: 'chiles_secos',

    basico: false,

    tags: [
      'chile',
      'chile_seco',
      'mexicano',
      'chiapas',
      'simojovel',
      'tradicional',
      'regional',
    ],

    cocinas: [
      'mexicana',
      'chiapaneca',
    ],

    tecnicas: [
      'freir',
      'tostar',
      'moler',
      'guisar',
    ],

    nivel: 'intermedio',

    familias: [
      'chiles',
      'chiles_secos',
      'ingredientes_regionales',
    ],

    usos: [
      'tamales',
      'recados',
      'salsas',
      'guisos',
    ],

    roles: [
      'picante',
      'aromatico',
      'sabor',
      'identidad_regional',
    ],

    combinaCon: [
      'masa_maiz',
      'carne_cerdo',
      'costilla_cerdo',
      'jitomate',
      'tomate_verde',
      'comino',
      'oregano',
      'tomillo',
    ],

    sustitutos: [
      'chile_ancho',
      'chile_guajillo',
    ],

    sustitutosEconomicos: [
      'chile_guajillo',
    ],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 1,
      acido: 0,
      salado: 0,
      amargo: 2,
      umami: 1,
      picante: 7,

      ahumado: 2,
      graso: 0,
      fresco: 0,
      aromatico: 5,
    },

    sabores: [
      'picante',
      'seco',
      'terroso',
      'aromatico',
    ],

    texturas: [
      'seco',
      'crujiente_frito',
      'suave_hidratado',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'seco_en_recipiente_hermetico',

    recetasCompatibles: [
      'tamal-bola-chiapaneco',
    ],
  },
// ====================================================
// 🌶 CHILE PAÍS (CHAWÁ)
// ====================================================

{
  id: 'chile_pais',
  nombre: 'Chile país (chawá)',
  aliases: [
    'chile pais',
    'chile chawa',
    'chile yucateco',
    'chile de Campeche',
    'chile paisita',
  ],
  precioUnitario: 120,
  unidad: 'kg',
  precio: {
    minimo: 80,
    promedio: 120,
    maximo: 180,
    moneda: 'MXN',
    actualizado: '2026-08',
  },
      categoria: 'condimentos',

    subcategoria: 'chiles_secos',
  basico: false,
  tags: ['chile', 'seco', 'yucatan', 'chawa', 'recado-negro', 'ahumado'],
  cocinas: ['mexicana', 'yucateca'],
  tecnicas: ['tostar', 'quemar', 'remojar', 'moler'],
  nivel: 'intermedio',
  familias: ['vegetales', 'chiles', 'secos'],
  usos: ['recado-negro', 'chilmole', 'relleno-negro', 'moles'],
  roles: ['sabor', 'color', 'picante', 'ahumado'],
  combinaCon: ['achiote', 'pimienta_gorda', 'comino', 'ajo', 'tortilla_maiz'],
  sustitutos: ['chile_ancho', 'chile_guajillo'],
  sustitutosEconomicos: ['chile_ancho'],
  perfilSabor: {
    ...SABOR_BASE,
    dulce: 2,
    acido: 1,
    salado: 1,
    amargo: 6,
    umami: 5,
    picante: 5,
    ahumado: 9,
    graso: 1,
    fresco: 0,
    aromatico: 6,
  },
  sabores: ['ahumado', 'amargo', 'picante', 'terroso'],
  texturas: ['seco', 'quebradizo', 'carbonizado'],
  temporada: ['todo_el_año'],
  conservacion: 'lugar_fresco_seco_en_recipiente_hermetico',
  recetasCompatibles: ['relleno-negro-yucateco'],
},

// ====================================================
// 🌶 RECADO NEGRO (CHILMOLE)
// ====================================================

{
  id: 'recado_negro',
  nombre: 'Recado negro (chilmole)',
  aliases: [
    'recado negro',
    'chilmole',
    'pasta de chilmole',
    'recado de relleno negro',
    'condimento negro yucateco',
  ],
  precioUnitario: 280,
  unidad: 'kg',
  precio: {
    minimo: 200,
    promedio: 280,
    maximo: 400,
    moneda: 'MXN',
    actualizado: '2026-08',
  },
  categoria: 'condimentos',
  subcategoria: 'pastas_condimentadas',
  basico: false,
  tags: ['recado', 'negro', 'chilmole', 'yucatan', 'pasta', 'ahumado', 'maya'],
  cocinas: ['mexicana', 'yucateca'],
  tecnicas: ['tostar', 'quemar', 'remojar', 'moler', 'diluir'],
  nivel: 'avanzado',
  familias: ['condimentos', 'pastas', 'recados'],
  usos: ['relleno-negro', 'chilmole', 'guisos', 'aves', 'cerdo'],
  roles: ['sabor', 'color', 'aromatico', 'ahumado', 'espesante'],
  combinaCon: ['pavo', 'pollo', 'carne_cerdo_molida', 'epazote', 'huevo', 'masa_maiz'],
  sustitutos: ['recado_negro_comercial'],
  sustitutosEconomicos: ['recado_negro_comercial'],
  perfilSabor: {
    ...SABOR_BASE,
    dulce: 1,
    acido: 1,
    salado: 3,
    amargo: 7,
    umami: 7,
    picante: 4,
    ahumado: 10,
    graso: 3,
    fresco: 0,
    aromatico: 8,
  },
  sabores: ['ahumado', 'amargo', 'especiado', 'umami', 'terroso'],
  texturas: ['pasta_espesa', 'granulosa'],
  temporada: ['todo_el_año'],
  conservacion: 'refrigerado_en_recipiente_hermetico',
  recetasCompatibles: ['relleno-negro-yucateco'],
},

];