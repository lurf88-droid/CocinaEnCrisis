import type { Receta } from '@/types/receta';

export const CHICHARRON_QUESO: Receta = {
  id: 'chicharron-queso',
  titulo: 'Chicharrón de queso con salsa',
  imagen: require('../../../assets/images/recetas/snacks/chicharron-queso.webp'),
  descripcion: 'Costras de queso crujiente, doradas a la plancha, servidas con salsa verde o roja. Un snack bajo en carbohidratos y lleno de sabor.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'dorado de queso a la plancha',
  categoria: 'snack',
 
  porciones: 4,
  tiempoMinutos: 15,
  dificultad: 'facil',
  nivelChef: 1,
  aprendizajes: ['punto de dorado del queso', 'salsas mexicanas'],
  ingredientes: [
    { id: 'queso_oaxaca', cantidad: 0.300, unidad: 'kg' },
    { id: 'tomate_verde', cantidad: 0.200, unidad: 'kg' },
    { id: 'chile_serrano', cantidad: 2, unidad: 'pieza' },
    { id: 'cilantro', cantidad: 0.020, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 0.050, unidad: 'kg' },
    { id: 'limon', cantidad: 1, unidad: 'pieza' },
    { id: 'sal', cantidad: 0.003, unidad: 'kg' },
  ],
  pasos: [
    { numero: 1, titulo: 'Haz la salsa', descripcion: 'Hierve los tomates verdes y chiles. Licúa con cilantro, cebolla y sal.', tiempo: '8 minutos', nivelImportancia: 'clave' },
    { numero: 2, titulo: 'Forma las costras', descripcion: 'Calienta una plancha antiadherente. Coloca puños de queso Oaxaca y aplasta ligeramente.', tiempo: '5 minutos', porQue: 'El queso Oaxaca se derrite y se dora fácilmente, creando una costra crujiente.', señalCorrecta: 'Queso derretido y dorado por ambos lados.', nivelImportancia: 'critico' },
    { numero: 3, titulo: 'Sirve', descripcion: 'Sirve las costras de queso con la salsa verde al lado y unas gotas de limón.', tiempo: '2 minutos' },
  ],
  tip: 'También puedes dorar el queso en el microondas sobre papel encerado.',
  ahorro: 'Rinde para 4 personas por menos de $60 MXN.',
  errorComun: 'Dorar demasiado el queso; se pone duro y amargo.',
  popularidad: 88,
  tags: ['snack', 'botana', 'queso', 'mexicano', 'sin_gluten', 'bajo_carb'],

  historiaChef: 'El chicharrón de queso es una tradición en el norte de México, donde se sirve como botana en las cantinas. Se elabora dorando queso hasta que queda crujiente.',
  trucoChef: 'Un toque de orégano en el queso antes de dorarlo le da un sabor más profundo.',
  sustituciones: [{ falta: 'queso_oaxaca', reemplazo: 'queso manchego o mozzarella' }],
  chefInicio: 'Hoy vamos a hacer chicharrón de queso, una botana crujiente y deliciosa.',
  chefFinal: '¡Dorado, crujiente y con salsa verde!',
  señalesExito: { vista: 'Costras de queso doradas, crujientes.', olor: 'Aroma a queso dorado y salsa verde.', textura: 'Crujiente por fuera, ligeramente elástico por dentro.' },
  rescates: [
    { problema: 'Quedó duro', solucion: 'Retira del fuego antes de que se dore demasiado.' },
    { problema: 'Sabe muy salado', solucion: 'Usa un queso con menos sal o enjuaga antes de dorar.' },
  ]
};
