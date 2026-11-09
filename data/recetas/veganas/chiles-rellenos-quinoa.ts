import type { Receta } from '@/types/receta';

export const CHILES_RELLENOS_QUINOA: Receta = {
  id: 'chiles-rellenos-quinoa',
  titulo: 'Chiles rellenos de quinoa',
  imagen: require('../../../assets/images/recetas/veganas/chiles-rellenos-quinoa.webp'),
  descripcion: 'Chiles poblanos asados rellenos de quinoa con elote y calabacita, bañados en salsa de jitomate. El clásico mexicano en versión plant-based, sin capear y sin queso.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'asado de chiles poblanos y relleno de quinoa',
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 50,
  dificultad: 'media',
  nivelChef: 3,
  aprendizajes: ['asar chiles poblanos', 'quinoa como proteína', 'rellenos veganos'],
  ingredientes: [
    { id: 'chile_poblano', cantidad: 4, unidad: 'pieza' },
    { id: 'quinoa', cantidad: 0.150, unidad: 'kg' },
    { id: 'elote', cantidad: 1, unidad: 'pieza' },
    { id: 'calabacita', cantidad: 0.150, unidad: 'kg' },
    { id: 'jitomate', cantidad: 0.500, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 0.100, unidad: 'kg' },
    { id: 'ajo', cantidad: 2, unidad: 'pieza' },
    { id: 'aceite_vegetal', cantidad: 0.020, unidad: 'litro' },
    { id: 'sal', cantidad: 0.003, unidad: 'kg' },
    { id: 'oregano', cantidad: 0.003, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Asa los chiles',
      descripcion: 'Asa los chiles poblanos directamente sobre la flama hasta que la piel esté negra por completo. Envuelve en plástico 5 minutos y pela.',
      tiempo: '12 minutos',
      consejo: 'El vapor del plástico facilita pelarlos sin romper la carne.',
      nivelImportancia: 'critico',
      señalCorrecta: 'Piel negra en toda la superficie y carne firme.',
    },
    {
      numero: 2,
      titulo: 'Cuece la quinoa',
      descripcion: 'Lava la quinoa tres veces. Cuece en 2 tazas de agua por 15 minutos hasta que el grano se abra.',
      tiempo: '18 minutos',
      porQue: 'Lavar la quinoa elimina la saponina, una capa amarga natural.',
    },
    {
      numero: 3,
      titulo: 'Prepara el relleno',
      descripcion: 'Sofríe cebolla y ajo, agrega elote y calabacita en cubos. Incorpora la quinoa y sazona con orégano y sal.',
      tiempo: '8 minutos',
      chefPregunta: '¿Por qué la quinoa se considera un pseudocereal?',
      respuestaEsperada: 'Porque no pertenece a la familia de las gramíneas como el trigo o el arroz, sino a los amarantáceos; botánicamente es una semilla.',
    },
    {
      numero: 4,
      titulo: 'Rellena los chiles',
      descripcion: 'Abre cada chile por un lado y rellena con la mezcla de quinoa. Cierra con un palillo si es necesario.',
      tiempo: '5 minutos',
    },
    {
      numero: 5,
      titulo: 'Baña con salsa y hornea',
      descripcion: 'Licúa jitomate con ajo y cebolla, cuece 8 minutos. Baña los chiles y hornea 10 minutos a 180°C.',
      tiempo: '18 minutos',
    }
  ],
  tip: 'Puedes asar los chiles el día anterior y guardarlos en refri en un recipiente cerrado.',
  ahorro: 'La quinoa rinde 3 veces su volumen y cuesta menos que el queso para rellenar.',
  errorComun: 'No escurrir bien los chiles después de asar: sueltan agua y aguadan la salsa.',
  popularidad: 84,
  tags: ['vegano', 'vegetariano', 'sin_lacteos', 'mexicano', 'alto_proteina', 'sin_gluten'],
 
  historiaChef: 'Los chiles rellenos son de los platillos más antiguos de México, ya documentados en el Códice Florentino. La versión con quinoa es una reinvención urbana que se volvió tendencia en restaurantes veganos de la Roma.',
  trucoChef: 'Un toque de canela en la salsa de jitomate realza el dulzor natural del chile poblano.',
  sustituciones: [
    { falta: 'quinoa', reemplazo: 'arroz integral o lentejas cocidas' },
    { falta: 'chile_poblano', reemplazo: 'chile anaheim o pimiento morrón grande' }
  ],
  chefInicio: 'Chiles rellenos sin queso, sin capear, sin carne. Puro sabor vegetal.',
  chefFinal: '¡Increíble! El chile se come con todo y relleno y no le falta nada.',
  señalesExito: {
    vista: 'Chiles verdes brillantes bañados en salsa roja, relleno visible.',
    olor: 'Aroma a chile asado y jitomate cocido.',
    textura: 'Chile suave, quinoa al dente, salsa espesa.',
  },
  rescates: [
    { problema: 'Chiles se rompieron al pelar', solucion: 'No importa: rellénalos igual y quedan tipo "chiles rotos", se ven rústicos y ricos.' },
    { problema: 'Quinoa quedó dura', solucion: 'Agrega ¼ taza de agua y tapa 5 minutos más a fuego bajo.' }
  ]
};