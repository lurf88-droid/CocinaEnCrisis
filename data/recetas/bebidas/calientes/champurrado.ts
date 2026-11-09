import type { Receta } from '@/types/receta';

export const CHAMPURRADO: Receta = {
  id: 'champurrado',
  titulo: 'Champurrado',
  imagen: require('../../../../assets/images/recetas/bebidas/calientes/champurrado.webp'),
  descripcion: 'El atole de chocolate por excelencia. Espeso, dulce y con sabor a piloncillo. La bebida infaltable en las posadas.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'espesado de masa de maíz con chocolate y piloncillo',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 4,
  tiempoMinutos: 20,
  dificultad: 'media',
  nivelChef: 2,
  aprendizajes: ['disolver masa', 'temperar chocolate', 'punto de espesado'],
  ingredientes: [
    { id: 'leche', cantidad: 1.000, unidad: 'litro' },
    { id: 'masa_maiz', cantidad: 0.100, unidad: 'kg' },
    { id: 'chocolate', cantidad: 0.100, unidad: 'kg' },
    { id: 'piloncillo', cantidad: 0.080, unidad: 'kg' },
    { id: 'canela', cantidad: 1, unidad: 'pieza' },
  ],
  pasos: [
    { numero: 1, titulo: 'Disuelve la masa', descripcion: 'Disuelve la masa de maíz en 1 taza de agua o leche fría. Cuela para eliminar grumos.', tiempo: '5 minutos', porQue: 'La masa de maíz tiene grumos naturales; colarla es indispensable.', nivelImportancia: 'critico' },
    { numero: 2, titulo: 'Calienta la leche', descripcion: 'Calienta la leche con la canela y el piloncillo hasta que se disuelva.', tiempo: '5 minutos', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Agrega la masa', descripcion: 'Vierte la masa disuelta y cocina moviendo constantemente por 8 minutos.', tiempo: '8 minutos', nivelImportancia: 'critico', señalCorrecta: 'Textura espesa que cubre la cuchara.' },
    { numero: 4, titulo: 'Chocolate y sirve', descripcion: 'Agrega el chocolate picado, mueve hasta disolver. Sirve caliente.', tiempo: '2 minutos', chefPregunta: '¿Qué tipo de chocolate es mejor para el champurrado?', respuestaEsperada: 'Chocolate de mesa o chocolate amargo, porque tiene más cacao y menos azúcar, equilibrando el dulzor del piloncillo.', nivelImportancia: 'clave' },
  ],
  tip: 'Acompáñalo con tamales o buñuelos, como en las posadas.',
  ahorro: 'Rinde 4 tazas por menos de $40 MXN.',
  errorComun: 'No colar la masa y que queden grumos en el champurrado.',
  popularidad: 95,
  tags: ['vegetariano', 'bebida', 'mexicano', 'caliente', 'navidad', 'tradicional'],
  tipoComida: 'barata',
  historiaChef: 'El champurrado es la fusión perfecta entre el atole prehispánico y el cacao, adoptando el piloncillo durante la Colonia.',
  trucoChef: 'Un toque de anís molido intensifica el sabor del chocolate.',
  sustituciones: [
    { falta: 'masa_maiz', reemplazo: 'harina_maiz (4 cucharadas)' },
    { falta: 'piloncillo', reemplazo: 'azúcar morena' },
  ],
  chefInicio: 'Hoy hacemos champurrado, la bebida que huele a posadas.',
  chefFinal: '¡Espeso, dulce y con todo el sabor del chocolate!',
  señalesExito: { vista: 'Bebida marrón oscura, espesa y brillante.', olor: 'Aroma a chocolate, canela y piloncillo.', textura: 'Cremosa y espesa.' },
  rescates: [
    { problema: 'Quedó muy espeso', solucion: 'Agrega leche caliente poco a poco.' },
    { problema: 'Quedaron grumos', solucion: 'Cuela antes de servir y regresa al fuego 2 minutos.' },
  ]
};