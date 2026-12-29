import type { IngredienteCatalogo } from '@/data/catalogo-ingredientes';
import { SABOR_BASE } from '@/types/saborBase';

export const VINOS: IngredienteCatalogo[] = [
{
  id: 'hielo',
  nombre: 'Hielo',
  aliases: ['hielo en cubos', 'hielo picado', 'cubos de hielo'],
  precioUnitario: 10,
  unidad: 'kg',
  precio: { minimo: 5, promedio: 10, maximo: 20, moneda: 'MXN', actualizado: '2026-08' },
  categoria: 'bebidas',
  subcategoria: 'hielo',
  basico: true,
  tags: ['frio', 'basico', 'bebida'],
  cocinas: ['internacional'],
  tecnicas: ['congelar'],
  nivel: 'basico',
  familias: ['agua', 'basicos'],
  usos: ['bebidas', 'licuados', 'cocteles', 'postres'],
  roles: ['temperatura', 'textura'],
  combinaCon: ['agua', 'limon', 'refresco', 'licuado'],
  sustitutos: ['agua_fria'],
  sustitutosEconomicos: ['agua_fria'],
  perfilSabor: {
    ...SABOR_BASE,
    dulce: 0, acido: 0, salado: 0, amargo: 0, umami: 0, picante: 0,
    ahumado: 0, graso: 0, fresco: 10, aromatico: 0,
  },
  sabores: ['neutro', 'frio'],
  texturas: ['solido', 'cristalino'],
  temporada: ['todo_el_año'],
  conservacion: 'congelador',
  recetasCompatibles: [],
},
{
  id: 'cocacola',
  nombre: 'Coca-Cola',
  aliases: ['coca cola', 'refresco de cola', 'coca', 'coke'],
  precioUnitario: 20,
  unidad: 'litro',
  precio: { minimo: 15, promedio: 20, maximo: 28, moneda: 'MXN', actualizado: '2026-12' },
  categoria: 'bebidas',
  subcategoria: 'refrescos',
  basico: false,
  tags: ['bebida', 'refresco', 'michoacan'],
  cocinas: ['mexicana'],
  tecnicas: ['coccion-lenta'],
  nivel: 'basico',
  familias: ['bebidas'],
  usos: ['carnitas', 'cocteles'],
  roles: ['liquido', 'dulzor'],
  combinaCon: ['cerdo', 'carne'],
  sustitutos: ['refresco de cola', 'piloncillo disuelto'],
  sustitutosEconomicos: ['agua con piloncillo'],
  perfilSabor: { dulce: 10, acido: 1, salado: 0, amargo: 0, umami: 0, picante: 0, ahumado: 0, graso: 0, fresco: 2, aromatico: 1 },
  sabores: ['dulce', 'caramelo'],
  texturas: ['liquida'],
  temporada: ['todo_el_ano'],
  conservacion: 'no_refrigerado',
  recetasCompatibles: ['carnitas-michoacanas'],
},
 // ====================================================
  // 🥃 PASTIS (LICOR DE ANÍS)
  // ====================================================
  {
    id: 'pastis',
    nombre: 'Pastis (licor de anís)',
    aliases: ['pastis', 'licor de anis', 'anis', 'pernod', 'ricard', 'absenta suave'],
    precioUnitario: 400,
    unidad: 'litro',
    precio: { minimo: 320, promedio: 400, maximo: 520, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'bebidas',
    subcategoria: 'licores',
    basico: false,
    tags: ['licor', 'anis', 'frances', 'aromatico', 'mediterraneo'],
    cocinas: ['francesa', 'mediterranea'],
    tecnicas: ['flambear', 'infusionar', 'desglasar', 'sazonar'],
    nivel: 'intermedio',
    familias: ['licores', 'alcoholes', 'aromaticos'],
    usos: ['bouillabaisse', 'mariscos', 'salsas', 'flambeados'],
    roles: ['aroma', 'acidez', 'identidad'],
    combinaCon: ['azafran', 'robalo', 'mejillones', 'jitomate', 'vino_blanco'],
    sustitutos: ['vino_blanco', 'anis_estrellado'],
    sustitutosEconomicos: ['vino_blanco'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 3, acido: 1, salado: 0, amargo: 2, umami: 0, picante: 1,
      ahumado: 0, graso: 0, fresco: 2, aromatico: 10,
    },
    sabores: ['aromatico', 'anisado', 'dulce', 'licoroso'],
    texturas: ['liquida'],
    temporada: ['todo_el_año'],
    conservacion: 'lugar_fresco_y_oscuro',
    recetasCompatibles: ['bouillabaisse', 'moules mariniere', 'flambeados'],
  },
    {
    id: 'agua',
    nombre: 'Agua',
    aliases: ['agua potable', 'agua natural', 'agua purificada', 'agua de la llave', 'agua simple'],
    precioUnitario: 0.01, // 👈 Le ponemos un valor mínimo para que pase la validación
    unidad: 'litro',
    categoria: 'bebidas',
    subcategoria: 'agua',
    basico: true,
    tags: ['bebida', 'asumible', 'gratis'],
    cocinas: ['mexicana', 'internacional'],
    tecnicas: ['hervir', 'infusionar', 'mezclar'],
    nivel: 'basico',
    familias: ['bebidas'],
    usos: ['cocinar', 'beber', 'infusiones'],
    roles: ['base', 'hidratacion'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 0,
      acido: 0,
      salado: 0,
      amargo: 0,
      umami: 0,
      picante: 0,
      ahumado: 0,
      graso: 0,
      fresco: 10,
      aromatico: 0,
    },
    conservacion: 'ambiente',
  },
   {
    id: 'agua_de_coco',
    nombre: 'Agua de coco',
    aliases: ['coconut water'],
    precioUnitario: 25, unidad: 'litro',
    categoria: 'bebidas', subcategoria: 'naturales', basico: false,
    tags: ['hidratante', 'tropical'],
    cocinas: ['tropical'],
    tecnicas: ['mezclar'],
    nivel: 'basico',
    familias: ['bebidas'],
    usos: ['bebidas', 'cocteles'],
    roles: ['base'],
    combinaCon: ['limon', 'pina'],
    perfilSabor: { ...SABOR_BASE, dulce: 6, acido: 1, salado: 0, amargo: 0, umami: 0, picante: 0, ahumado: 0, graso: 0, fresco: 10, aromatico: 4 },
  },
{
 id:'vino_tinto',

 nombre:'Vino tinto',

 aliases:[
  'vino tinto',
  'vino rojo'
 ],

 precioUnitario:220,

 unidad:'botella',

 categoria:'bebidas',

 subcategoria:'cocina',

 tags:[
  'carnes',
  'salsas'
 ],

 cocinas:[
  'francesa',
  'italiana'
 ],

 tecnicas:[
  'reduccion',
  'marinado'
 ],

 nivel:'chef',

 perfilSabor:{
  ...SABOR_BASE,

  dulce:3,
  acido:6,
  salado:0,
  amargo:4,
  umami:2,
  picante:0,

  ahumado:2,
  graso:0,
  fresco:3,
  aromatico:8
 }

},

{
 id:'vino_blanco',

 nombre:'Vino blanco',

 aliases:[
  'vino blanco',
 ],

  precioUnitario: 107,
  
unidad: 'litro',

  

 categoria:'bebidas',

 subcategoria:'cocina',

 tags:[
  'chef',
  'francesa',
  'italiana'
 ],

 cocinas:[
  'francesa',
  'italiana',
  'mediterranea'
 ],

 tecnicas:[
  'reduccion',
  'salsa'
 ],

 nivel:'chef',

 perfilSabor:{
  ...SABOR_BASE,

  dulce:3,
  acido:7,
  salado:0,
  amargo:2,
  umami:1,
  picante:0,

  ahumado:0,
  graso:0,
  fresco:6,
  aromatico:8
 }

},

// ====================================================
// 🍷 VINO ROSADO
// ====================================================

{
 id:'vino_rosado',

 nombre:'Vino rosado',

 aliases:[
  'vino rosado',
  'rose',
  'rosé'
 ],

 precioUnitario:190,

 unidad:'botella',

 categoria:'bebidas',

 subcategoria:'cocina',

 tags:[
  'salsas',
  'mariscos',
  'ligero'
 ],

 cocinas:[
  'francesa',
  'mediterranea',
  'internacional'
 ],

 tecnicas:[
  'reduccion',
  'marinado',
  'salsa'
 ],

 nivel:'intermedio',

 perfilSabor:{
  ...SABOR_BASE,

  dulce:4,
  acido:6,
  salado:0,
  amargo:1,
  umami:1,
  picante:0,

  ahumado:0,
  graso:0,
  fresco:7,
  aromatico:7
 }

},
 // ====================================================
  // 🍊 GRAND MARNIER (LICOR DE NARANJA)
  // ====================================================
  {
    id: 'grand_marnier',
    nombre: 'Grand Marnier (licor de naranja)',
    aliases: ['grand marnier', 'licor de naranja', 'curaçao', 'cointreau', 'orange liqueur', 'triple sec'],
    precioUnitario: 550,
    unidad: 'litro',
    precio: { minimo: 420, promedio: 550, maximo: 750, moneda: 'MXN', actualizado: '2026-08' },
    categoria: 'bebidas',
    subcategoria: 'licores',
    basico: false,
    tags: ['licor', 'naranja', 'frances', 'premium', 'aromatico'],
    cocinas: ['francesa', 'mediterranea'],
    tecnicas: ['flambear', 'desglasar', 'infusionar', 'terminar'],
    nivel: 'intermedio',
    familias: ['licores', 'alcoholes', 'citricos'],
    usos: ['canard a l orange', 'crepe suzette', 'souffle', 'postres', 'salsas'],
    roles: ['aroma', 'dulzor', 'identidad', 'finalizador'],
    combinaCon: ['naranja', 'pato', 'azucar', 'mantequilla', 'vinagre_vino'],
    sustitutos: ['cointreau', 'triple_sec'],
    sustitutosEconomicos: ['jugo_de_naranja'],
    perfilSabor: {
      ...SABOR_BASE,
      dulce: 6, acido: 2, salado: 0, amargo: 2, umami: 0, picante: 0,
      ahumado: 0, graso: 0, fresco: 3, aromatico: 10,
    },
    sabores: ['dulce', 'citrico', 'aromatico', 'licoroso'],
    texturas: ['liquida'],
    temporada: ['todo_el_año'],
    conservacion: 'lugar_fresco_y_oscuro',
    recetasCompatibles: ['canard a l orange', 'crepe suzette', 'souffle grand marnier'],
  },
// ====================================================
// 🥂 VINO ESPUMOSO SECO
// ====================================================

{
 id:'vino_espumoso_seco',

 nombre:'Vino espumoso seco',

 aliases:[
  'vino espumoso',
  'espumoso seco',
  'vino blanco espumoso'
 ],

 precioUnitario:250,

 unidad:'botella',

 categoria:'bebidas',

 subcategoria:'cocina',

 tags:[
  'gourmet',
  'salsas',
  'mariscos'
 ],

 cocinas:[
  'francesa',
  'italiana',
  'internacional'
 ],

 tecnicas:[
  'reduccion',
  'salsa',
  'desglasar'
 ],

 nivel:'chef',

 perfilSabor:{
  ...SABOR_BASE,

  dulce:2,
  acido:8,
  salado:0,
  amargo:1,
  umami:1,
  picante:0,

  ahumado:0,
  graso:0,
  fresco:9,
  aromatico:7
 }

},

// ====================================================
// 🍷 JEREZ SECO
// ====================================================

{
 id:'jerez_seco',

 nombre:'Jerez seco',

 aliases:[
  'jerez',
  'sherry',
  'dry sherry'
 ],

 precioUnitario:280,

 unidad:'botella',

 categoria:'bebidas',

 subcategoria:'cocina',

 tags:[
  'salsas',
  'gourmet',
  'aromatico'
 ],

 cocinas:[
  'española',
  'francesa',
  'internacional'
 ],

 tecnicas:[
  'reduccion',
  'desglasar',
  'salsa'
 ],

 nivel:'chef',

 perfilSabor:{
  ...SABOR_BASE,

  dulce:2,
  acido:5,
  salado:1,
  amargo:3,
  umami:3,
  picante:0,

  ahumado:2,
  graso:0,
  fresco:2,
  aromatico:9
 }

},

// ====================================================
// 🍷 MARSALA
// ====================================================

{
 id:'marsala',

 nombre:'Vino Marsala',

 aliases:[
  'marsala',
  'vino marsala'
 ],

 precioUnitario:320,

 unidad:'botella',

 categoria:'bebidas',

 subcategoria:'cocina',

 tags:[
  'italiano',
  'salsas',
  'gourmet'
 ],

 cocinas:[
  'italiana',
  'internacional'
 ],

 tecnicas:[
  'reduccion',
  'salsa',
  'desglasar'
 ],

 nivel:'chef',

 perfilSabor:{
  ...SABOR_BASE,

  dulce:7,
  acido:4,
  salado:0,
  amargo:2,
  umami:2,
  picante:0,

  ahumado:2,
  graso:0,
  fresco:2,
  aromatico:9
 }

},

// ====================================================
// 🍸 VERMUT SECO
// ====================================================

{
 id:'vermut_seco',

 nombre:'Vermut seco',

 aliases:[
  'vermut seco',
  'vermuth seco',
  'dry vermouth'
 ],

 precioUnitario:260,

 unidad:'botella',

 categoria:'bebidas',

 subcategoria:'cocina',

 tags:[
  'aromatico',
  'salsas',
  'gourmet'
 ],

 cocinas:[
  'francesa',
  'italiana',
  'internacional'
 ],

 tecnicas:[
  'reduccion',
  'desglasar',
  'salsa'
 ],

 nivel:'chef',

 perfilSabor:{
  ...SABOR_BASE,

  dulce:2,
  acido:5,
  salado:0,
  amargo:5,
  umami:1,
  picante:0,

  ahumado:0,
  graso:0,
  fresco:5,
  aromatico:10
 }

},
// ====================================================
// 🍺 CERVEZA CLARA
// ====================================================

{
  id: 'cerveza_clara',
  nombre: 'Cerveza clara',
  aliases: ['cerveza', 'cerveza rubia', 'cerveza lager', 'chela'],
  precioUnitario: 40,
  unidad: 'litro',
  precio: { minimo: 30, promedio: 40, maximo: 55, moneda: 'MXN', actualizado: '2026-08' },
  categoria: 'bebidas',
  subcategoria: 'alcoholicas',
  basico: false,
  tags: ['cerveza', 'clara', 'lager', 'yucatan', 'tikin-xic', 'cocina'],
  cocinas: ['mexicana', 'yucateca', 'internacional'],
  tecnicas: ['marinar', 'bañar', 'cocer'],
  nivel: 'basico',
  familias: ['bebidas', 'alcoholicas', 'fermentadas'],
  usos: ['tikin-xic', 'cochinita-pibil', 'marinados', 'guisos'],
  roles: ['acido', 'aromatico', 'liquido', 'sabor'],
  combinaCon: ['achiote', 'naranja_agria', 'orégano', 'pescado_mero'],
  sustitutos: ['caldo_pescado', 'agua', 'vino_blanco'],
  sustitutosEconomicos: ['agua'],
  perfilSabor: {
    ...SABOR_BASE,
    dulce: 2, acido: 3, salado: 1, amargo: 3, umami: 2,
    picante: 0, ahumado: 0, graso: 0, fresco: 3, aromatico: 3,
  },
  sabores: ['ligeramente_amargo', 'fermentado', 'fresco'],
  texturas: ['liquida'],
  temporada: ['todo_el_año'],
  conservacion: 'lugar_fresco_seco',
  recetasCompatibles: ['tikin-xic'],
},
];