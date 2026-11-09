import type { Receta } from '@/types/receta';

export const ATOLE_VAINILLA: Receta = {
  id: 'atole-vainilla',
  titulo: 'Atole de vainilla',
  imagen: require('../../../../assets/images/recetas/bebidas/calientes/atole-vainilla.webp'),
  descripcion: 'Bebida caliente y espesa de origen prehispánico. Cremosa, aromática y perfecta para las noches frías o el desayuno.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'espesado de leche con harina de maíz',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 4,
  tiempoMinutos: 15,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['espesar con maíz', 'infusionar vainilla', 'punto de atole'],
  ingredientes: [
    { id: 'leche', cantidad: 1.000, unidad: 'litro' },
    { id: 'harina_maiz', cantidad: 0.050, unidad: 'kg' },
    { id: 'azucar', cantidad: 0.080, unidad: 'kg' },
    { id: 'vainilla', cantidad: 0.010, unidad: 'litro' },
    { id: 'canela', cantidad: 1, unidad: 'pieza' },
  ],
  pasos: [
    { numero: 1, titulo: 'Disuelve la harina', descripcion: 'Disuelve la harina de maíz en 1/2 taza de leche fría hasta que no queden grumos.', tiempo: '3 minutos', porQue: 'Si la agregas directo a la leche caliente se hacen grumos.', nivelImportancia: 'critico' },
    { numero: 2, titulo: 'Calienta la leche', descripcion: 'Calienta el resto de la leche con la canela y el azúcar hasta que hierva suavemente.', tiempo: '5 minutos', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Espesa', descripcion: 'Agrega la mezcla de harina y cocina moviendo constantemente por 5 minutos hasta espesar.', tiempo: '5 minutos', chefPregunta: '¿Por qué se mueve constantemente el atole?', respuestaEsperada: 'Porque la harina de maíz se asienta en el fondo y se quema si no se mueve.', nivelImportancia: 'critico', señalCorrecta: 'Textura cubre la cuchara sin escurrirse.' },
    { numero: 4, titulo: 'Aroma y sirve', descripcion: 'Agrega la vainilla, retira la canela y sirve caliente.', tiempo: '2 minutos' },
  ],
  tip: 'Acompáñalo con tamales o pan dulce para un desayuno completo.',
  ahorro: 'Rinde 4 tazas por menos de $25 MXN.',
  errorComun: 'No disolver la harina antes: quedan grumos en el atole.',
  popularidad: 90,
  tags: ['vegetariano', 'bebida', 'mexicano', 'caliente', 'tradicional', 'sin_gluten'],
  tipoComida: 'barata',
  historiaChef: 'El atole es una de las bebidas más antiguas de México, ya consumida por los aztecas como ofrenda y alimento diario.',
  trucoChef: 'Un trozo de cáscara de naranja en la leche le da un aroma cítrico increíble.',
  sustituciones: [
    { falta: 'leche', reemplazo: 'agua + 2 cucharadas de leche en polvo' },
    { falta: 'harina_maiz', reemplazo: 'maizena (2 cucharadas)' },
  ],
  chefInicio: 'Hoy hacemos atole de vainilla, la bebida que reconforta el alma.',
  chefFinal: '¡Cremoso y aromático! Un atole que se disfruta en cada sorbo.',
  señalesExito: { vista: 'Bebida blanca cremosa, ligeramente espesa.', olor: 'Aroma a vainilla y canela.', textura: 'Sedosa, cubre la cuchara.' },
  rescates: [
    { problema: 'Quedó muy espeso', solucion: 'Agrega más leche caliente y mezcla.' },
    { problema: 'Quedaron grumos', solucion: 'Cuela el atole antes de servir.' },
  ]
};