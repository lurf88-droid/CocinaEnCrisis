import type { Receta } from '@/types/receta';

export const ALITAS_BUFFALO: Receta = {
  id: 'alitas-buffalo',
  titulo: 'Alitas Buffalo',
  imagen: require('../../../assets/images/recetas/snacks/alitas-buffalo.webp'),
  descripcion: 'El clásico picante de los bares. Alitas crujientes bañadas en salsa buffalo, con el equilibrio perfecto de mantequilla y chile.',
  cocina: 'americana',
  tecnicaPrincipal: 'fritura y glaseado picante',
  categoria: 'snack',
  
  porciones: 4,
  tiempoMinutos: 35,
  dificultad: 'media',
  nivelChef: 2,
  aprendizajes: ['salsa buffalo casera', 'nivel de picante'],
  ingredientes: [
    { id: 'alitas_pollo', cantidad: 1.000, unidad: 'kg' },
    { id: 'harina', cantidad: 0.100, unidad: 'kg' },
    { id: 'salsa_buffalo', cantidad: 0.200, unidad: 'litro' },
    { id: 'mantequilla', cantidad: 0.050, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.500, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
    { id: 'pimienta', cantidad: 0.002, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara las alitas', descripcion: 'Seca y sazona las alitas con sal y pimienta. Pasa por harina.', tiempo: '10 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Fríe', descripcion: 'Fríe a 180°C por 10-12 minutos hasta dorar. Escurre en papel.', tiempo: '15 minutos', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Salsa Buffalo', descripcion: 'Derrite la mantequilla y mezcla con la salsa buffalo caliente.', tiempo: '3 minutos', porQue: 'La mantequilla suaviza el picante y da brillo a las alitas.', señalCorrecta: 'Salsa roja brillante y emulsionada.', nivelImportancia: 'clave' },
    { numero: 4, titulo: 'Mezcla y sirve', descripcion: 'Baña las alitas en la salsa y sirve con aderezo blue cheese o ranch.', tiempo: '5 minutos' },
  ],
  tip: 'Si no tienes salsa buffalo, mezcla salsa picante (Valentina o Tabasco) con mantequilla derretida.',
  ahorro: 'Rinde para 4 personas por menos de $120 MXN.',
  errorComun: 'Usar salsa fría; debe estar caliente para emulsionar con la mantequilla.',
  popularidad: 95,
  tags: ['snack', 'botana', 'alitas', 'picante', 'bar'],
 
  historiaChef: 'El Buffalo Wing nació en 1964 en el Anchor Bar de Buffalo, NY. La salsa original es una mezcla de salsa picante y mantequilla.',
  trucoChef: 'Un toque de miel en la salsa equilibra el picante.',
  sustituciones: [{ falta: 'salsa_buffalo', reemplazo: 'salsa picante + mantequilla + un toque de vinagre' }],
  chefInicio: 'Hoy preparamos las alitas Buffalo, el rey del picante en los bares.',
  chefFinal: '¡Picantes, brillantes y adictivas!',
  señalesExito: { vista: 'Alitas rojas brillantes por la salsa.', olor: 'Aroma a chile y mantequilla.', textura: 'Crujientes con salsa espesa.' },
  rescates: [
    { problema: 'Muy picantes', solucion: 'Agrega más mantequilla a la salsa.' },
    { problema: 'Sin brillo', solucion: 'La salsa se cortó; recalienta suavemente y emulsiona de nuevo.' },
  ]
};
