import type { Receta } from '@/types/receta';

export const BOWL_ARROZ_VERDURAS: Receta = {
  id: 'bowl-arroz-verduras',
  titulo: 'Bowl de arroz con verduras asadas',
  imagen: require('../../../assets/images/recetas/veganas/bowl-arroz-verduras.webp'),
  descripcion: 'Un plato colorido y lleno de nutrientes. Aprende a asar las verduras para caramelizar sus azúcares y a hacer un aderezo de limón y aceite de oliva.',
  cocina: 'internacional',
  tecnicaPrincipal: 'asado de verduras y ensamblaje en capas',
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 2,
  tiempoMinutos: 30,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['asado de verduras', 'aderezo vegano', 'plato balanceado'],
  ingredientes: [
    { id: 'arroz_blanco', cantidad: 0.200, unidad: 'kg' },
    { id: 'calabacita', cantidad: 2, unidad: 'pieza' },
    { id: 'zanahoria', cantidad: 2, unidad: 'pieza' },
    { id: 'jitomate', cantidad: 1, unidad: 'pieza' },
    { id: 'aguacate', cantidad: 1, unidad: 'pieza' },
    { id: 'limon', cantidad: 2, unidad: 'pieza' },
    { id: 'aceite_vegetal', cantidad: 0.030, unidad: 'litro' },
    { id: 'sal', cantidad: 0.003, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Cuece el arroz',
      descripcion: 'Lava el arroz y cuécelo en agua con sal por 15 minutos. Reserva.',
      tiempo: '15 minutos',
    },
    {
      numero: 2,
      titulo: 'Asa las verduras',
      descripcion: 'Corta la calabacita y la zanahoria en rodajas. Ponlas en una bandeja con aceite, sal y pimienta. Hornea a 200°C por 20 minutos.',
      tiempo: '20 minutos',
      porQue: 'El calor del horno carameliza los azúcares naturales de las verduras, intensificando su sabor.',
      mensajeChef: 'Las verduras asadas saben completamente diferente a las hervidas.',
      nivelImportancia: 'critico',
    },
    {
      numero: 3,
      titulo: 'Haz el aderezo',
      descripcion: 'Mezcla el jugo de limón con 2 cucharadas de aceite y una pizca de sal.',
      tiempo: '2 minutos',
    },
    {
      numero: 4,
      titulo: 'Ensambla el bowl',
      descripcion: 'Sirve el arroz, coloca las verduras asadas encima y agrega aguacate en láminas. Baña con el aderezo.',
      tiempo: '3 minutos',
      chefPregunta: '¿Por qué es importante comer proteína vegetal y cereales en el mismo plato?',
      respuestaEsperada: 'Porque los cereales y las legumbres juntos forman una proteína completa similar a la de la carne.',
    }
  ],
  tip: 'Puedes agregar garbanzos o lentejas para hacerlo aún más completo.',
  ahorro: 'Las verduras de temporada son la opción más económica.',
  errorComun: 'No sazonar las verduras antes de asar y que queden sosas.',
  popularidad: 85,
  tags: ['vegano', 'vegetariano', 'sin_gluten', 'sin_lacteos', 'saludable', 'bowl'],
  tipoComida: 'barata',
  historiaChef: 'Los bowls de arroz son una tendencia global que mezcla la cocina asiática con la mediterránea. Perfectos para una comida completa sin carne.',
  trucoChef: 'Un toque de salsa de soya o tamari en el aderezo le da un sabor increíble.',
  sustituciones: [
    { falta: 'arroz_blanco', reemplazo: 'quinoa o arroz integral' }
  ],
  chefInicio: 'Hoy vamos a hacer un plato lleno de color y nutrientes sin nada de origen animal.',
  chefFinal: '¡Excelente! Tienes un bowl balanceado, vegano y delicioso.',
  señalesExito: {
    vista: 'Bowl colorido con arroz blanco, verduras asadas y aguacate.',
    olor: 'Aroma a verduras horneadas y limón.',
    textura: 'Verduras suaves con el cremoso del aguacate.',
  },
  rescates: [
    { problema: 'Las verduras se quemaron', solucion: 'Baja la temperatura del horno y revuélvelas a la mitad del tiempo.' }
  ]
};