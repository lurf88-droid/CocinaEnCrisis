import type { Receta } from '@/types/receta';

export const LICUADO_PLATANO_NUEZ: Receta = {
  id: 'licuado-platano-nuez',
  titulo: 'Licuado de plátano con nuez',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-platano-nuez.webp'),
  descripcion: 'El licuado premium. La cremosidad del plátano con el sabor tostado de la nuez es una combinación que eleva cualquier desayuno.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'licuado con frutos secos',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 6,
  dificultad: 'facil',
  nivelChef: 2,
  aprendizajes: ['incorporación de frutos secos', 'textura premium'],
  ingredientes: [
    { id: 'platano', cantidad: 2, unidad: 'pieza' },
    { id: 'leche', cantidad: 0.500, unidad: 'litro' },
    { id: 'nuez', cantidad: 0.040, unidad: 'kg' },
    { id: 'azucar', cantidad: 0.010, unidad: 'kg' },
    { id: 'canela', cantidad: 0.003, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara los ingredientes', descripcion: 'Pela el plátano y córtalo en trozos. Pica la nuez en trozos pequeños.', tiempo: '2 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, el plátano, la mitad de la nuez, el azúcar y la canela hasta que quede terso.', tiempo: '2 minutos', porQue: 'Licuar la nuez la hace cremosa y aporta grasa natural que hace el licuado más rico.', señalCorrecta: 'Color crema, textura espesa con puntos de nuez.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve con hielo y espolvorea el resto de la nuez picada encima.', tiempo: '2 minutos' },
  ],
  tip: 'Si quieres un licuado aún más espeso, congela el plátano antes de licuarlo.',
  ahorro: 'Rinde 2 vasos por menos de $40 MXN.',
  errorComun: 'Agregar demasiada nuez; puede opacar el sabor del plátano.',
  popularidad: 89,
  tags: ['vegetariano', 'bebida', 'licuado', 'premium', 'energizante'],
  
  historiaChef: 'El licuado de plátano con nuez es una combinación muy mexicana, donde la nuez de castilla aporta elegancia a un desayuno sencillo.',
  trucoChef: 'Tuesta ligeramente la nuez antes de licuarla: el sabor se intensifica.',
  sustituciones: [{ falta: 'nuez', reemplazo: 'almendra o cacahuate' }],
  chefInicio: 'Hoy vamos a hacer un licuado premium: plátano con nuez.',
  chefFinal: '¡Listo! Cremoso, dulce y con el toque tostado de la nuez.',
  señalesExito: { vista: 'Color crema, textura espesa con puntos de nuez.', olor: 'Aroma a plátano y nuez.', textura: 'Cremosa y sustanciosa.' },
  rescates: [
    { problema: 'Quedó muy líquido', solucion: 'Agrega más plátano congelado y licúa.' },
    { problema: 'Sabe muy simple', solucion: 'Agrega más canela o una pizca de sal.' },
  ]
};