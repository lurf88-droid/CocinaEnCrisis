import type { Receta } from '@/types/receta';

export const LICUADO_TROPICAL_PINA_COCO: Receta = {
  id: 'licuado-tropical-pina-coco',
  titulo: 'Licuado tropical de piña y coco',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-tropical-pina-coco.webp'),
  descripcion: 'Un viaje al Caribe en un vaso. La piña y el coco se combinan para crear una bebida fresca y cremosa que te transporta a la playa.',
  cocina: 'tropical',
  tecnicaPrincipal: 'licuado de frutas tropicales',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 7,
  dificultad: 'facil',
  nivelChef: 2,
  aprendizajes: ['combinación piña-coco', 'uso de leche de coco'],
  ingredientes: [
    { id: 'pina', cantidad: 0.300, unidad: 'kg' },
    { id: 'leche_coco', cantidad: 0.200, unidad: 'litro' },
    { id: 'leche', cantidad: 0.200, unidad: 'litro' },
    { id: 'miel', cantidad: 0.010, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara la piña', descripcion: 'Pela la piña y córtala en trozos.', tiempo: '3 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche de coco, la leche, la piña y la miel. Si quieres textura más espesa, usa menos leche.', tiempo: '2 minutos', porQue: 'La leche de coco aporta cremosidad y sabor tropical.', señalCorrecta: 'Color blanco cremoso con puntos de piña.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve con hielo y decora con un trozo de piña.', tiempo: '2 minutos' },
  ],
  tip: 'Puedes agregar una cucharada de coco rallado para más textura.',
  ahorro: 'Rinde 2 vasos por menos de $40 MXN.',
  errorComun: 'No batir bien la leche de coco si está separada; la textura se corta.',
  popularidad: 87,
  tags: ['vegano', 'vegetariano', 'bebida', 'licuado', 'tropical'],
  
  historiaChef: 'La piña es originaria de Sudamérica y el coco llegó con los viajes transoceánicos. Juntos forman la base de la cocina tropical moderna.',
  trucoChef: 'Un chorrito de ron (opcional) lo convierte en un cóctel adulto.',
  sustituciones: [{ falta: 'leche_coco', reemplazo: 'leche normal + 2 cucharadas de coco rallado' }],
  chefInicio: 'Hoy vamos a hacer un licuado tropical que sabe a playa.',
  chefFinal: '¡Listo! Cremoso, dulce y con todo el sabor del Caribe.',
  señalesExito: { vista: 'Color blanco cremoso con puntos de piña.', olor: 'Aroma a piña y coco.', textura: 'Cremosa y refrescante.' },
  rescates: [
    { problema: 'Quedó muy líquido', solucion: 'Agrega más piña congelada y licúa.' },
    { problema: 'Sabe muy simple', solucion: 'Agrega una pizca de sal para resaltar el dulzor.' },
  ]
};