import type { Receta } from '@/types/receta';

export const LICUADO_CAFE: Receta = {
  id: 'licuado-cafe',
  titulo: 'Licuado de café',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-cafe.webp'),
  descripcion: 'La bebida perfecta para los amantes del café. Cremoso, con el amargor justo del café y la suavidad de la leche. Un desayuno completo en un vaso.',
  cocina: 'internacional',
  tecnicaPrincipal: 'licuado con café y lácteos',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 7,
  dificultad: 'facil',
  nivelChef: 2,
  aprendizajes: ['proporción café-leche', 'enfriado rápido del café'],
  ingredientes: [
    { id: 'leche', cantidad: 0.500, unidad: 'litro' },
    { id: 'cafe', cantidad: 0.020, unidad: 'kg' },
    { id: 'azucar', cantidad: 0.020, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.150, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara el café', descripcion: 'Prepara un café concentrado (espresso o café de olla fuerte) y déjalo enfriar.', tiempo: '4 minutos', porQue: 'Si agregas café caliente, el hielo se derrite y el licuado queda aguado.', nivelImportancia: 'critico' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, el café frío, el azúcar y el hielo hasta que quede espumoso.', tiempo: '2 minutos', señalCorrecta: 'Color marrón claro, textura espumosa.', nivelImportancia: 'clave' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve inmediato con un popote y un toque de canela encima.', tiempo: '1 minuto' },
  ],
  tip: 'Si quieres un licuado estilo frappé, agrega una bola de helado de vainilla.',
  ahorro: 'Rinde 2 vasos por menos de $20 MXN.',
  errorComun: 'Agregar café caliente y que el licuado quede tibio y aguado.',
  popularidad: 91,
  tags: ['vegetariano', 'bebida', 'licuado', 'cafe', 'energizante'],
  tipoComida: 'barata',
  historiaChef: 'El licuado de café nació como una alternativa refrescante al café caliente en climas cálidos. En México se volvió popular en las cafeterías de especialidad.',
  trucoChef: 'Una pizca de sal en el café resalta su sabor y reduce el amargor.',
  sustituciones: [{ falta: 'cafe', reemplazo: 'cafe_instantaneo o descafeinado' }],
  chefInicio: 'Hoy vamos a despertar con un licuado de café cremoso.',
  chefFinal: '¡Listo! Cremoso, con energía y delicioso.',
  señalesExito: { vista: 'Color marrón claro, textura espumosa.', olor: 'Aroma intenso a café.', textura: 'Cremosa y refrescante.' },
  rescates: [
    { problema: 'Quedó muy amargo', solucion: 'Agrega más leche o azúcar.' },
    { problema: 'Quedó muy aguado', solucion: 'Usa menos hielo o más café.' },
  ]
};