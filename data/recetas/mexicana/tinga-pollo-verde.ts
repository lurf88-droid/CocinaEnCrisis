// data/recetas/mexicana/tinga-pollo-verde.ts
import type { Receta } from '@/types/receta';

export const TINGA_POLLO_VERDE: Receta = {
  id: 'tinga-pollo-verde',
  titulo: 'Tinga de pollo en salsa verde',
  imagen: require('../../../assets/images/recetas/tinga-pollo-verde.webp'),
  descripcion:
    'Pollo deshebrado guisado en una salsa de jitomate verde, cebolla y chile serrano, con un toque de crema y queso. Una variante de la tinga tradicional que enseña a hacer una salsa verde, a guisar pollo y a servir con tostadas.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'guiso en salsa verde',
  nivelChef: 2,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 6,
  tiempoMinutos: 45,
  dificultad: 'facil',
  ingredientes: [
    { id: 'pollo', cantidad: 0.8, unidad: 'kg' },
    { id: 'tomate_verde', cantidad: 0.5, unidad: 'kg' },
    { id: 'chile_serrano', cantidad: 4, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' },
    { id: 'ajo', cantidad: 3, unidad: 'pieza' },
    { id: 'cilantro', cantidad: 0.05, unidad: 'kg' },
    { id: 'crema', cantidad: 0.1, unidad: 'litro' },
    { id: 'queso_fresco', cantidad: 0.15, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.03, unidad: 'litro' },
    { id: 'sal', cantidad: 0.01, unidad: 'kg' },
    { id: 'tostada_maiz', cantidad: 12, unidad: 'pieza' },
  ],
  aprendizajes: [
    'elaboración de salsa verde',
    'guiso de pollo deshebrado',
    'equilibrio de sabores',
    'servicio con tostadas',
    'cocina tradicional mexicana',
  ],
  tecnicas: ['salsa-verde', 'guiso-tradicional', 'equilibrio-sabores'],
  pasos: [
    {
      numero: 1,
      titulo: 'Cuece y deshebra el pollo',
      descripcion:
        'Cuece el pollo en agua con cebolla, ajo y sal 25 minutos. Retira, deja enfriar y deshebra.',
      tiempo: '30 minutos',
      consejo:
        'Guarda el caldo para ajustar la salsa.',
      porQue:
        'El pollo deshebrado absorbe mejor la salsa.',
      mensajeChef:
        'El pollo se deshebra cuando está tibio, no frío.',
      señalCorrecta:
        'Pollo deshebrado, jugoso, sin huesos.',
      errorEvitar:
        'Cocer en exceso (se seca) o deshebrar frío (se rompe).',
    },
    {
      numero: 2,
      titulo: 'Prepara la salsa verde',
      descripcion:
        'Cuece los tomates verdes y los chiles serranos en agua 10 minutos. Licua con cebolla, ajo y cilantro.',
      tiempo: '15 minutos',
      consejo:
        'Si quieres salsa más suave, retira las venas de los chiles.',
      porQue:
        'La salsa verde es la base del guiso.',
      mensajeChef:
        'La salsa verde se cuece para suavizar el sabor.',
      señalCorrecta:
        'Salsa verde brillante, con aroma a cilantro.',
      errorEvitar:
        'No colar si quieres textura lisa.',
    },
    {
      numero: 3,
      titulo: 'Guisa el pollo',
      descripcion:
        'Sofríe la cebolla en aceite, agrega el pollo deshebrado y la salsa verde. Cocina 10 minutos, agrega la crema y el queso.',
      tiempo: '15 minutos',
      consejo:
        'Agrega la crema al final para que no se corte.',
      porQue:
        'La crema y el queso dan cremosidad y suavizan el picante.',
      mensajeChef:
        'La tinga verde se guisa a fuego medio, sin prisa.',
      señalCorrecta:
        'Pollo cubierto de salsa, cremoso, con aroma a cilantro.',
      errorEvitar:
        'Fuego alto (la crema se corta).',
    },
    {
      numero: 4,
      titulo: 'Sirve',
      descripcion:
        'Sirve sobre tostadas, con queso fresco y aguacate.',
      tiempo: '5 minutos',
      consejo:
        'La tostada debe estar crujiente al momento de servir.',
      porQue:
        'El contraste de texturas es parte del platillo.',
      mensajeChef:
        'La tinga se sirve sobre tostada, no en plato.',
      señalCorrecta:
        'Tostadas crujientes, tinga cremosa.',
      errorEvitar:
        'Servir sobre tostada blanda.',
    },
  ],
  historiaChef:
    'La tinga es originaria de Puebla y Tlaxcala. La versión tradicional es con jitomate rojo, cebolla y chile chipotle. La versión verde es una adaptación que usa tomate verde y chile serrano, y es popular en el centro de México.',
  trucoChef:
    'El pollo debe deshebrarse tibio: si está frío, se rompe; si está caliente, se deshace. La crema se agrega al final, fuera del fuego, para que no se corte.',
  tip:
    'Si quieres tinga más picante, agrega chile serrano adicional o un chile habanero asado.',
  sustituciones: [
    { falta: 'tomate_verde', reemplazo: 'jitomate rojo (salsa roja)' },
    { falta: 'crema', reemplazo: 'yogur natural o crema light' },
    { falta: 'queso_fresco', reemplazo: 'queso panela o queso oaxaca' },
  ],
  chefInicio:
    'Hoy vas a preparar una tinga de pollo en salsa verde: pollo deshebrado guisado en salsa de tomate verde y chile serrano, con crema y queso. Un plato tradicional mexicano que huele a cilantro y a chile.',
  chefFinal:
    'Listo. Tienes una tinga verde cremosa, con pollo tierno y ese sabor fresco del tomate verde. ¡A servir sobre tostadas!',
  erroresComunes: [
    'Cocer el pollo en exceso (se seca)',
    'No colar la salsa (textura irregular)',
    'Agregar la crema antes de tiempo (se corta)',
    'Servir sobre tostada blanda',
  ],
  señalesExito: {
    vista: 'Pollo cubierto de salsa verde, cremoso, con queso fresco.',
    olor: 'Aroma a cilantro, tomate verde y chile serrano.',
    textura: 'Pollo tierno, salsa cremosa, tostada crujiente.',
  },
  rescates: [
    {
      problema: 'El pollo quedó seco',
      solucion:
        'Se coció demasiado. Agrega un poco de caldo de pollo a la salsa para devolver humedad.',
    },
    {
      problema: 'La crema se cortó',
      solucion:
        'Fuego demasiado alto. Retira del fuego, agrega la crema y mezcla suavemente.',
    },
  ],
  tags: ['mexicana', 'tinga', 'pollo', 'salsa-verde', 'tostada'],
  popularidad: 88,
};