import type { Receta } from '@/types/receta';

export const CAFE_CON_LECHE: Receta = {
  id: 'cafe-con-leche',
  titulo: 'Café con leche',
  imagen: require('../../../../assets/images/recetas/bebidas/cafes/cafe-con-leche.webp'),
  descripcion: 'El clásico desayuno de abuelita. Café fuerte mezclado con leche caliente y un toque de canela. Reconfortante y simple.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'mezcla directa de café y leche caliente',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 6,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['proporción café-leche', 'aromatizar con canela'],
  ingredientes: [
    { id: 'cafe', cantidad: 0.020, unidad: 'kg' },
    { id: 'leche', cantidad: 0.300, unidad: 'litro' },
    { id: 'azucar', cantidad: 0.015, unidad: 'kg' },
    { id: 'canela', cantidad: 1, unidad: 'pieza' },
  ],
  pasos: [
    { numero: 1, titulo: 'Café concentrado', descripcion: 'Prepara café concentrado (como de olla).', tiempo: '3 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Infusiona la leche', descripcion: 'Calienta la leche con la canela sin hervir. Retira la canela.', tiempo: '3 minutos', porQue: 'La canela aromatiza la leche y suaviza el café.', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Mezcla y sirve', descripcion: 'Vierte el café en la leche caliente. Endulza al gusto.', tiempo: '1 minuto' },
  ],
  tip: 'Para un café con leche de olla, usa piloncillo en vez de azúcar.',
  ahorro: 'Rinde 2 tazas por menos de $12 MXN.',
  errorComun: 'Hervir la leche; pierde textura y sabor.',
  popularidad: 96,
  tags: ['vegetariano', 'bebida', 'cafe', 'mexicano', 'tradicional'],
  tipoComida: 'barata',
  historiaChef: 'El café con leche es el desayuno de millones de mexicanos, servido en las fondas desde el siglo XIX.',
  trucoChef: 'Un toque de vainilla en la leche le da un sabor a cafetería.',
  sustituciones: [{ falta: 'leche', reemplazo: 'leche evaporada' }],
  chefInicio: 'Hoy hacemos café con leche, el desayuno más mexicano.',
  chefFinal: '¡Perfecto! Un café con leche como el de la abuela.',
  señalesExito: { vista: 'Color marrón claro uniforme.', olor: 'Aroma a café y canela.', textura: 'Cremosa y caliente.' },
  rescates: [
    { problema: 'Sabe muy aguado', solucion: 'Usa más café o hierve la leche un poco para concentrarla.' },
    { problema: 'Sabe muy fuerte', solucion: 'Aumenta la leche caliente.' },
  ]
};