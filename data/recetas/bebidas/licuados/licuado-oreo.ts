import type { Receta } from '@/types/receta';

export const LICUADO_OREO: Receta = {
  id: 'licuado-oreo',
  titulo: 'Malteada de galleta (Oreo)',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-oreo.webp'),
  descripcion: 'El favorito de los niños (y no tan niños). Cremoso, dulce y con trocitos de galleta de chocolate. Un postre en vaso.',
  cocina: 'internacional',
  tecnicaPrincipal: 'malteada con galletas trituradas',
  categoria: 'bebida',
  rolCulinario: 'postre',
  porciones: 2,
  tiempoMinutos: 5,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['trituración de galletas', 'textura de malteada'],
  ingredientes: [
    { id: 'leche', cantidad: 0.400, unidad: 'litro' },
    { id: 'galleta_chocolate', cantidad: 0.100, unidad: 'kg' },
    { id: 'azucar', cantidad: 0.015, unidad: 'kg' },
    { id: 'crema', cantidad: 0.100, unidad: 'litro' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara las galletas', descripcion: 'Tritura la mitad de las galletas con la mano o en un procesador.', tiempo: '2 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, la crema, las galletas trituradas, el azúcar y el hielo hasta que quede cremoso.', tiempo: '2 minutos', porQue: 'La crema le da la textura de malteada que hace que sepa a postre.', señalCorrecta: 'Color gris claro con puntos de galleta.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve en vasos altos, decora con crema batida y una galleta entera.', tiempo: '1 minuto' },
  ],
  tip: 'Si no encuentras galletas de chocolate, puedes usar galletas María.',
  ahorro: 'Rinde 2 malteadas por menos de $35 MXN.',
  errorComun: 'Licuar demasiado y que las galletas se deshagan completamente.',
  popularidad: 96,
  tags: ['vegetariano', 'bebida', 'licuado', 'postre', 'para_ninos'],

  historiaChef: 'La malteada de Oreo nació en los años 90 en Estados Unidos y se volvió un clásico global. En México se popularizó en las neverías y cafeterías.',
  trucoChef: 'Sirve en vaso helado para que la malteada dure más tiempo fría.',
  sustituciones: [{ falta: 'galleta_chocolate', reemplazo: 'cualquier galleta de chocolate o María' }],
  chefInicio: 'Hoy preparamos la malteada favorita de todos: Oreo.',
  chefFinal: '¡Listo! Cremosa, dulce y con trocitos de galleta.',
  señalesExito: { vista: 'Color gris claro con puntos de galleta.', olor: 'Aroma a chocolate y crema.', textura: 'Cremosa y espesa.' },
  rescates: [
    { problema: 'Quedó muy líquido', solucion: 'Agrega más hielo o pon la mezcla 10 min al congelador antes de servir.' },
    { problema: 'Sabe muy simple', solucion: 'Agrega más galletas o un poco de chocolate derretido.' },
  ]
};