import type { Receta } from '@/types/receta';

export const ARROZ_JARDINERA: Receta = {
  id: 'arroz-jardinera',
  titulo: 'Arroz a la jardinera',
  imagen: require('../../../assets/images/recetas/veganas/arroz-jardinera.webp'),
  descripcion: 'Un clásico de la cocina casera que se adapta a cualquier dieta. Arroz con verduras salteadas, sin lácteos y sin gluten.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'sofrito de arroz y cocción por absorción',
  categoria: 'comida',
  rolCulinario: 'acompanamiento',
  porciones: 4,
  tiempoMinutos: 25,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['cocción de arroz', 'sofrito de verduras', 'platos veganos'],
  ingredientes: [
    { id: 'arroz_blanco', cantidad: 0.300, unidad: 'kg' },
    { id: 'zanahoria', cantidad: 1, unidad: 'pieza' },
    { id: 'calabacita', cantidad: 1, unidad: 'pieza' },
    { id: 'elote', cantidad: 0.100, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 0.050, unidad: 'kg' },
    { id: 'ajo', cantidad: 1, unidad: 'pieza' },
    { id: 'aceite_vegetal', cantidad: 0.020, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Sofríe las verduras',
      descripcion: 'Pica la zanahoria y la calabacita en cubos. Sofríe en aceite con la cebolla y el ajo por 5 minutos.',
      tiempo: '5 minutos',
    },
    {
      numero: 2,
      titulo: 'Sofríe el arroz',
      descripcion: 'Agrega el arroz lavado y escurrido. Revuelve hasta que los granos estén brillantes.',
      tiempo: '3 minutos',
      porQue: 'Sofreír el arroz sella el almidón y evita que se pegue.',
      nivelImportancia: 'clave',
    },
    {
      numero: 3,
      titulo: 'Agrega agua y cuece',
      descripcion: 'Agrega 2 tazas de agua caliente y el elote. Tapa y cocina a fuego bajo por 15 minutos.',
      tiempo: '15 minutos',
    },
    {
      numero: 4,
      titulo: 'Deja reposar y sirve',
      descripcion: 'Apaga el fuego y deja reposar 5 minutos. Separa con un tenedor y sirve.',
      tiempo: '5 minutos',
      chefPregunta: '¿Por qué es importante lavar el arroz antes de cocinarlo?',
      respuestaEsperada: 'Para quitar el exceso de almidón y que quede más suelto.',
    }
  ],
  tip: 'Puedes agregar chícharos o granos de soya para más proteína.',
  ahorro: 'Rinde para toda la familia con ingredientes muy económicos.',
  errorComun: 'Mover el arroz constantemente y que se haga pastoso.',
  popularidad: 88,
  tags: ['vegano', 'vegetariano', 'sin_gluten', 'sin_lacteos', 'arroz', 'economico'],
  tipoComida: 'barata',
  historiaChef: 'El arroz a la jardinera es un plato clásico de la cocina mexicana, ideal para acompañar cualquier comida o comerlo solo.',
  trucoChef: 'Un toque de perejil picado al final le da color y frescura.',
  sustituciones: [
    { falta: 'arroz_blanco', reemplazo: 'arroz integral (necesita más agua)' }
  ],
  chefInicio: 'Hoy vamos a hacer un arroz que no extraña la carne ni el queso.',
  chefFinal: '¡Perfecto! Tienes un arroz suelto, lleno de verduras y 100% vegano.',
  señalesExito: {
    vista: 'Arroz blanco con cubos de zanahoria, calabacita y elote.',
    olor: 'Aroma a ajo y verduras salteadas.',
    textura: 'Arroz suelto y verduras firmes.',
  },
  rescates: [
    { problema: 'El arroz quedó crudo', solucion: 'Agrega un poco más de agua caliente y tapa por 5 minutos más.' }
  ]
};