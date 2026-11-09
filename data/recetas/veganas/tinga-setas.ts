import type { Receta } from '@/types/receta';

export const TINGA_SETAS: Receta = {
  id: 'tinga-setas',
  titulo: 'Tinga de setas',
  imagen: require('../../../assets/images/recetas/veganas/tinga-setas.webp'),
  descripcion: 'La tinga poblana en su versión vegana. Las setas deshebradas absorben el adobo de jitomate y chipotle logrando una textura tan carnosa que engaña a cualquier carnívoro.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'deshebrado de setas y adobo de jitomate con chipotle',
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 30,
  dificultad: 'facil',
  nivelChef: 2,
  aprendizajes: ['deshebrar setas', 'adobo con chipotle', 'sustitución de pollo'],
  ingredientes: [
    { id: 'setas', cantidad: 0.500, unidad: 'kg' },
    { id: 'jitomate', cantidad: 0.400, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 0.150, unidad: 'kg' },
    { id: 'ajo', cantidad: 2, unidad: 'pieza' },
   { id: 'chile_chipotle', cantidad: 0.015, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.020, unidad: 'litro' },
    { id: 'oregano', cantidad: 0.005, unidad: 'kg' },
    { id: 'sal', cantidad: 0.003, unidad: 'kg' },
    { id: 'tortilla_maiz', cantidad: 0.300, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Deshebra las setas',
      descripcion: 'Limpia las setas con un paño húmedo y deshébralas con las manos en tiras delgadas siguiendo su fibra natural.',
      tiempo: '8 minutos',
      consejo: 'No las laves bajo el chorro: absorben agua y se hacen gomosas.',
      nivelImportancia: 'clave',
    },
    {
      numero: 2,
      titulo: 'Prepara el adobo',
      descripcion: 'Hierve los jitomates con media cebolla y los ajos por 10 minutos. Licúa con el chipotle y un poco del agua de cocción.',
      tiempo: '10 minutos',
      porQue: 'El chipotle aporta ahumado y picor; el jitomate cocido endulza y da cuerpo al adobo.',
    },
    {
      numero: 3,
      titulo: 'Sofríe la cebolla',
      descripcion: 'En una olla con aceite caliente sofríe el resto de la cebolla en plumas hasta que esté transparente.',
      tiempo: '4 minutos',
    },
    {
      numero: 4,
      titulo: 'Cocina la tinga',
      descripcion: 'Agrega las setas y sofríe 5 minutos. Vierte el adobo y cocina 10 minutos más hasta que espese. Sazona con orégano y sal.',
      tiempo: '15 minutos',
      chefPregunta: '¿Por qué se llama "tinga" este platillo?',
      respuestaEsperada: 'Del náhuatl "tintla" o del verbo "tingar" que significa despedazar, por la textura deshebrada.',
      nivelImportancia: 'critico',
      señalCorrecta: 'Salsa brillante y espesa cubriendo las setas.',
    },
    {
      numero: 5,
      titulo: 'Sirve',
      descripcion: 'Sirve sobre tostadas con aguacate o en tacos con tortillas de maíz.',
      tiempo: '2 minutos',
    }
  ],
  tip: 'Si te sobra tinga, guárdala en refri hasta 4 días y úsala para rellenar tamales.',
  ahorro: 'Las setas cuestan una fracción de lo que cuesta el pollo y rinden el doble al deshebrarse.',
  errorComun: 'Lavar las setas bajo el chorro: se llenan de agua y la tinga queda aguada.',
  popularidad: 89,
  tags: ['vegano', 'vegetariano', 'sin_lacteos', 'mexicano', 'antojito', 'economico'],
  tipoComida: 'barata',
  historiaChef: 'La tinga es originaria de Puebla y tradicionalmente se hace con pollo o res. Las setas son el sustituto vegano más popular porque su fibra imita perfecto la textura deshebrada.',
  trucoChef: 'Un chorrito de salsa de soya intensifica el umami y el ahumado del chipotle.',
  sustituciones: [
    { falta: 'setas', reemplazo: 'jícama rallada o soya texturizada hidratada' }
  ],
  chefInicio: 'Hoy hacemos tinga sin pollo, pero con todo el sabor poblano. Las setas son la nueva carne.',
  chefFinal: '¡Listo! Una tinga que engaña a cualquier carnívoro. Sabor profundo, cero culpa.',
  señalesExito: {
    vista: 'Tiras de setas cubiertas de adobo rojo oscuro.',
    olor: 'Aroma a chipotle y jitomate asado.',
    textura: 'Setas suaves con hilo firme, salsa espesa.',
  },
  rescates: [
    { problema: 'Quedó muy seca', solucion: 'Agrega 2 cucharadas de caldo de verduras y cocina 2 minutos más.' },
    { problema: 'Quedó muy picante', solucion: 'Agrega una zanahoria cocida y licuada: endulza sin perder el ahumado.' }
  ]
};