import type { Receta } from '@/types/receta';

export const LICUADO_MAMEY: Receta = {
  id: 'licuado-mamey',
  titulo: 'Licuado de mamey',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-mamey.webp'),
  descripcion: 'Cremoso, dulce y con un color que enamora. El mamey es la fruta tropical perfecta para un licuado que parece postre.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'licuado de fruta tropical',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 6,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['selección de mamey', 'textura cremosa natural'],
  ingredientes: [
    { id: 'mamey', cantidad: 0.300, unidad: 'kg' },
    { id: 'leche', cantidad: 0.400, unidad: 'litro' },
    { id: 'azucar', cantidad: 0.010, unidad: 'kg' },
    { id: 'canela', cantidad: 0.002, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara el mamey', descripcion: 'Pela el mamey, retira la semilla y córtalo en trozos.', tiempo: '2 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, el mamey, el azúcar y la canela hasta que quede terso.', tiempo: '2 minutos', porQue: 'El mamey es muy fibroso, necesita buena potencia de licuado para quedar cremoso.', señalCorrecta: 'Color marrón rojizo, textura cremosa y espesa.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve con hielo y espolvorea un poco de canela por encima.', tiempo: '2 minutos' },
  ],
  tip: 'Elige un mamey que esté suave al tacto; si está duro, no está maduro.',
  ahorro: 'Rinde 2 vasos por menos de $35 MXN.',
  errorComun: 'Usar mamey verde; amarga y arruina el licuado.',
  popularidad: 85,
  tags: ['vegetariano', 'bebida', 'licuado', 'mexicano', 'tropical'],
 
  historiaChef: 'El mamey es una fruta originaria de Mesoamérica. En México se usa para licuados, helados y dulces tradicionales.',
  trucoChef: 'Un chorrito de vainilla realza el sabor del mamey.',
  sustituciones: [{ falta: 'mamey', reemplazo: 'zapote negro o chirimoya' }],
  chefInicio: 'Hoy vamos a hacer un licuado de mamey, la fruta más cremosa de México.',
  chefFinal: '¡Mira qué textura! Es como un postre en vaso.',
  señalesExito: { vista: 'Color marrón rojizo, muy cremoso.', olor: 'Aroma dulce y terroso.', textura: 'Cremosa y espesa.' },
  rescates: [
    { problema: 'Quedó muy fibroso', solucion: 'Cuela el licuado para eliminar las fibras.' },
    { problema: 'Sabe muy simple', solucion: 'Agrega más canela o una pizca de sal.' },
  ]
};