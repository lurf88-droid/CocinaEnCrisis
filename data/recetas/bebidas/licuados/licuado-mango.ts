import type { Receta } from '@/types/receta';

export const LICUADO_MANGO: Receta = {
  id: 'licuado-mango',
  titulo: 'Licuado de mango',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-mango.webp'),
  descripcion: 'Cremoso, tropical y lleno de color. El mango es la fruta perfecta para un licuado porque tiene mucha pulpa y un dulzor natural increíble.',
  cocina: 'tropical',
  tecnicaPrincipal: 'licuado de fruta tropical con lácteos',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 6,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['aprovechamiento de pulpa', 'textura de mango'],
  ingredientes: [
    { id: 'mango', cantidad: 0.350, unidad: 'kg' },
    { id: 'leche', cantidad: 0.400, unidad: 'litro' },
    { id: 'azucar', cantidad: 0.010, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara el mango', descripcion: 'Pela el mango y córtalo en cubos. Entre más maduro, mejor.', tiempo: '3 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, el mango y el azúcar hasta que quede perfectamente terso.', tiempo: '2 minutos', porQue: 'El mango ya es muy dulce, casi no necesita azúcar.', señalCorrecta: 'Color naranja intenso, textura espesa.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve bien frío con hielo.', tiempo: '1 minuto' },
  ],
  tip: 'Si quieres un licuado aún más espeso, congela el mango antes de licuarlo.',
  ahorro: 'Rinde 2 vasos por menos de $30 MXN.',
  errorComun: 'Usar mango verde; el licuado sabe agrio y fibroso.',
  popularidad: 95,
  tags: ['vegetariano', 'bebida', 'licuado', 'tropical', 'rapida'],
  tipoComida: 'barata',
  historiaChef: 'El mango es originario de la India, pero en México se cultiva desde el siglo XVIII y hoy es una de las frutas tropicales más queridas.',
  trucoChef: 'Un chorrito de limón corta el exceso de dulzor del mango.',
  sustituciones: [{ falta: 'mango', reemplazo: 'durazno, piña o papaya' }],
  chefInicio: 'Hoy preparamos un licuado de mango cremoso y tropical.',
  chefFinal: '¡Mira ese color! Es como un abrazo tropical.',
  señalesExito: { vista: 'Color naranja intenso, textura tersa.', olor: 'Aroma a mango maduro.', textura: 'Cremosa y espesa.' },
  rescates: [
    { problema: 'Quedó muy líquido', solucion: 'Agrega más mango o un plátano.' },
    { problema: 'Sabe muy dulce', solucion: 'Agrega un chorrito de jugo de limón.' },
  ]
};