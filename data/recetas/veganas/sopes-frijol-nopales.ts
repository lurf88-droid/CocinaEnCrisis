import type { Receta } from '@/types/receta';

export const SOPES_FRIJOL_NOPALES: Receta = {
  id: 'sopes-frijol-nopales',
  titulo: 'Sopes de frijol con nopales',
  imagen: require('../../../assets/images/recetas/veganas/sopes-frijol-nopales.webp'),
  descripcion: 'Sopes de masa azul rellenos de frijol negro y cubiertos con nopales asados, cebolla morada y salsa verde. Un clásico de mercado mexicano en versión vegana.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'amasado de masa y asado de nopales',
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 3,
  tiempoMinutos: 30,
  dificultad: 'facil',
  nivelChef: 2,
  aprendizajes: ['hacer sopes desde cero', 'asar nopales', 'salsa verde básica'],
  ingredientes: [
    { id: 'masa_maiz', cantidad: 0.300, unidad: 'kg' },
    { id: 'frijol_negro', cantidad: 0.200, unidad: 'kg' },
   { id: 'nopal', cantidad: 0.300, unidad: 'kg' },
    { id: 'cebolla_morada', cantidad: 0.080, unidad: 'kg' },
    { id: 'tomate_verde', cantidad: 0.300, unidad: 'kg' },
    { id: 'chile_serrano', cantidad: 2, unidad: 'pieza' },
    { id: 'cilantro', cantidad: 0.020, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.020, unidad: 'litro' },
    { id: 'sal', cantidad: 0.004, unidad: 'kg' },
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara la masa',
      descripcion: 'Amasa la masa de maíz con agua tibia y sal hasta obtener consistencia suave y moldeable.',
      tiempo: '8 minutos',
      consejo: 'Si la masa se agrieta al formar bolitas, agrega una cucharada de agua.',
      nivelImportancia: 'clave',
      señalCorrecta: 'Masa tersa que no se pega a las manos.',
    },
    {
      numero: 2,
      titulo: 'Forma los sopes',
      descripcion: 'Haz bolitas del tamaño de una pelota de golf, aplánalas y pellizca las orillas para formar el borde.',
      tiempo: '6 minutos',
    },
    {
      numero: 3,
      titulo: 'Cocina los sopes',
      descripcion: 'Cocina en comal caliente por 2 minutos de cada lado. Retira y reserva.',
      tiempo: '8 minutos',
      porQue: 'La doble cocción (comal + fritura ligera) crea una costra que sostiene el relleno.',
    },
    {
      numero: 4,
      titulo: 'Asa los nopales',
      descripcion: 'Asa los nopales en comal 5 minutos por lado. Retira, corta en tiras y sazona con sal.',
      tiempo: '10 minutos',
    },
    {
      numero: 5,
      titulo: 'Salsa y ensamble',
      descripcion: 'Licúa tomate verde, chile serrano y ajo. Sirve los sopes con frijol, nopales, cebolla morada en rodajas, cilantro y salsa.',
      tiempo: '5 minutos',
      chefPregunta: '¿Por qué los nopales sueltan baba?',
      respuestaEsperada: 'Por sus mucílagos, un tipo de fibra soluble que actúa como espesante natural y es benéfico para el sistema digestivo.',
    }
  ],
  tip: 'Puedes formar y cocer los sopes el día anterior, solo recaliéntalos en comal.',
  ahorro: 'Un kilo de masa rinde para 12 sopes: menos de $3 MXN por unidad.',
  errorComun: 'Masa muy aguada: los sopes se aguadan y no se sostienen.',
  popularidad: 85,
  tags: ['vegano', 'vegetariano', 'sin_lacteos', 'mexicano', 'antojito', 'economico'],
  tipoComida: 'barata',
  historiaChef: 'El sope nació en el Bajío y se popularizó en los mercados de la CDMX como antídoto contra el hambre. La combinación frijol-nopal es la más antigua: pura cocina prehispánica.',
  trucoChef: 'Unta un poco de aceite en las manos al formar los sopes: no se pegarán a la masa.',
  sustituciones: [
    { falta: 'nopal', reemplazo: 'calabacita asada o flor de calabaza' },
    { falta: 'frijol_negro', reemplazo: 'frijol pinto o bayo' }
  ],
  chefInicio: 'Sopes con las manos, del comal al plato. Puro México vegano.',
  chefFinal: 'Estos sopes no le piden nada a los del mercado. ¡A darles una mordida!',
  señalesExito: {
    vista: 'Sopes con borde levantado, frijol negro y nopales verdes encima.',
    olor: 'Aroma a comal, masa tostada y nopal asado.',
    textura: 'Borde crujiente, frijol cremoso, nopal firme.',
  },
  rescates: [
    { problema: 'Masa se agrieta al formar', solucion: 'Agrega 2 cucharadas de agua tibia y amasa 1 minuto más.' },
    { problema: 'Nopales muy babosos', solucion: 'Asar en comal seco y luego salar: la sal ayuda a cortar la baba.' }
  ]
};