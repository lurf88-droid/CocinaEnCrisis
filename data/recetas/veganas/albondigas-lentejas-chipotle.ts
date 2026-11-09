import type { Receta } from '@/types/receta';

export const ALBONDIGAS_LENTEJAS_CHIPOTLE: Receta = {
  id: 'albondigas-lentejas-chipotle',
  titulo: 'Albóndigas de lentejas en chipotle',
  imagen: require('../../../assets/images/recetas/veganas/albondigas-lentejas-chipotle.webp'),
  descripcion: 'Albóndigas veganas de lentejas cocidas con arroz, bañadas en una salsa cremosa de chipotle y jitomate. Un clásico de las fondas mexicanas que nadie extrañará con carne.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'albóndigas de legumbres y salsa de chipotle',
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 45,
  dificultad: 'media',
  nivelChef: 3,
  aprendizajes: ['albóndigas sin carne', 'aglutinantes veganos', 'salsas cremosas sin crema'],
  ingredientes: [
    { id: 'lentejas', cantidad: 0.200, unidad: 'kg' },
    { id: 'arroz', cantidad: 0.100, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 0.100, unidad: 'kg' },
    { id: 'ajo', cantidad: 3, unidad: 'pieza' },
    { id: 'jitomate', cantidad: 0.500, unidad: 'kg' },
   { id: 'chile_chipotle', cantidad: 0.010, unidad: 'kg' },
    { id: 'harina', cantidad: 0.050, unidad: 'kg' },
    { id: 'comino', cantidad: 0.003, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.030, unidad: 'litro' },
    { id: 'sal', cantidad: 0.004, unidad: 'kg' },
    { id: 'cilantro', cantidad: 0.020, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Cuece las lentejas y el arroz',
      descripcion: 'Cuece las lentejas y el arroz por separado hasta que estén muy suaves. Escurre perfectamente.',
      tiempo: '20 minutos',
      consejo: 'Entre más sequen las lentejas, mejor sostendrán la forma de albóndiga.',
      nivelImportancia: 'clave',
    },
    {
      numero: 2,
      titulo: 'Forma la masa',
      descripcion: 'Machaca las lentejas con el arroz. Agrega cebolla y ajo picados finos, comino, sal y la harina. Mezcla hasta formar una masa moldeable.',
      tiempo: '8 minutos',
      porQue: 'La harina actúa como aglutinante; sin ella las albóndigas se deshacen al freír.',
    },
    {
      numero: 3,
      titulo: 'Forma y dora',
      descripcion: 'Forma bolitas del tamaño de una pelota de golf y dóralas en aceite caliente por todos lados.',
      tiempo: '10 minutos',
      señalCorrecta: 'Costra dorada en toda la superficie y firmeza al voltearlas.',
      nivelImportancia: 'critico',
    },
    {
      numero: 4,
      titulo: 'Prepara la salsa',
      descripcion: 'Licúa jitomate, chipotle, ajo y un trozo de cebolla. Vierte en una olla y cocina 8 minutos hasta que espese.',
      tiempo: '10 minutos',
      chefPregunta: '¿Qué hace el chipotle en adobo diferente al chipotle seco?',
      respuestaEsperada: 'El adobo le da un perfil ahumado-dulce con notas de especias, mientras que el seco es más terroso y concentrado.',
    },
    {
      numero: 5,
      titulo: 'Cocina las albóndigas',
      descripcion: 'Sumérgelas en la salsa caliente y cocina 10 minutos a fuego bajo. Sirve con cilantro fresco.',
      tiempo: '10 minutos',
    }
  ],
  tip: 'Puedes congelar las albóndigas ya doradas y solo bañarlas en salsa el día que las comas.',
  ahorro: 'Rinde para 4 personas con menos de $50 MXN en ingredientes.',
  errorComun: 'No secar bien las lentejas: la masa queda aguada y las albóndigas se desbaratan.',
  popularidad: 87,
  tags: ['vegano', 'vegetariano', 'sin_lacteos', 'mexicano', 'economico', 'alto_proteina'],
  tipoComida: 'barata',
  historiaChef: 'Las albóndigas llegaron a México con los españoles y se mexicanizaron con chipotle. Esta versión vegana nació en las fondas vegetarianas de Coyoacán en los 2010s.',
  trucoChef: 'Añade 1 cucharada de puré de tomate a la masa: intensifica el color y aporta umami.',
  sustituciones: [
    { falta: 'lentejas', reemplazo: 'frijol negro machacado o garbanzo' },
    { falta: 'harina', reemplazo: 'avena molida o pan molido' }
  ],
  chefInicio: 'Albóndigas veganas, sí, sin carne. Y sí, con todo el sabor de la abuela.',
  chefFinal: 'Mira esa salsa. Muerde una y me dices si extrañas la carne. ¡No!',
  señalesExito: {
    vista: 'Albóndigas doradas flotando en salsa roja brillante.',
    olor: 'Aroma a chipotle y jitomate asado con un toque de comino.',
    textura: 'Albóndigas firmes por fuera, suaves por dentro, salsa espesa.',
  },
  rescates: [
    { problema: 'Se deshacen al freír', solucion: 'Agrega 2 cucharadas más de harina y refrigera la masa 15 minutos antes de formar.' },
    { problema: 'Salsa muy líquida', solucion: 'Deja reducir 5 minutos más sin tapa o añade 1 cucharadita de maicena disuelta.' }
  ]
};