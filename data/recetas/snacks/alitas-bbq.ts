import type { Receta } from '@/types/receta';

export const ALITAS_BBQ: Receta = {
  id: 'alitas-bbq',
  titulo: 'Alitas a la BBQ',
  imagen: require('../../../assets/images/recetas/snacks/alitas-bbq.webp'),
  descripcion: 'Alitas de pollo crujientes bañadas en salsa BBQ dulce y ahumada. El snack perfecto para compartir y ver el partido.',
  cocina: 'americana',
  tecnicaPrincipal: 'fritura y glaseado',
  categoria: 'snack',

  porciones: 4,
  tiempoMinutos: 35,
  dificultad: 'media',
  nivelChef: 2,
  aprendizajes: ['fritura de alitas', 'glaseado con salsa BBQ'],
  ingredientes: [
    { id: 'alitas_pollo', cantidad: 1.000, unidad: 'kg' },
    { id: 'harina', cantidad: 0.100, unidad: 'kg' },
    { id: 'salsa_bbq', cantidad: 0.200, unidad: 'litro' },
    { id: 'mantequilla', cantidad: 0.030, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.500, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
    { id: 'pimienta', cantidad: 0.002, unidad: 'kg' },
   { id: 'ajo', cantidad: 0.010, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara las alitas', descripcion: 'Lava y seca las alitas. Sazona con sal, pimienta y ajo en polvo. Pasa por harina y sacude el exceso.', tiempo: '10 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Fríe', descripcion: 'Calienta el aceite a 180°C y fríe las alitas por tandas durante 10-12 minutos hasta que estén doradas y crujientes.', tiempo: '15 minutos', porQue: 'Freír en tandas mantiene la temperatura del aceite y logra un exterior crujiente.', señalCorrecta: 'Alitas doradas, jugosas por dentro.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Glasea', descripcion: 'Derrite la mantequilla, agrega la salsa BBQ y calienta. Baña las alitas en la salsa caliente.', tiempo: '5 minutos', señalCorrecta: 'Alitas cubiertas uniformemente de salsa.', nivelImportancia: 'clave' },
    { numero: 4, titulo: 'Sirve', descripcion: 'Sirve con aderezo ranch, apio y zanahoria en bastones.', tiempo: '5 minutos' },
  ],
  tip: 'Para alitas extra crujientes, fríelas dos veces: una a 160°C por 8 min y otra a 190°C por 4 min.',
  ahorro: 'Rinde para 4 personas por menos de $120 MXN.',
  errorComun: 'No secar las alitas antes de freír; el agua hace que salte el aceite.',
  popularidad: 96,
  tags: ['snack', 'botana', 'alitas', 'para_compartir', 'bar'],

  historiaChef: 'Las alitas de pollo se popularizaron en Buffalo, NY, en los años 60. Hoy son el snack favorito de bares y reuniones deportivas en todo el mundo.',
  trucoChef: 'Un toque de miel en la salsa BBQ las hace más adictivas.',
  sustituciones: [{ falta: 'salsa_bbq', reemplazo: 'salsa catsup + azúcar morena + humo líquido' }],
  chefInicio: 'Hoy vamos a hacer alitas BBQ, el snack que nunca falla.',
  chefFinal: '¡Crujientes, dulces y ahumadas! El snack perfecto.',
  señalesExito: { vista: 'Alitas marrón oscuro brillante con salsa.', olor: 'Aroma a BBQ y pollo frito.', textura: 'Crujiente por fuera, jugosa por dentro.' },
  rescates: [
    { problema: 'Quedaron muy secas', solucion: 'Fríelas menos tiempo y baña con más salsa.' },
    { problema: 'Salsa muy espesa', solucion: 'Agrega una cucharada de agua a la salsa.' },
  ]
};
