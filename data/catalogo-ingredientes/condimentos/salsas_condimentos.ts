import type { IngredienteCatalogo } from '@/data/catalogo-ingredientes';
import { SABOR_BASE } from '@/types/saborBase';

export const SALSAS_CONDIMENTOS: IngredienteCatalogo[] = [
    // ====================================================
  // 🟡 MOSTAZA DIJON
  // ====================================================
  {
    id: 'mostaza_dijon',
    nombre: 'Mostaza Dijon',
    aliases: ['mostaza dijon', 'dijon', 'mostaza francesa', 'dijon mustard', 'mostaza fuerte'],
    precioUnitario: 120,
    unidad: 'kg',
    precio: { minimo: 90, promedio: 120, maximo: 160, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'condimentos',
    subcategoria: 'salsas_condimentadas',
    basico: false,
    tags: ['mostaza', 'acido', 'picante', 'frances'],
    cocinas: ['francesa', 'americana', 'mediterranea'],
    tecnicas: ['sazonar', 'untar', 'emulsionar', 'marinar'],
    nivel: 'basico',
    familias: ['mostazas', 'condimentos', 'salsas'],
    usos: ['boeuf wellington', 'salsas', 'marinadas', 'aderezos', 'sanguches'],
    roles: ['acidez', 'picante', 'sazon'],
    combinaCon: ['solomillo_res', 'hojaldre', 'mantequilla', 'vino_blanco', 'miel'],
    sustitutos: ['mostaza'],
    sustitutosEconomicos: ['mostaza'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 1, acido: 8, salado: 4, amargo: 2, umami: 2, picante: 5,
      ahumado: 0, graso: 1, fresco: 1, aromatico: 3,
    },
    sabores: ['acido', 'picante', 'aromatico'],
    texturas: ['pasta', 'cremosa'],
    temporada: ['todo_el_año'],
    conservacion: 'refrigerado_una_vez_abierto',
    recetasCompatibles: ['boeuf wellington', 'salsa dijonnaise', 'marinada de pollo'],
  },
  // ====================================================
  // 🍶 SALSA DE SOJA
  // ====================================================
  {
    id: 'salsa_soja',
    nombre: 'Salsa de soja',
    aliases: ['salsa de soja', 'salsa de soya', 'soya', 'sillao', 'shoyu'],
    precioUnitario: 60,
    unidad: 'litro',
    precio: { minimo: 45, promedio: 60, maximo: 85, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'condimentos',
    subcategoria: 'salsas_fermentadas',
    basico: true,
    tags: ['umami', 'salado', 'fermentado', 'asiatico'],
    cocinas: ['japonesa', 'china', 'asiatica', 'tailandesa'],
    tecnicas: ['sazonar', 'marinar', 'saltear'],
    nivel: 'basico',
    familias: ['salsas_asiaticas', 'fermentados', 'umami'],
    usos: ['ramen', 'sushi', 'salteados', 'marinadas', 'salsas'],
    roles: ['umami', 'salado', 'identidad'],
    combinaCon: ['mirin', 'jengibre', 'ajo', 'sesamo', 'cebollin'],
    sustitutos: ['salsa_pescado'],
    sustitutosEconomicos: ['sal'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 1, acido: 1, salado: 9, amargo: 1, umami: 10, picante: 0,
      ahumado: 1, graso: 0, fresco: 0, aromatico: 4,
    },
    sabores: ['umami', 'salado', 'fermentado'],
    texturas: ['liquida'],
    temporada: ['todo_el_año'],
    conservacion: 'lugar_fresco_y_oscuro',
    recetasCompatibles: ['ramen tonkotsu', 'sushi maki', 'pad thai', 'salteado de pollo'],
  },

  // ====================================================
  // 🍶 MIRIN
  // ====================================================
  {
    id: 'mirin',
    nombre: 'Mirin',
    aliases: ['mirin', 'vino de arroz dulce', 'mirin japones'],
    precioUnitario: 130,
    unidad: 'litro',
    precio: { minimo: 100, promedio: 130, maximo: 170, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'condimentos',
    subcategoria: 'vinos_cocina',
    basico: false,
    tags: ['dulce', 'japones', 'fermentado'],
    cocinas: ['japonesa', 'asiatica'],
    tecnicas: ['glassear', 'marinar', 'sazonar'],
    nivel: 'intermedio',
    familias: ['vinos_cocina', 'dulces', 'asiaticos'],
    usos: ['ramen', 'sushi', 'teriyaki', 'chashu'],
    roles: ['dulzor', 'brillo', 'umami'],
    combinaCon: ['salsa_soja', 'jengibre', 'azucar_morena'],
    sustitutos: ['vino_blanco', 'azucar_morena'],
    sustitutosEconomicos: ['azucar_morena', 'vinagre'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 8, acido: 1, salado: 1, amargo: 0, umami: 3, picante: 0,
      ahumado: 0, graso: 0, fresco: 0, aromatico: 3,
    },
    sabores: ['dulce', 'umami', 'suave'],
    texturas: ['liquida'],
    temporada: ['todo_el_año'],
    conservacion: 'lugar_fresco_y_oscuro',
    recetasCompatibles: ['ramen tonkotsu', 'sushi maki', 'teriyaki'],
  },

  // ====================================================
  // 🥣 PASTA DE MISO ROJO
  // ====================================================
  {
    id: 'pasta_miso',
    nombre: 'Pasta de miso rojo',
    aliases: ['miso', 'pasta de miso', 'miso rojo', 'miso paste'],
    precioUnitario: 180,
    unidad: 'kg',
    precio: { minimo: 140, promedio: 180, maximo: 240, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'condimentos',
    subcategoria: 'pastas_fermentadas',
    basico: false,
    tags: ['fermentado', 'umami', 'japones'],
    cocinas: ['japonesa', 'asiatica'],
    tecnicas: ['disolver', 'sazonar', 'marinar'],
    nivel: 'intermedio',
    familias: ['fermentados', 'umami', 'pastas'],
    usos: ['ramen', 'sopa de miso', 'marinadas', 'salsas'],
    roles: ['umami', 'salado', 'identidad'],
    combinaCon: ['mirin', 'salsa_soja', 'jengibre', 'ajo'],
    sustitutos: ['salsa_soja'],
    sustitutosEconomicos: ['salsa_soja'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 2, acido: 1, salado: 8, amargo: 1, umami: 10, picante: 0,
      ahumado: 3, graso: 2, fresco: 0, aromatico: 4,
    },
    sabores: ['umami', 'salado', 'fermentado'],
    texturas: ['espesa', 'pastosa'],
    temporada: ['todo_el_año'],
    conservacion: 'refrigerado',
    recetasCompatibles: ['ramen tonkotsu', 'sopa de miso', 'salsa para saltear'],
  },
{
  id: 'salsa_bbq',
  nombre: 'Salsa BBQ',
  aliases: ['salsa barbacoa', 'bbq sauce', 'salsa barbecue'],
  precioUnitario: 80,
  unidad: 'litro',
  precio: { minimo: 50, promedio: 80, maximo: 120, moneda: 'MXN', actualizado: '2026-08' },
  categoria: 'salsas',
  subcategoria: 'salsas_industrializadas',
  basico: false,
  tags: ['dulce', 'ahumado', 'americana'],
  cocinas: ['americana', 'internacional'],
  tecnicas: ['glaseado', 'marinar', 'dipear'],
  nivel: 'basico',
  familias: ['salsas', 'salsas_americanas'],
  usos: ['carnes', 'alitas', 'costillas', 'hamburguesas'],
  roles: ['sabor', 'color', 'glaseado'],
  combinaCon: ['alitas_pollo', 'mantequilla', 'miel', 'cerveza'],
  sustitutos: ['salsa_catsup'],
  sustitutosEconomicos: ['salsa_catsup'],
  perfilSabor: {
    ...SABOR_BASE,
    dulce: 7, acido: 3, salado: 3, amargo: 0, umami: 4, picante: 1,
    ahumado: 6, graso: 1, fresco: 0, aromatico: 4,
  },
  sabores: ['dulce', 'ahumado', 'acido'],
  texturas: ['liquida', 'espesa'],
  temporada: ['todo_el_año'],
  conservacion: 'despensa',
  recetasCompatibles: ['alitas-bbq', 'boneless-pollo'],
},
{
  id: 'salsa_buffalo',
  nombre: 'Salsa buffalo',
  aliases: ['buffalo sauce', 'salsa buffalo picante', 'wing sauce'],
  precioUnitario: 90,
  unidad: 'litro',
  precio: { minimo: 60, promedio: 90, maximo: 140, moneda: 'MXN', actualizado: '2026-08' },
  categoria: 'salsas',
  subcategoria: 'salsas_picantes',
  basico: false,
  tags: ['picante', 'americana', 'bar'],
  cocinas: ['americana', 'internacional'],
  tecnicas: ['glaseado', 'dipear'],
  nivel: 'basico',
  familias: ['salsas', 'salsas_picantes'],
  usos: ['alitas', 'boneless', 'pollo', 'botanas'],
  roles: ['picante', 'sabor', 'color'],
  combinaCon: ['mantequilla', 'alitas_pollo', 'ranch', 'apio'],
  sustitutos: ['salsa_picante'],
  sustitutosEconomicos: ['salsa_picante', 'tabasco'],
  perfilSabor: {
    ...SABOR_BASE,
    dulce: 2, acido: 5, salado: 3, amargo: 0, umami: 3, picante: 8,
    ahumado: 2, graso: 1, fresco: 1, aromatico: 4,
  },
  sabores: ['picante', 'acido'],
  texturas: ['liquida'],
  temporada: ['todo_el_año'],
  conservacion: 'despensa',
  recetasCompatibles: ['alitas-buffalo'],
},


{
id:'mostaza',

nombre:'Mostaza',

aliases:[
'mostaza amarilla',
'mustard'
],


precioUnitario:80,


unidad:'kg',


precio:{
minimo:50,
promedio:80,
maximo:150,
moneda:'MXN',
actualizado:'2026-08'
},


categoria:'condimentos',


subcategoria:'salsas_condimentos',


basico:true,


tags:[
'acido',
'picante',
'versatil',
'aderezo'
],


cocinas:[
'francesa',
'americana',
'internacional'
],


tecnicas:[
'emulsionar',
'mariar',
'sazonar'
],


nivel:'basico',


familias:[
'salsas',
'semillas'
],


usos:[
'aderezos',
'marinados',
'sandwiches',
'carnes'
],


roles:[
'acidez',
'equilibrio',
'picante'
],


combinaCon:[
'miel',
'pollo',
'cerdo',
'queso'
],


sustitutos:[
'mayonesa',
'vinagre con especias'
],


sustitutosEconomicos:[
'vinagre',
'chile suave'
],


perfilSabor:{
...SABOR_BASE,

dulce:2,
acido:7,
salado:2,
amargo:2,
umami:2,
picante:4,

ahumado:0,
graso:1,
fresco:4,
aromatico:8
},


sabores:[
'acido',
'picante',
'semilla'
],


texturas:[
'cremosa'
],


temporada:[
'todo el año'
],


conservacion:
'refrigerado',


recetasCompatibles:[
'pollo mostaza miel',
'aderezos',
'hamburguesas'
]

},
{
id:'mayonesa',

nombre:'Mayonesa',

aliases:[
'mayo',
'mayonnaise'
],


precioUnitario:100,


unidad:'kg',


precio:{
minimo:60,
promedio:100,
maximo:180,
moneda:'MXN',
actualizado:'2026-08'
},


categoria:'condimentos',


subcategoria:'salsas_condimentos',


basico:true,


tags:[
'cremoso',
'base',
'versatil'
],


cocinas:[
'mexicana',
'americana',
'internacional'
],


tecnicas:[
'emulsionar',
'mezclar'
],


nivel:'basico',


familias:[
'salsas',
'grasas'
],


usos:[
'ensaladas',
'sandwiches',
'salsas'
],


roles:[
'grasa',
'cremosidad',
'ligar'
],


combinaCon:[
'atun',
'pollo',
'huevo',
'vegetales'
],


sustitutos:[
'crema',
'yogur natural'
],


sustitutosEconomicos:[
'crema'
],


perfilSabor:{
...SABOR_BASE,

dulce:1,
acido:3,
salado:3,
amargo:0,
umami:2,
picante:0,

ahumado:0,
graso:10,
fresco:1,
aromatico:2
},


sabores:[
'cremoso',
'acido suave'
],


texturas:[
'cremosa',
'espesa'
],


temporada:[
'todo el año'
],


conservacion:
'refrigerado',


recetasCompatibles:[
'ensalada de atun',
'sandwich',
'aderezos'
]

},
{
id:'ketchup',

nombre:'Ketchup',

aliases:[
'catsup',
'salsa catsup'
],


precioUnitario:70,


unidad:'kg',


precio:{
minimo:40,
promedio:70,
maximo:120,
moneda:'MXN',
actualizado:'2026-08'
},


categoria:'condimentos',


subcategoria:'salsas_condimentos',


basico:true,


tags:[
'tomate',
'dulce',
'popular'
],


cocinas:[
'americana',
'internacional'
],


tecnicas:[
'salsear',
'terminar'
],


nivel:'basico',


familias:[
'salsas'
],


usos:[
'hamburguesas',
'papas',
'botanas'
],


roles:[
'dulzor',
'acidez',
'umami'
],


combinaCon:[
'carne',
'papa',
'huevo'
],


sustitutos:[
'salsa tomate'
],


sustitutosEconomicos:[
'pasta tomate condimentada'
],


perfilSabor:{
...SABOR_BASE,

dulce:8,
acido:5,
salado:3,
amargo:0,
umami:4,
picante:1,

ahumado:1,
graso:0,
fresco:2,
aromatico:4
},


sabores:[
'dulce',
'tomate',
'acido'
],


texturas:[
'espesa'
],


temporada:[
'todo el año'
],


conservacion:
'refrigerado',


recetasCompatibles:[
'hamburguesas',
'alitas',
'salsas rápidas'
]

},
{
id:'salsa_inglesa',

nombre:'Salsa inglesa',

aliases:[
'worcestershire',
'salsa worcester'
],


precioUnitario:180,


unidad:'litro',


precio:{
minimo:120,
promedio:180,
maximo:300,
moneda:'MXN',
actualizado:'2026-08'
},


categoria:'condimentos',


subcategoria:'salsas_condimentos',


basico:false,


tags:[
'umami',
'fermentado',
'profundo'
],


cocinas:[
'inglesa',
'internacional'
],


tecnicas:[
'marinar',
'sazonar'
],


nivel:'intermedio',


familias:[
'salsas',
'fermentados'
],


usos:[
'carnes',
'salsas',
'marinados'
],


roles:[
'umami',
'profundidad',
'acidez'
],


combinaCon:[
'carne',
'tomate',
'limon',
'ajo'
],


sustitutos:[
'salsa soya'
],


sustitutosEconomicos:[
'soya + vinagre'
],


perfilSabor:{
...SABOR_BASE,

dulce:2,
acido:4,
salado:7,
amargo:1,
umami:10,
picante:1,

ahumado:2,
graso:0,
fresco:0,
aromatico:8
},


sabores:[
'umami',
'fermentado',
'intenso'
],


texturas:[
'liquida'
],


temporada:[
'todo el año'
],


conservacion:
'lugar fresco',


recetasCompatibles:[
'carne asada',
'marinados',
'salsas para carne'
]

},
{
id:'salsa_teriyaki',

nombre:'Salsa teriyaki',

aliases:[
'teriyaki',
'salsa japonesa dulce'
],


precioUnitario:150,


unidad:'litro',


precio:{
minimo:100,
promedio:150,
maximo:250,
moneda:'MXN',
actualizado:'2026-08'
},


categoria:'condimentos',


subcategoria:'salsas_condimentos',


basico:false,


tags:[
'asiatico',
'dulce',
'umami'
],


cocinas:[
'japonesa',
'asiatica'
],


tecnicas:[
'macera',
'glasear',
'salsear'
],


nivel:'basico',


familias:[
'salsas'
],


usos:[
'pollo',
'carne',
'vegetales',
'wok'
],


roles:[
'umami',
'dulzor',
'brillo'
],


combinaCon:[
'pollo',
'soya',
'jengibre',
'arroz'
],


sustitutos:[
'salsa soya + miel'
],


sustitutosEconomicos:[
'soya + azúcar'
],


perfilSabor:{
...SABOR_BASE,

dulce:8,
acido:2,
salado:6,
amargo:0,
umami:8,
picante:1,

ahumado:1,
graso:0,
fresco:1,
aromatico:6
},


sabores:[
'dulce',
'umami',
'soya'
],


texturas:[
'liquida',
'espesa'
],


temporada:[
'todo el año'
],


conservacion:
'refrigerado',


recetasCompatibles:[
'pollo teriyaki',
'wok de verduras',
'arroz asiatico'
]

},
{
id:'salsa_pescado',

nombre:'Salsa de pescado',

aliases:[
'fish sauce',
'nam pla'
],


precioUnitario:250,


unidad:'litro',


precio:{
minimo:180,
promedio:250,
maximo:450,
moneda:'MXN',
actualizado:'2026-08'
},


categoria:'condimentos',


subcategoria:'salsas_condimentos',


basico:false,


tags:[
'umami',
'fermentado',
'asiatico'
],


cocinas:[
'tailandesa',
'vietnamita',
'asiatica'
],


tecnicas:[
'sazonar',
'mariar'
],


nivel:'intermedio',


familias:[
'salsas',
'fermentados'
],


usos:[
'sopas',
'wok',
'salsas'
],


roles:[
'umami',
'sal',
'profundidad'
],


combinaCon:[
'limon',
'chile',
'ajo',
'arroz'
],


sustitutos:[
'salsa soya'
],


sustitutosEconomicos:[
'soya'
],


perfilSabor:{
...SABOR_BASE,

dulce:0,
acido:1,
salado:10,
amargo:0,
umami:10,
picante:0,

ahumado:1,
graso:0,
fresco:0,
aromatico:7
},


sabores:[
'umami',
'fermentado',
'salado'
],


texturas:[
'liquida'
],


temporada:[
'todo el año'
],


conservacion:
'lugar fresco',


recetasCompatibles:[
'pad thai',
'sopas asiaticas',
'wok'
]

},
{
id:'adobo',

nombre:'Adobo',

aliases:[
'adobo rojo',
'pasta de adobo',
'salsa adobo'
],


precioUnitario:180,


unidad:'kg',


precio:{
minimo:100,
promedio:180,
maximo:300,
moneda:'MXN',
actualizado:'2026-08'
},


categoria:'condimentos',


subcategoria:'salsas_condimentos',


basico:true,


tags:[
'mexicano',
'chile',
'profundo',
'marinado'
],


cocinas:[
'mexicana',
'latinoamericana'
],


tecnicas:[
'adobar',
'macerear',
'mariar',
'sazonar'
],


nivel:'basico',


familias:[
'chiles',
'salsas',
'especias'
],


usos:[
'carnes',
'pollo',
'tacos',
'guisos'
],


roles:[
'identidad',
'picante',
'aroma',
'umami'
],


combinaCon:[
'pollo',
'cerdo',
'carne',
'ajo',
'vinagre'
],


sustitutos:[
'chile en polvo',
'sazonador mexicano'
],


sustitutosEconomicos:[
'chile seco',
'paprika'
],


perfilSabor:{
...SABOR_BASE,

dulce:2,
acido:3,
salado:3,
amargo:1,
umami:5,
picante:7,

ahumado:5,
graso:1,
fresco:2,
aromatico:9
},


sabores:[
'picante',
'ahumado',
'terroso'
],


texturas:[
'pasta',
'espesa'
],


temporada:[
'todo el año'
],


conservacion:
'refrigerado',


recetasCompatibles:[
'tacos al pastor',
'pollo adobado',
'carne enchilada',
'guisos mexicanos'
]

},
{
id:'tahini',

nombre:'Tahini',

aliases:[
'tehini',
'pasta de ajonjoli',
'sesame paste'
],

precioUnitario:220,

unidad:'kg',

precio:{
minimo:150,
promedio:220,
maximo:350,
moneda:'MXN',
actualizado:'2026-08'
},

categoria:'despensa',

subcategoria:'pastas_semillas',

basico:false,

tags:[
'mediterraneo',
'cremoso',
'salsas',
'umami'
],

cocinas:[
'arabe',
'mediterranea',
'internacional'
],

tecnicas:[
'mezclar',
'emulsionar',
'salsa'
],

nivel:'intermedio',

familias:[
'semillas',
'salsas'
],

usos:[
'hummus',
'aderezos',
'salsas',
'untables'
],

roles:[
'grasa',
'aroma',
'cremosidad'
],

combinaCon:[
'garbanzo',
'limon',
'ajo',
'verduras'
],

sustitutos:[
'mantequilla de cacahuate'
],

sustitutosEconomicos:[
'cacahuate molido'
],

perfilSabor:{
...SABOR_BASE,

dulce:1,
acido:0,
salado:1,
amargo:2,
umami:3,
picante:0,

ahumado:1,
graso:9,
fresco:0,
aromatico:8
},

sabores:[
'nuez',
'ajonjoli',
'tostado'
],

texturas:[
'cremosa',
'espesa'
],

temporada:[
'todo_el_año'
],

conservacion:
'lugar fresco',

recetasCompatibles:[
'hummus',
'salsa tahini',
'bowls mediterraneos'
]

},
{
id:'pasta_curry',

nombre:'Pasta curry',

aliases:[
'curry en pasta',
'curry paste'
],

precioUnitario:250,

unidad:'kg',

precio:{
minimo:180,
promedio:250,
maximo:450,
moneda:'MXN',
actualizado:'2026-08'
},

categoria:'despensa',

subcategoria:'salsas_especias',

basico:false,

tags:[
'asiatico',
'especias',
'intenso'
],

cocinas:[
'tailandesa',
'india',
'asiatica'
],

tecnicas:[
'guisar',
'saltear',
'infusionar'
],

nivel:'intermedio',

familias:[
'especias',
'salsas'
],

usos:[
'currys',
'guisos',
'salsas'
],

roles:[
'aroma',
'color',
'profundidad'
],

combinaCon:[
'leche coco',
'pollo',
'vegetales',
'arroz'
],

sustitutos:[
'curry polvo'
],

sustitutosEconomicos:[
'mezcla de especias'
],

perfilSabor:{
...SABOR_BASE,

dulce:2,
acido:2,
salado:3,
amargo:2,
umami:5,
picante:7,

ahumado:2,
graso:3,
fresco:2,
aromatico:10
},

sabores:[
'especiado',
'picante',
'herbal'
],

texturas:[
'pasta'
],

temporada:[
'todo_el_año'
],

conservacion:
'refrigerado',

recetasCompatibles:[
'curry de pollo',
'curry vegetal',
'arroz especiado'
]

},
{
id:'sriracha',

nombre:'Sriracha',

aliases:[
'salsa sriracha',
'salsa picante tailandesa'
],

precioUnitario:180,

unidad:'litro',

precio:{
minimo:120,
promedio:180,
maximo:300,
moneda:'MXN',
actualizado:'2026-08'
},

categoria:'despensa',

subcategoria:'salsas',

basico:false,

tags:[
'picante',
'asiatico',
'salsa'
],

cocinas:[
'tailandesa',
'asiatica',
'internacional'
],

tecnicas:[
'terminar',
'sazonar'
],

nivel:'basico',

familias:[
'salsas'
],

usos:[
'tacos',
'wok',
'sandwiches'
],

roles:[
'picante',
'acidez',
'dulzor'
],

combinaCon:[
'pollo',
'mariscos',
'arroz',
'huevo'
],

sustitutos:[
'salsa picante'
],

sustitutosEconomicos:[
'chile fresco'
],

perfilSabor:{
...SABOR_BASE,

dulce:5,
acido:5,
salado:4,
amargo:0,
umami:3,
picante:9,

ahumado:1,
graso:0,
fresco:3,
aromatico:6
},

sabores:[
'picante',
'dulce',
'acido'
],

texturas:[
'espesa'
],

temporada:[
'todo_el_año'
],

conservacion:
'lugar fresco',

recetasCompatibles:[
'wok picante',
'alitas',
'salsas'
]

},
];