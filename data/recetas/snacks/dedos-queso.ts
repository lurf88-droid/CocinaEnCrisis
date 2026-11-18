import type { Receta } from '@/types/receta';

export const DEDOS_QUESO: Receta = {
  id: 'dedos-queso',
  titulo: 'Dedos de queso',
  imagen: require('../../../assets/images/recetas/snacks/dedos-queso.webp'),
  descripcion: 'Bastones de queso empanizados y fritos, con el interior derretido y el exterior crujiente. El snack favorito de todos, imposible resistirse.',
  cocina: 'americana',
  tecnicaPrincipal: 'empanizado y fritura',
  categoria: 'snack',
 
  porciones: 4,
  tiempoMinutos: 25,
  dificultad: 'media',
  nivelChef: 2,
  aprendizajes: ['empanizado en tres pasos', 'control de temperatura para no derretir el queso'],
  ingredientes: [
    { id: 'queso_amarillo', cantidad: 0.300, unidad: 'kg' },
    { id: 'harina', cantidad: 0.100, unidad: 'kg' },
    { id: 'huevo', cantidad: 2, unidad: 'pieza' },
    { id: 'pan_molido', cantidad: 0.150, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.500, unidad: 'litro' },
    { id: 'sal', cantidad: 0.003, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Corta el queso', descripcion: 'Corta el queso en bastones de 1cm de grosor y 7cm de largo. Refrigera 15 min.', tiempo: '15 minutos', consejo: 'El queso frío se derrite menos rápido al freír.', nivelImportancia: 'critico' },
    { numero: 2, titulo: 'Empaniza', descripcion: 'Pasa cada bastón por harina, luego huevo batido y finalmente pan molido. Repite el huevo y pan para doble capa.', tiempo: '10 minutos', porQue: 'La doble capa evita que el queso se salga al freír.', señalCorrecta: 'Bastones bien cubiertos, sin partes descubiertas.', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Congela', descripcion: 'Congela los dedos de queso 20 minutos antes de freír.', tiempo: '20 minutos', consejo: 'Este paso es crucial: si no están congelados, el queso se derrite y se sale.', nivelImportancia: 'critico' },
    { numero: 4, titulo: 'Fríe', descripcion: 'Fríe a 180°C por 2-3 minutos hasta que estén dorados. Escurre y sirve inmediato con salsa marinara.', tiempo: '5 minutos', señalCorrecta: 'Dorados por fuera, queso derretido por dentro.' },
  ],
  tip: 'Sirve con salsa marinara o ranch. También puedes hornearlos a 200°C por 10 min.',
  ahorro: 'Rinde 20 dedos de queso por menos de $60 MXN.',
  errorComun: 'No congelarlos antes de freír y que el queso se salga.',
  popularidad: 97,
  tags: ['snack', 'botana', 'queso', 'frito', 'bar', 'para_compartir'],

  historiaChef: 'Los mozzarella sticks son un clásico de la comida de bar estadounidense desde los años 70. En México se adaptaron con queso amarillo o manchego.',
  trucoChef: 'Agrega un poco de orégano y ajo en polvo al pan molido para más sabor.',
  sustituciones: [{ falta: 'queso_amarillo', reemplazo: 'queso manchego o mozzarella' }],
  chefInicio: 'Hoy vamos a hacer dedos de queso, el snack que hace feliz a todos.',
  chefFinal: '¡Crujientes por fuera, derretidos por dentro!',
  señalesExito: { vista: 'Dorados uniformemente.', olor: 'Aroma a queso derretido.', textura: 'Crujiente por fuera, elástico por dentro.' },
  rescates: [
    { problema: 'El queso se salió', solucion: 'Congela más tiempo y asegúrate de que el empanizado esté completo.' },
    { problema: 'Muy grasosos', solucion: 'Escurre bien y fríe a temperatura correcta (180°C).' },
  ]
};
