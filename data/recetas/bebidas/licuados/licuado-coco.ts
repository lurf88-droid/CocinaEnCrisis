import type { Receta } from '@/types/receta';

export const LICUADO_COCO: Receta = {
  id: 'licuado-coco',
  titulo: 'Licuado de coco',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-coco.webp'),
  descripcion: 'Tropical, cremoso y con un sabor que te transporta a la playa. La leche de coco mezclada con leche entera crea una textura suave y aromática.',
  cocina: 'tropical',
  tecnicaPrincipal: 'licuado con leche de coco',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 5,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['uso de leche de coco', 'balance de sabores tropicales'],
  ingredientes: [
    { id: 'leche', cantidad: 0.300, unidad: 'litro' },
    { id: 'leche_coco', cantidad: 0.200, unidad: 'litro' },
    { id: 'coco_rallado', cantidad: 0.030, unidad: 'kg' },
    { id: 'azucar', cantidad: 0.015, unidad: 'kg' },
    { id: 'vainilla', cantidad: 0.003, unidad: 'litro' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara la base', descripcion: 'Si la leche de coco está separada (normal en lata), agítala bien antes de usar.', tiempo: '1 minuto', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, la leche de coco, el coco rallado, el azúcar y la vainilla hasta que quede terso.', tiempo: '2 minutos', porQue: 'El coco rallado se hidrata con la leche y aporta textura y sabor extra.', señalCorrecta: 'Color blanco cremoso, aroma intenso a coco.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve con hielo y decora con coco rallado tostado o una hoja de menta.', tiempo: '2 minutos' },
  ],
  tip: 'Si quieres un sabor aún más intenso, tuesta el coco rallado antes de licuarlo.',
  ahorro: 'Rinde 2 vasos por menos de $30 MXN.',
  errorComun: 'No agitar la leche de coco y que la grasa se separe en el licuado.',
  popularidad: 87,
  tags: ['vegetariano', 'bebida', 'licuado', 'tropical', 'cremoso'],
 
  historiaChef: 'El coco llegó a México en el siglo XVI con los españoles, y desde entonces forma parte de la repostería y bebidas nacionales. El licuado de coco es un clásico de las costas mexicanas.',
  trucoChef: 'Un chorrito de extracto de almendra refuerza el sabor tropical.',
  sustituciones: [{ falta: 'leche_coco', reemplazo: 'leche normal + 3 cucharadas de coco rallado' }],
  chefInicio: 'Hoy vamos a hacer un licuado de coco que sabe a playa.',
  chefFinal: '¡Listo! Cremoso, tropical y delicioso.',
  señalesExito: { vista: 'Color blanco cremoso, textura espesa.', olor: 'Aroma intenso a coco.', textura: 'Cremosa y suave.' },
  rescates: [
    { problema: 'Quedó muy dulce', solucion: 'Omite el azúcar la próxima vez; la leche de coco ya tiene dulzor.' },
    { problema: 'Sabe muy simple', solucion: 'Agrega más coco rallado o una pizca de sal.' },
  ]
};