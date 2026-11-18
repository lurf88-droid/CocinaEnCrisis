import type { Receta } from '@/types/receta';

export const LICUADO_MELON: Receta = {
  id: 'licuado-melon',
  titulo: 'Licuado de melón',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-melon.webp'),
  descripcion: 'Refrescante, ligero y perfecto para el calor. El melón tiene un dulzor natural que hace innecesario agregar mucho azúcar.',
  cocina: 'internacional',
  tecnicaPrincipal: 'licuado de fruta simple',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 5,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['selección de melón maduro', 'licuado bajo en azúcar'],
  ingredientes: [
    { id: 'melon', cantidad: 0.400, unidad: 'kg' },
    { id: 'leche', cantidad: 0.300, unidad: 'litro' },
    { id: 'azucar', cantidad: 0.005, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara el melón', descripcion: 'Corta el melón, retira las semillas y la cáscara. Corta la pulpa en cubos.', tiempo: '3 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, el melón y el azúcar. Prueba antes de agregar más azúcar: el melón maduro es muy dulce.', tiempo: '1 minuto', porQue: 'El melón chino o cantaloupe puede variar mucho en dulzor, siempre prueba primero.', señalCorrecta: 'Color naranja pálido, aroma a melón fresco.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve inmediato con hielo. Es una bebida que se oxida rápido.', tiempo: '1 minuto' },
  ],
  tip: 'Si el melón está muy maduro, omite el azúcar por completo.',
  ahorro: 'Rinde 2 vasos por menos de $25 MXN.',
  errorComun: 'Agregar demasiada azúcar a un melón que ya está dulce.',
  popularidad: 84,
  tags: ['vegetariano', 'bebida', 'licuado', 'refrescante', 'verano'],
  tipoComida: 'barata',
  historiaChef: 'El melón llegó a México en la época colonial, y rápidamente se adoptó en aguas frescas y licuados por su dulzor natural y precio accesible.',
  trucoChef: 'Una hoja de hierbabuena al licuar le da un toque aún más refrescante.',
  sustituciones: [{ falta: 'melon', reemplazo: 'sandía o papaya' }],
  chefInicio: 'Hoy vamos con un clásico de temporada: licuado de melón.',
  chefFinal: '¡Listo! Refrescante, dulce y perfecto para el calor.',
  señalesExito: { vista: 'Color naranja pálido, textura sedosa.', olor: 'Aroma a melón fresco.', textura: 'Ligera y refrescante.' },
  rescates: [
    { problema: 'Quedó muy aguado', solucion: 'Usa menos leche o congela el melón antes de licuar.' },
    { problema: 'Sabe muy simple', solucion: 'Agrega una pizca de sal o limón para resaltar el dulzor.' },
  ]
};