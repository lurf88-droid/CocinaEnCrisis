import type { Receta } from '@/types/receta';

export const NOPALES_ASADOS_SALSA: Receta = {
  id: 'nopales-asados-salsa',
  titulo: 'Nopales asados con salsa de jitomate',
  imagen: require('../../../assets/images/recetas/veganas/nopales-asados-salsa.webp'),
  descripcion: 'Un clásico mexicano vegano. Los nopales asados pierden su baba y se cubren con una salsa de jitomate asado llena de sabor.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'asado de nopal y licuado de jitomate',
  categoria: 'cena',
  rolCulinario: 'plato_principal',
  porciones: 2,
  tiempoMinutos: 20,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['asado de nopal', 'desbabado natural', 'salsas veganas'],
  ingredientes: [
    { id: 'nopal', cantidad: 0.400, unidad: 'kg' },
    { id: 'jitomate', cantidad: 0.300, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 0.050, unidad: 'kg' },
    { id: 'ajo', cantidad: 1, unidad: 'pieza' },
    { id: 'chile_serrano', cantidad: 1, unidad: 'pieza' },
    { id: 'aceite_vegetal', cantidad: 0.020, unidad: 'litro' },
    { id: 'sal', cantidad: 0.003, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Limpia los nopales',
      descripcion: 'Quita las espinas con un cuchillo y corta los nopales en tiras.',
      tiempo: '4 minutos',
    },
    {
      numero: 2,
      titulo: 'Asa los nopales',
      descripcion: 'Pon los nopales en un comal caliente sin aceite. Cocina hasta que suelten la baba y se doren ligeramente.',
      tiempo: '8 minutos',
      porQue: 'El calor intenso del comal desnaturaliza la baba y le da un sabor ahumado.',
      nivelImportancia: 'critico',
      señalCorrecta: 'Nopales suaves y ligeramente dorados.',
    },
    {
      numero: 3,
      titulo: 'Haz la salsa',
      descripcion: 'Asa el jitomate, la cebolla, el ajo y el chile en el mismo comal. Licúa todo con un poco de agua y sal.',
      tiempo: '5 minutos',
    },
    {
      numero: 4,
      titulo: 'Sirve',
      descripcion: 'Coloca los nopales en un plato y báñalos con la salsa caliente.',
      tiempo: '2 minutos',
      chefPregunta: '¿Por qué los nopales sueltan baba cuando se cocinan?',
      respuestaEsperada: 'Porque contienen mucílago, una sustancia que se libera con el calor.',
    }
  ],
  tip: 'Si quieres un toque extra, agrega un poco de cilantro picado al final.',
  ahorro: 'El nopal es uno de los ingredientes más baratos de México.',
  errorComun: 'No asar los nopales el tiempo suficiente y que queden babosos.',
  popularidad: 85,
  tags: ['vegano', 'vegetariano', 'sin_gluten', 'sin_lacteos', 'mexicano', 'economico'],
  tipoComida: 'barata',
  historiaChef: 'El nopal ha sido un alimento fundamental en México desde la época prehispánica. Esta versión vegana es una de las más tradicionales.',
  trucoChef: 'Si no tienes comal, usa un sartén antiadherente bien caliente.',
  sustituciones: [
    { falta: 'nopal', reemplazo: 'ejotes o calabacitas asadas' }
  ],
  chefInicio: 'Hoy vamos a cocinar un clásico mexicano 100% vegano.',
  chefFinal: '¡Listo! Tienes un plato lleno de tradición y sabor.',
  señalesExito: {
    vista: 'Nopales verdes cubiertos de salsa roja.',
    olor: 'Aroma a nopal asado y jitomate.',
    textura: 'Nopales firmes con salsa espesa.',
  },
  rescates: [
    { problema: 'La salsa quedó muy líquida', solucion: 'Cocínala un poco más en el sartén para que reduzca.' }
  ]
};