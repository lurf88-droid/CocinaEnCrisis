import type { Receta } from '@/types/receta';

export const NACHOS_QUESO: Receta = {
  id: 'nachos-queso',
  titulo: 'Nachos con queso fundido',
  imagen: require('../../../assets/images/recetas/snacks/nachos-queso.webp'),
  descripcion: 'Totopos crujientes bañados en queso fundido, jalapeños y frijoles. El snack favorito para compartir en el cine o en el bar.',
  cocina: 'tex-mex',
  tecnicaPrincipal: 'fundido de queso y ensamblado',
  categoria: 'snack',
 
  porciones: 4,
  tiempoMinutos: 20,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['queso fundido perfecto', 'ensamblado de nachos'],
  ingredientes: [
    { id: 'totopos', cantidad: 0.300, unidad: 'kg' },
    { id: 'queso_amarillo', cantidad: 0.300, unidad: 'kg' },
    { id: 'frijol', cantidad: 0.200, unidad: 'kg' },
    { id: 'jalapeno', cantidad: 2, unidad: 'pieza' },
    { id: 'crema', cantidad: 0.100, unidad: 'litro' },
    { id: 'jitomate', cantidad: 1, unidad: 'pieza' },
    { id: 'cilantro', cantidad: 0.020, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Calienta los frijoles', descripcion: 'Calienta los frijoles y unta una capa sobre los totopos.', tiempo: '5 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Funde el queso', descripcion: 'Derrite el queso a baño maría o microondas. Agrega un poco de leche si está muy espeso.', tiempo: '5 minutos', porQue: 'El baño maría evita que el queso se queme o se corte.', señalCorrecta: 'Queso derretido, brillante y sin grumos.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Ensambla', descripcion: 'Coloca los totopos con frijoles en un plato, baña con queso fundido. Agrega jalapeños en rodajas, jitomate picado y cilantro.', tiempo: '5 minutos' },
    { numero: 4, titulo: 'Sirve', descripcion: 'Sirve inmediato con crema al lado y salsa al gusto.', tiempo: '2 minutos' },
  ],
  tip: 'Para nachos más uniformes, pon capas de totopos y queso intercaladas.',
  ahorro: 'Rinde para 4 personas por menos de $60 MXN.',
  errorComun: 'Bañar todos los totopos con queso de golpe; se humedecen y se hacen gordos.',
  popularidad: 94,
  tags: ['snack', 'botana', 'nachos', 'queso', 'para_compartir', 'bar'],
  tipoComida: 'barata',
  historiaChef: 'Los nachos fueron inventados en 1943 por Ignacio "Nacho" Anaya en Piedras Negras, Coahuila. Se convirtieron en el snack tex-mex más famoso del mundo.',
  trucoChef: 'Agrega un poco de salsa inglesa al queso fundido para más sabor.',
  sustituciones: [{ falta: 'queso_amarillo', reemplazo: 'queso manchego o cheddar' }],
  chefInicio: 'Hoy vamos a hacer nachos con queso fundido, el snack tex-mex por excelencia.',
  chefFinal: '¡Crujientes, con queso derretido y jalapeños!',
  señalesExito: { vista: 'Totopos cubiertos de queso brillante y jalapeños verdes.', olor: 'Aroma a queso fundido y jalapeño.', textura: 'Totopos crujientes con queso cremoso.' },
  rescates: [
    { problema: 'El queso se enfrió y endureció', solucion: 'Mete al microondas 20 segundos.' },
    { problema: 'Nachos muy secos', solucion: 'Agrega más queso fundido y crema.' },
  ]
};
