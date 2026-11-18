import type { Receta } from '@/types/receta';

export const LICUADO_GUAYABA: Receta = {
  id: 'licuado-guayaba',
  titulo: 'Licuado de guayaba',
  imagen: require('../../../../assets/images/recetas/bebidas/licuados/licuado-guayaba.webp'),
  descripcion: 'El aroma de la guayaba es inconfundible. Este licuado es una explosión de sabor tropical, dulce y ligeramente ácido.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'licuado de fruta tropical',
  categoria: 'bebida',
  rolCulinario: 'bebida',
  porciones: 2,
  tiempoMinutos: 6,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['limpieza de guayaba', 'aprovechamiento de cáscara'],
  ingredientes: [
    { id: 'guayaba', cantidad: 0.250, unidad: 'kg' },
    { id: 'leche', cantidad: 0.400, unidad: 'litro' },
    { id: 'azucar', cantidad: 0.015, unidad: 'kg' },
    { id: 'hielo', cantidad: 0.100, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Prepara la guayaba', descripcion: 'Lava bien las guayabas. Puedes usarlas con cáscara, pero retira las puntas.', tiempo: '2 minutos', consejo: 'La cáscara tiene mucho sabor y fibra, no la tires.', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Licúa', descripcion: 'Licúa la leche, las guayabas y el azúcar. Cuela si no quieres encontrar semillas.', tiempo: '2 minutos', porQue: 'Las semillas de la guayaba son duras; colar el licuado es opcional pero recomendado.', señalCorrecta: 'Color rosa pálido, aroma intenso.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve con hielo y disfruta.', tiempo: '1 minuto' },
  ],
  tip: 'La guayaba tiene mucha pectina, así que si lo dejas reposar se espesa. Tómalo fresco.',
  ahorro: 'Rinde 2 vasos por menos de $20 MXN.',
  errorComun: 'No colar el licuado y encontrar semillas duras al beber.',
  popularidad: 89,
  tags: ['vegetariano', 'bebida', 'licuado', 'mexicano', 'tropical'],
  tipoComida: 'barata',
  historiaChef: 'La guayaba es originaria de México y Centroamérica. Los licuados de guayaba son comunes en los desayunos de las familias mexicanas.',
  trucoChef: 'Agrega una hoja de hierbabuena al licuar para un aroma aún más fresco.',
  sustituciones: [{ falta: 'guayaba', reemplazo: 'durazno o pera' }],
  chefInicio: 'Hoy hacemos un licuado de guayaba, la fruta con el aroma más delicioso de México.',
  chefFinal: '¡Ese aroma! Un licuado que sabe a tradición.',
  señalesExito: { vista: 'Color rosa pálido con puntos de semillas.', olor: 'Aroma intenso a guayaba.', textura: 'Cremosa y ligeramente ácida.' },
  rescates: [
    { problema: 'Quedó con semillas', solucion: 'Cuela el licuado con un colador fino.' },
    { problema: 'Sabe muy ácido', solucion: 'Agrega más azúcar o un plátano para endulzar.' },
  ]
};