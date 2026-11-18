import type { Receta } from '@/types/receta';

export const BANDERILLAS_SALCHICHA: Receta = {
  id: 'banderillas-salchicha',
  titulo: 'Banderillas de salchicha con tocino',
  imagen: require('../../../assets/images/recetas/snacks/banderillas-salchicha.webp'),
  descripcion: 'Salchichas envueltas en tocino y fritas hasta quedar doradas. Un clásico de las fiestas y reuniones que nunca falla.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'envuelto y fritura',
  categoria: 'snack',
  
  porciones: 4,
  tiempoMinutos: 20,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['envoltura con tocino', 'fritura sin deshacer'],
  ingredientes: [
    { id: 'salchicha', cantidad: 8, unidad: 'pieza' },
    { id: 'tocino', cantidad: 0.200, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.300, unidad: 'litro' },
    { id: 'palillos', cantidad: 8, unidad: 'pieza' },
    { id: 'ketchup', cantidad: 0.100, unidad: 'kg' },
   { id: 'mostaza', cantidad: 0.050, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara las salchichas', descripcion: 'Inserta un palillo en cada salchicha para sostenerla.', tiempo: '5 minutos', consejo: 'El palillo ayuda a que no se desenrolle el tocino.', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Envuelve con tocino', descripcion: 'Envuelve cada salchicha con una tira de tocino, cubriendo toda la superficie.', tiempo: '5 minutos', señalCorrecta: 'Tocino bien adherido, sin huecos.' },
    { numero: 3, titulo: 'Fríe', descripcion: 'Fríe a 180°C hasta que el tocino esté dorado y crujiente (4-5 minutos). Escurre.', tiempo: '10 minutos', nivelImportancia: 'critico' },
    { numero: 4, titulo: 'Sirve', descripcion: 'Sirve con salsa catsup, mostaza o salsa picante.', tiempo: '2 minutos' },
  ],
  tip: 'Puedes hornearlas a 200°C por 15 minutos en lugar de freírlas.',
  ahorro: 'Rinde 8 banderillas por menos de $50 MXN.',
  errorComun: 'No usar palillo y que el tocino se desenrolle.',
  popularidad: 93,
  tags: ['snack', 'botana', 'salchicha', 'tocino', 'para_compartir', 'fiesta'],
  tipoComida: 'barata',
  historiaChef: 'Las banderillas son un invento mexicano para fiestas infantiles y reuniones familiares. Su nombre viene de la forma de la salchicha con el palillo.',
  trucoChef: 'Un toque de azúcar morena en el tocino antes de freír le da un glaseado delicioso.',
  sustituciones: [{ falta: 'tocino', reemplazo: 'jamón de pavo' }],
  chefInicio: 'Hoy vamos a hacer banderillas de salchicha con tocino, el snack de fiesta por excelencia.',
  chefFinal: '¡Doraditas, crujientes y con todo el sabor del tocino!',
  señalesExito: { vista: 'Salchichas doradas con tocino crujiente.', olor: 'Aroma a tocino frito.', textura: 'Crujiente por fuera, jugosa por dentro.' },
  rescates: [
    { problema: 'El tocino se desenrolló', solucion: 'Usa palillos de madera para sostenerlo durante el freído.' },
    { problema: 'Muy grasosas', solucion: 'Escurre bien sobre papel absorbente.' },
  ]
};
