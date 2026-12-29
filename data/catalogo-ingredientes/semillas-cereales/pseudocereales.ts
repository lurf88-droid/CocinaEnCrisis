import type { IngredienteCatalogo } from '@/data/catalogo-ingredientes';
import { SABOR_BASE } from '@/types/saborBase';

export const PSEUDOCEREALES: IngredienteCatalogo[] = [




{
id:'quinoa',

nombre:'Quinoa',

aliases:[
'quinua',
'quinoa blanca',
'quinoa roja'
],

precioUnitario:180,

unidad:'kg',

precio:{
minimo:120,
promedio:180,
maximo:300,
moneda:'MXN',
actualizado:'2026-08'
},

categoria:'proteinas_vegetales',

subcategoria:'pseudocereales',

basico:false,

tags:[
'alta_proteina',
'saludable',
'sin_gluten',
'versatil'
],

cocinas:[
'andina',
'internacional',
'moderna'
],

tecnicas:[
'hervir',
'cocer',
'ensalada'
],

nivel:'basico',

familias:[
'pseudocereales',
'semillas',
'proteinas_vegetales'
],

usos:[
'ensaladas',
'bowls',
'guarniciones',
'desayunos'
],

roles:[
'energia',
'proteina',
'fibra',
'volumen'
],

combinaCon:[
'vegetales',
'pollo',
'garbanzo',
'frutas',
'nueces'
],

sustitutos:[
'arroz',
'amaranto',
'cuscus'
],

sustitutosEconomicos:[
'arroz',
'lenteja'
],

perfilSabor:{
...SABOR_BASE,

dulce:2,
acido:0,
salado:0,
amargo:1,
umami:4,
picante:0,

ahumado:0,
graso:2,
fresco:4,
aromatico:2
},

sabores:[
'nuez',
'suave',
'terroso'
],

texturas:[
'suelta',
'ligera'
],

temporada:[
'todo_el_año'
],

conservacion:
'lugar_seco_y_cerrado',

recetasCompatibles:[
'bowl de quinoa',
'ensalada de quinoa',
'quinoa con verduras'
]

},
{
id:'amaranto',

nombre:'Amaranto',

aliases:[
'amaranto en grano',
'alegria'
],

precioUnitario:100,

unidad:'kg',

precio:{
minimo:70,
promedio:100,
maximo:180,
moneda:'MXN',
actualizado:'2026-08'
},

categoria:'proteinas_vegetales',

subcategoria:'pseudocereales',

basico:true,

tags:[
'mexicano',
'economico',
'nutritivo'
],

cocinas:[
'mexicana',
'internacional'
],

tecnicas:[
'tostar',
'cocer'
],

nivel:'basico',

familias:[
'pseudocereales',
'semillas'
],

usos:[
'barritas',
'atoles',
'desayunos',
'panaderia'
],

roles:[
'energia',
'fibra',
'textura'
],

combinaCon:[
'miel',
'frutas',
'chocolate',
'avena'
],

sustitutos:[
'quinoa',
'avena'
],

sustitutosEconomicos:[
'arroz'
],

perfilSabor:{
...SABOR_BASE,

dulce:2,
acido:0,
salado:0,
amargo:0,
umami:3,
picante:0,

ahumado:1,
graso:2,
fresco:3,
aromatico:3
},

sabores:[
'nuez',
'ligero'
],

texturas:[
'crujiente',
'ligera'
],

temporada:[
'todo_el_año'
],

conservacion:
'lugar_seco_y_cerrado',

recetasCompatibles:[
'alegrias de amaranto',
'granola',
'atoles'
]

},
// ====================================================
  // 🍜 FIDEOS RAMEN
  // ====================================================
  {
    id: 'fideos_ramen',
    nombre: 'Fideos ramen',
    aliases: ['fideos ramen', 'ramen', 'tallarines ramen', 'fideos chinos'],
    precioUnitario: 100,
    unidad: 'kg',
    precio: { minimo: 80, promedio: 100, maximo: 140, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'despensa',
    subcategoria: 'pastas_asiaticas',
    basico: false,
    tags: ['trigo', 'pasta', 'asiatico'],
    cocinas: ['japonesa', 'china', 'asiatica'],
    tecnicas: ['hervir', 'escurrir', 'saltear'],
    nivel: 'intermedio',
    familias: ['pastas', 'trigo', 'asiaticos'],
    usos: ['ramen', 'sopas', 'salteados'],
    roles: ['base', 'hidratos'],
    combinaCon: ['hueso_cerdo', 'salsa_soja', 'mirin', 'cebollin'],
    sustitutos: ['fideos_arroz', 'pasta'],
    sustitutosEconomicos: ['pasta'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 1, acido: 0, salado: 1, amargo: 0, umami: 2, picante: 0,
      ahumado: 0, graso: 0, fresco: 0, aromatico: 1,
    },
    sabores: ['neutro', 'trigo'],
    texturas: ['elastica', 'firme'],
    temporada: ['todo_el_año'],
    conservacion: 'lugar_seco_y_cerrado',
    recetasCompatibles: ['ramen tonkotsu', 'sopa de miso', 'yakisoba'],
  },
  // ====================================================
  // 🍜 FIDEOS DE ARROZ
  // ====================================================
  {
    id: 'fideos_arroz',

    nombre: 'Fideos de arroz',

    aliases: [
      'fideos de arroz',
      'tallarines de arroz',
      'rice noodles',
      'fideos de arroz planos',
      'sen lek',
    ],

    precioUnitario: 90,

    unidad: 'kg',

    precio: {
      minimo: 70,
      promedio: 90,
      maximo: 130,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'despensa',

    subcategoria: 'pastas_asiaticas',

    basico: false,

    tags: [
      'sin_gluten',
      'pasta',
      'asiatico',
      'arroz',
    ],

    cocinas: [
      'tailandesa',
      'vietnamita',
      'china',
      'asiatica',
    ],

    tecnicas: [
      'hidratar',
      'saltear',
      'hervir',
    ],

    nivel: 'intermedio',

    familias: [
      'pastas',
      'arroz',
      'asiaticos',
    ],

    usos: [
      'pad_thai',
      'pho',
      'rollos_primavera',
      'sopas',
      'salteados',
    ],

    roles: [
      'base',
      'hidratos',
      'textura',
    ],

    combinaCon: [
      'salsa_pescado',
      'tamarindo',
      'pollo_pechuga',
      'huevo',
      'brotes_soja',
      'cacahuate',
    ],

    sustitutos: [
      'fideos_ramen',
      'pasta',
    ],

    sustitutosEconomicos: [
      'pasta',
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
      graso: 0,
      fresco: 0,
      aromatico: 0,
    },

    sabores: [
      'neutro',
      'suave',
    ],

    texturas: [
      'suave',
      'gomosa',
      'elastica',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'lugar_seco_y_cerrado',

    recetasCompatibles: [
      'pad thai',
      'pho',
      'rollos primavera',
      'sopa de fideos',
    ],
  },
    // ====================================================
  // 🌾 SÉMOLA DE TRIGO
  // ====================================================
  {
    id: 'semola_trigo',
    nombre: 'Sémola de trigo',
    aliases: ['semola', 'semolina', 'semola de trigo duro', 'semolina di grano duro'],
    precioUnitario: 35,
    unidad: 'kg',
    precio: { minimo: 25, promedio: 35, maximo: 50, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'despensa',
    subcategoria: 'harinas',
    basico: false,
    tags: ['trigo', 'pasta', 'italiano'],
    cocinas: ['italiana', 'mediterranea'],
    tecnicas: ['amasado', 'espolvorear', 'hervir'],
    nivel: 'intermedio',
    familias: ['harinas', 'trigo', 'pastas'],
    usos: ['pasta fresca', 'tagliatelle', 'pan', 'pizza'],
    roles: ['base', 'textura', 'estructura'],
    combinaCon: ['harina', 'huevo', 'aceite_oliva'],
    sustitutos: ['harina'],
    sustitutosEconomicos: ['harina'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 1, acido: 0, salado: 0, amargo: 1, umami: 1, picante: 0,
      ahumado: 0, graso: 0, fresco: 0, aromatico: 1,
    },
    sabores: ['neutro', 'trigo'],
    texturas: ['granular', 'arenosa'],
    temporada: ['todo_el_año'],
    conservacion: 'lugar_seco_y_cerrado',
    recetasCompatibles: ['pasta fresca tagliatelle', 'pan casero', 'pizza margarita'],
  },
];