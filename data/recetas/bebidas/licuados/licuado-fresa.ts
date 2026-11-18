import type { Receta } from '@/types/receta';

export const LICUADO_FRESA: Receta = {
  id: 'licuado-fresa',
  titulo: 'Licuado de fresa clásico',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-fresa.webp'),
  descripcion: 'El licuado más pedido en cualquier fonda o cafetería. Sencillo, dulce y con todo el sabor de la fresa natural mezclada con leche.',
  cocina: 'internacional',
  tecnicaPrincipal: 'licuado de fruta con lácteos',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 5,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['selección de fresas maduras', 'textura perfecta'],
  ingredientes: [
    { id: 'fresa', cantidad: 0.250, unidad: 'kg' },
    { id: 'leche', cantidad: 0.500, unidad: 'litro' },
    { id: 'azucar', cantidad: 0.020, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Lava y prepara', descripcion: 'Lava muy bien las fresas y quítales el rabo.', tiempo: '2 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Agrega la leche, las fresas y el azúcar. Licúa a velocidad alta hasta que no queden grumos.', tiempo: '2 minutos', porQue: 'Poner la leche primero evita que las aspas se atoren con la fruta.', señalCorrecta: 'Color rosa intenso, textura tersa.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve con hielo y disfruta inmediato.', tiempo: '1 minuto' },
  ],
  tip: 'Si las fresas están muy ácidas, agrega media cucharadita más de azúcar.',
  ahorro: 'Rinde 2 vasos grandes por menos de $30 MXN.',
  errorComun: 'Licuar de más y que el calor de las aspas oxide la fruta.',
  popularidad: 97,
  tags: ['vegetariano', 'bebida', 'licuado', 'clasico', 'rapida'],
  tipoComida: 'barata',
  historiaChef: 'El licuado de fresa es la puerta de entrada al mundo de los licuados. No hay cafetería en México que no lo tenga en su menú.',
  trucoChef: 'Una pizca de sal resalta muchísimo el sabor de la fresa.',
  sustituciones: [{ falta: 'leche', reemplazo: 'leche evaporada o de almendra' }],
  chefInicio: 'Hoy vamos con el rey de los licuados: fresa clásico.',
  chefFinal: '¡Listo! Rosa, dulce y perfecto.',
  señalesExito: { vista: 'Color rosa intenso, con un poco de espuma.', olor: 'Aroma a fresa fresca.', textura: 'Cremosa y tersa.' },
  rescates: [
    { problema: 'Quedó muy aguado', solucion: 'Agrega más fresa o un plátano.' },
    { problema: 'Sabe muy simple', solucion: 'Agrega un poco de vainilla.' },
  ]
};