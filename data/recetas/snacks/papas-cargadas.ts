import type { Receta } from '@/types/receta';

export const PAPAS_CARGADAS: Receta = {
  id: 'papas-cargadas',
  titulo: 'Papas cargadas (loaded fries)',
  imagen: require('../../../assets/images/recetas/snacks/papas-cargadas.webp'),
  descripcion: 'Papas a la francesa cubiertas de queso fundido, tocino crujiente y cebollín. Un snack para compartir que se ve tan bien como sabe.',
  cocina: 'americana',
  tecnicaPrincipal: 'fritura y ensamblado',
  categoria: 'snack',

  porciones: 4,
  tiempoMinutos: 30,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['fritura de papas', 'ensamblado de toppings'],
  ingredientes: [
    { id: 'papa', cantidad: 1.000, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.500, unidad: 'litro' },
    { id: 'queso_amarillo', cantidad: 0.250, unidad: 'kg' },
    { id: 'tocino', cantidad: 0.150, unidad: 'kg' },
    { id: 'cebollin', cantidad: 0.050, unidad: 'kg' },
    { id: 'crema', cantidad: 0.150, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Corta las papas', descripcion: 'Corta las papas en bastones y remójalas en agua fría 15 min.', tiempo: '15 minutos', consejo: 'Remojarlas les quita el almidón y quedan más crujientes.', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Fríe', descripcion: 'Seca bien y fríe en aceite caliente a 180°C hasta que estén doradas.', tiempo: '10 minutos', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Prepara los toppings', descripcion: 'Fríe el tocino hasta que esté crujiente y pícalo. Derrite el queso y pica el cebollín.', tiempo: '5 minutos' },
    { numero: 4, titulo: 'Ensambla', descripcion: 'Coloca las papas en un plato, baña con queso fundido, agrega tocino y cebollín. Sirve con crema al lado.', tiempo: '3 minutos' },
  ],
  tip: 'Puedes agregar jalapeños en rodajas o salsa picante para un toque extra.',
  ahorro: 'Rinde para 4 personas por menos de $60 MXN.',
  errorComun: 'No secar las papas antes de freír; quedan suaves en lugar de crujientes.',
  popularidad: 95,
  tags: ['snack', 'botana', 'papas', 'tocino', 'queso', 'bar'],
 
  historiaChef: 'Las loaded fries nacieron en bares estadounidenses como una forma de convertir las papas a la francesa en una comida completa. Hoy son un clásico de la comida callejera.',
  trucoChef: 'Un toque de paprika en las papas antes de freír les da color y sabor.',
  sustituciones: [{ falta: 'cebollin', reemplazo: 'cebolla blanca picada finamente' }],
  chefInicio: 'Hoy vamos a preparar papas cargadas, el snack de bar definitivo.',
  chefFinal: '¡Crujientes, con queso, tocino y todo lo bueno!',
  señalesExito: { vista: 'Papas doradas cubiertas de queso, tocino y cebollín verde.', olor: 'Aroma a tocino y queso derretido.', textura: 'Papas crujientes con toppings cremosos.' },
  rescates: [
    { problema: 'Papas grasosas', solucion: 'Fríe a temperatura correcta y escurre bien.' },
    { problema: 'Queso frío', solucion: 'Mete al horno 3 min antes de servir.' },
  ]
};
