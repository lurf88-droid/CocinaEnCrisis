import type { Receta } from '@/types/receta';

export const TACOS_LENTEJAS: Receta = {
  id: 'tacos-lentejas',
  titulo: 'Tacos de lentejas al pastor',
  imagen: require('../../../assets/images/recetas/veganas/tacos-lentejas.webp'),
  descripcion: 'Una versión 100% vegana de los tacos al pastor. Las lentejas absorben el adobo de chile guajillo creando una textura carnosa que engaña a cualquiera.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'adobo de chiles y salteado de legumbres',
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 3,
  tiempoMinutos: 25,
  dificultad: 'media',
  nivelChef: 2,
  aprendizajes: ['adobo vegano', 'textura de legumbres', 'tacos sin carne'],
  ingredientes: [
    { id: 'lentejas', cantidad: 0.200, unidad: 'kg' },
    { id: 'tortilla_maiz', cantidad: 0.300, unidad: 'kg' },
    { id: 'chile_guajillo', cantidad: 3, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 0.100, unidad: 'kg' },
    { id: 'ajo', cantidad: 2, unidad: 'pieza' },
    { id: 'pina', cantidad: 0.100, unidad: 'kg' },
    { id: 'cilantro', cantidad: 0.020, unidad: 'kg' },
    { id: 'limon', cantidad: 2, unidad: 'pieza' },
    { id: 'aceite_vegetal', cantidad: 0.020, unidad: 'litro' },
    { id: 'sal', cantidad: 0.003, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Cuece las lentejas',
      descripcion: 'Lava las lentejas y cuécelas en agua sin sal por 20 minutos hasta que estén suaves. Escurre muy bien.',
      tiempo: '20 minutos',
      consejo: 'No las dejes demasiado tiempo o se harán puré.',
      nivelImportancia: 'clave',
    },
    {
      numero: 2,
      titulo: 'Haz el adobo',
      descripcion: 'Remoja los chiles guajillos en agua caliente por 10 minutos. Licúalos con el ajo, un trozo de cebolla y un poco de agua.',
      tiempo: '10 minutos',
      porQue: 'El chile guajillo le da el color rojo y el sabor ahumado característico del pastor.',
    },
    {
      numero: 3,
      titulo: 'Saltea las lentejas',
      descripcion: 'Calienta aceite en un sartén a fuego alto. Agrega las lentejas y el adobo. Cocina hasta que las lentejas absorban la salsa.',
      tiempo: '5 minutos',
      chefPregunta: '¿Por qué la piña es tan importante en los tacos al pastor?',
      respuestaEsperada: 'Porque su dulzor y acidez equilibran el sabor intenso del adobo y la carne.',
      nivelImportancia: 'critico',
      señalCorrecta: 'Lentejas cubiertas de una salsa roja espesa.',
    },
    {
      numero: 4,
      titulo: 'Arma los tacos',
      descripcion: 'Sirve las lentejas sobre tortillas de maíz. Agrega cebolla picada, cilantro y trocitos de piña. Exprime un limón.',
      tiempo: '3 minutos',
    }
  ],
  tip: 'Puedes hacer el adobo con anticipación y guardarlo en el refri hasta por 5 días.',
  ahorro: 'Las lentejas son la proteína vegetal más económica del súper.',
  errorComun: 'No escurrir bien las lentejas y que el taco se deshaga.',
  popularidad: 92,
  tags: ['vegano', 'vegetariano', 'sin_gluten', 'sin_lacteos', 'mexicano', 'tacos'],
  tipoComida: 'barata',
  historiaChef: 'Los tacos al pastor nacieron en Puebla, pero esta versión vegana con lentejas es una adaptación moderna que busca llevar el sabor mexicano a la cocina plant-based.',
  trucoChef: 'Un chorrito de salsa de soya en el adobo intensifica el sabor umami.',
  sustituciones: [
    { falta: 'lentejas', reemplazo: 'garbanzos machacados o soya texturizada' }
  ],
  chefInicio: 'Hoy vamos a hacer tacos sin carne que saben a pastor. La lenteja es la estrella.',
  chefFinal: '¡Espectacular! Tienes unos tacos llenos de sabor ahumado y 100% veganos.',
  señalesExito: {
    vista: 'Tacos con lentejas rojas, cebolla y cilantro.',
    olor: 'Aroma a chile asado y limón.',
    textura: 'Lentejas suaves con el crujiente de la cebolla.',
  },
  rescates: [
    { problema: 'Quedó muy picante', solucion: 'Agrega más piña o un poco de agua al adobo.' }
  ]
};