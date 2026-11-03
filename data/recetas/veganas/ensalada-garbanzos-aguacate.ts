import type { Receta } from '@/types/receta';

export const ENSALADA_GARBANZOS_AGUACATE: Receta = {
  id: 'ensalada-garbanzos-aguacate',
  titulo: 'Ensalada de garbanzos y aguacate',
  imagen: require('../../../assets/images/recetas/veganas/ensalada-garbanzos-aguacate.webp'),
  descripcion: 'Una ensalada fresca, llena de proteína y grasas saludables. Sin lácteos, sin gluten y lista en 10 minutos.',
  cocina: 'mediterranea',
  tecnicaPrincipal: 'ensamblaje en frío y maceración de cebolla',
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 2,
  tiempoMinutos: 10,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['ensaladas veganas', 'maceración en limón', 'balance de texturas'],
  ingredientes: [
    { id: 'garbanzos', cantidad: 0.400, unidad: 'kg' },
    { id: 'aguacate', cantidad: 1, unidad: 'pieza' },
    { id: 'jitomate', cantidad: 2, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 0.050, unidad: 'kg' },
    { id: 'cilantro', cantidad: 0.020, unidad: 'kg' },
    { id: 'limon', cantidad: 2, unidad: 'pieza' },
    { id: 'aceite_vegetal', cantidad: 0.020, unidad: 'litro' },
    { id: 'sal', cantidad: 0.003, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Lava los garbanzos',
      descripcion: 'Enjuaga los garbanzos de lata con abundante agua fría. Escurre muy bien.',
      tiempo: '2 minutos',
      porQue: 'Enjuagarlos quita el exceso de sodio y el sabor a conserva.',
      nivelImportancia: 'clave',
    },
    {
      numero: 2,
      titulo: 'Macera la cebolla',
      descripcion: 'Pica la cebolla finamente y cúbrela con jugo de limón por 5 minutos.',
      tiempo: '5 minutos',
      consejo: 'Esto quita el sabor fuerte de la cebolla cruda.',
    },
    {
      numero: 3,
      titulo: 'Mezcla todo',
      descripcion: 'En un bowl, mezcla los garbanzos, el jitomate picado, el cilantro y la cebolla macerada.',
      tiempo: '3 minutos',
    },
    {
      numero: 4,
      titulo: 'Termina con aguacate',
      descripcion: 'Agrega el aguacate en cubos justo antes de servir. Sazona con aceite y sal.',
      tiempo: '2 minutos',
      chefPregunta: '¿Por qué el aguacate se pone negro?',
      respuestaEsperada: 'Porque se oxida al contacto con el aire. El limón ayuda a retrasar este proceso.',
    }
  ],
  tip: 'Añade un toque de comino o pimentón para darle más sabor.',
  ahorro: 'Los garbanzos de lata son la proteína más barata del súper.',
  errorComun: 'No enjuagar los garbanzos y que la ensalada sepa a lata.',
  popularidad: 90,
  tags: ['vegano', 'vegetariano', 'sin_gluten', 'sin_lacteos', 'ensalada', 'rapido'],
  tipoComida: 'barata',
  historiaChef: 'Los garbanzos son un pilar de la cocina mediterránea y de la dieta vegana por su alto contenido de proteína y fibra.',
  trucoChef: 'Un chorrito de vinagre de manzana le da un toque ácido increíble.',
  sustituciones: [
    { falta: 'garbanzos', reemplazo: 'frijoles blancos o lentejas cocidas' }
  ],
  chefInicio: 'Hoy vamos a preparar una ensalada vegana en menos de 10 minutos.',
  chefFinal: '¡Excelente! Tienes una ensalada llena de proteína y sabor, sin lácteos ni gluten.',
  señalesExito: {
    vista: 'Garbanzos dorados con trozos de jitomate y aguacate verde.',
    olor: 'Aroma a limón y cilantro fresco.',
    textura: 'Garbanzos firmes y aguacate cremoso.',
  },
  rescates: [
    { problema: 'Quedó muy ácida', solucion: 'Agrega más aguacate o un poco de aceite para equilibrar.' }
  ]
};