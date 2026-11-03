import type { Receta } from '@/types/receta';

export const SOPA_LENTEJAS: Receta = {
  id: 'sopa-lentejas',
  titulo: 'Sopa de lentejas con verduras',
  imagen: require('../../../assets/images/recetas/veganas/sopa-lentejas.webp'),
  descripcion: 'Un plato reconfortante y lleno de proteína vegetal. Aprende a hacer una sopa espesa sin necesidad de crema ni caldos de origen animal.',
  cocina: 'mediterranea',
  tecnicaPrincipal: 'cocción de legumbres y sofrito de verduras',
  categoria: 'cena',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 35,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['cocción de legumbres', 'sofrito de verduras', 'sopas veganas'],
  ingredientes: [
    { id: 'lentejas', cantidad: 0.250, unidad: 'kg' },
    { id: 'zanahoria', cantidad: 2, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 0.100, unidad: 'kg' },
    { id: 'ajo', cantidad: 2, unidad: 'pieza' },
    { id: 'jitomate', cantidad: 0.200, unidad: 'kg' },
    { id: 'agua', cantidad: 1.500, unidad: 'litro' },
    { id: 'aceite_vegetal', cantidad: 0.020, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Haz el sofrito',
      descripcion: 'Pica la cebolla, el ajo y la zanahoria. Sofríe en aceite por 5 minutos hasta que la cebolla esté transparente.',
      tiempo: '5 minutos',
      nivelImportancia: 'clave',
    },
    {
      numero: 2,
      titulo: 'Agrega el jitomate',
      descripcion: 'Pica el jitomate y agrégalo al sartén. Cocina 3 minutos más.',
      tiempo: '3 minutos',
    },
    {
      numero: 3,
      titulo: 'Cuece las lentejas',
      descripcion: 'Agrega las lentejas lavadas y el agua. Hierve a fuego medio por 25 minutos hasta que estén suaves.',
      tiempo: '25 minutos',
      porQue: 'La cocción lenta permite que las lentejas se ablanden sin deshacerse.',
      nivelImportancia: 'critico',
      señalCorrecta: 'Lentejas suaves y sopa espesa.',
    },
    {
      numero: 4,
      titulo: 'Sazona y sirve',
      descripcion: 'Agrega sal al gusto. Sirve caliente con un chorrito de limón.',
      tiempo: '2 minutos',
      chefPregunta: '¿Por qué las lentejas son tan importantes en la dieta vegana?',
      respuestaEsperada: 'Porque son una excelente fuente de hierro y proteína vegetal.',
    }
  ],
  tip: 'Agrega un puñado de espinaca al final para darle más color y nutrientes.',
  ahorro: 'Rinde muchísimo y es una de las comidas más económicas.',
  errorComun: 'Salar el agua antes de que las lentejas estén suaves (las endurece).',
  popularidad: 88,
  tags: ['vegano', 'vegetariano', 'sin_gluten', 'sin_lacteos', 'sopa', 'economica'],
  tipoComida: 'barata',
  historiaChef: 'Las sopas de legumbres son un pilar de la dieta mediterránea y de la cocina de aprovechamiento en todo el mundo.',
  trucoChef: 'Un toque de comino o pimentón ahumado le da un sabor increíble.',
  sustituciones: [
    { falta: 'lentejas', reemplazo: 'garbanzos o frijoles' }
  ],
  chefInicio: 'Hoy vamos a hacer una sopa que alimenta de verdad. Sin nada de origen animal.',
  chefFinal: '¡Perfecto! Tienes una sopa espesa, llena de proteína y 100% vegana.',
  señalesExito: {
    vista: 'Sopa espesa de color marrón rojizo con trozos de zanahoria.',
    olor: 'Aroma a ajo, comino y lentejas cocidas.',
    textura: 'Cremosa y llena de sabor.',
  },
  rescates: [
    { problema: 'Quedó muy espesa', solucion: 'Agrega un poco más de agua caliente.' }
  ]
};