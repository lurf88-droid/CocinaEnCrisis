import type { IngredienteCatalogo } from '@/data/catalogo-ingredientes';
import { SABOR_BASE } from '@/types/saborBase';

export const EMPANIZADOS: IngredienteCatalogo[] = [

  // ====================================================
  // 🍞 PAN MOLIDO
  // ====================================================
{
  id: 'palillos',
  nombre: 'Palillos de madera',
  aliases: ['palillos', 'palitos de madera', 'brochetas'],
  precioUnitario: 60,
  unidad: 'kg',
  pesoPorUnidad: 1.5,
  precio: { minimo: 40, promedio: 60, maximo: 100, moneda: 'MXN', actualizado: '2026-08' },
  categoria: 'despensa',
  subcategoria: 'utensilios',
  basico: false,
  tags: ['utensilio', 'desechable', 'fiesta'],
  cocinas: ['internacional'],
  tecnicas: ['ensartar'],
  nivel: 'basico',
  familias: ['utensilios'],
  usos: ['banderillas', 'brochetas', 'botanas', 'parrilla'],
  roles: ['soporte', 'estructura'],
  combinaCon: ['salchicha', 'tocino', 'carne'],
  sustitutos: ['brochetas_metal'],
  sustitutosEconomicos: [],
  perfilSabor: {
    ...SABOR_BASE,
    dulce: 0, acido: 0, salado: 0, amargo: 0, umami: 0, picante: 0,
    ahumado: 0, graso: 0, fresco: 0, aromatico: 0,
  },
  sabores: ['neutro'],
  texturas: ['rigido'],
  temporada: ['todo_el_año'],
  conservacion: 'lugar_seco',
  recetasCompatibles: ['banderillas-salchicha'],
},
  {
    id: 'pan_molido',

    nombre: 'Pan molido',

    aliases: [
      'pan rallado',
      'breadcrumbs',
      'bread crumbs',
    ],

    precioUnitario: 55,

    unidad: 'kg',

    precio: {
      minimo: 35,
      promedio: 55,
      maximo: 90,
      moneda: 'MXN',
      actualizado: '2026-08',
    },

    categoria: 'despensa',

    subcategoria: 'empanizados',

    basico: true,

    tags: [
      'empanizado',
      'textura',
      'cocina_diaria',
    ],

    cocinas: [
      'mexicana',
      'italiana',
      'internacional',
    ],

    tecnicas: [
      'empanizar',
      'gratinar',
    ],

    nivel: 'basico',

    familias: [
      'harinas',
      'panaderia',
      'empanizados',
    ],

    usos: [
      'empanizados',
      'rellenos',
      'gratinar',
    ],

    roles: [
      'textura',
      'cobertura',
    ],

    combinaCon: [
      'huevo',
      'pollo',
      'queso',
      'pescado',
    ],

    sustitutos: [
      'harina_trigo',
      'galleta_molida',
    ],

    sustitutosEconomicos: [
      'avena',
    ],

    perfilSabor: {
      ...SABOR_BASE,

      dulce: 1,
      acido: 0,
      salado: 1,
      amargo: 0,
      umami: 2,
      picante: 0,

      ahumado: 1,
      graso: 1,
      fresco: 0,
      aromatico: 2,
    },

    sabores: [
      'pan_tostado',
    ],

    texturas: [
      'crujiente',
    ],

    temporada: [
      'todo_el_año',
    ],

    conservacion:
      'lugar_seco_y_cerrado',

    recetasCompatibles: [
      'pollo empanizado',
      'croquetas',
      'gratinados',
    ],
  },

];