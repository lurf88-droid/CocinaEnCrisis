// data/recetas/mexicana/birria-tijuana.ts
import type { Receta } from '@/types/receta';

export const BIRRIA_TIJUANA: Receta = {
  id: 'birria-tijuana',
  titulo: 'Birria de res estilo Tijuana',
  imagen: require('../../../assets/images/recetas/birria-tijuana.webp'),
  descripcion:
    'Carne de res (diezmillo o chamorro) cocida lentamente en una salsa de chiles guajillo, ancho y especias, hasta que se deshebra sola. Se sirve en consomé caliente con cebolla, cilantro y limón, o en tacos dorados con queso. Una técnica de cocción larga que enseña a hacer una salsa madre de chiles y a construir un consomé profundo a partir de la carne y sus huesos.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'cocción larga en salsa de chiles',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 8,
  tiempoMinutos: 180,
  dificultad: 'media',
  ingredientes: [
    { id: 'carne_res', cantidad: 1.5, unidad: 'kg' },
    { id: 'chile_guajillo', cantidad: 6, unidad: 'pieza' },
    { id: 'chile_ancho', cantidad: 4, unidad: 'pieza' },
    { id: 'chile_pasilla', cantidad: 2, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 2, unidad: 'pieza' },
    { id: 'ajo', cantidad: 6, unidad: 'pieza' },
    { id: 'jitomate', cantidad: 2, unidad: 'pieza' },
    { id: 'vinagre', cantidad: 0.125, unidad: 'litro' },
    { id: 'oregano_seco', cantidad: 0.008, unidad: 'kg' },
    { id: 'comino', cantidad: 0.005, unidad: 'kg' },
    { id: 'pimienta_negra', cantidad: 0.005, unidad: 'kg' },
    { id: 'laurel', cantidad: 3, unidad: 'pieza' },
    { id: 'sal', cantidad: 0.025, unidad: 'kg' },
    { id: 'tortilla_maiz', cantidad: 24, unidad: 'pieza' },
  ],
  aprendizajes: [
    'elaboración de una salsa madre de chiles',
    'cocción larga de res',
    'construcción de un consomé',
    'equilibrio entre acidez y profundidad',
    'cocina de la frontera norte',
  ],
  tecnicas: ['salsa-roja', 'coccion-larga', 'rehidratar-chiles', 'equilibrio-sabores'],
  pasos: [
    {
      numero: 1,
      titulo: 'Tuesta y rehidrata los chiles',
      descripcion:
        'Tuesta los chiles guajillo, ancho y pasilla 30 segundos por lado en comal caliente. Rehidrata en agua caliente 15 minutos. Escurre, reserva el agua.',
      tiempo: '20 minutos',
      consejo:
        'No los tuestes más de 30 segundos: se queman y amargan.',
      porQue:
        'El tueste desarrolla los aromas del chile.',
      mensajeChef:
        'El chile se tuesta, no se quema.',
      señalCorrecta:
        'Chiles flexibles, color oscuro, aroma dulce.',
      errorEvitar:
        'Tostar en exceso: amargor imposible de corregir.',
    },
    {
      numero: 2,
      titulo: 'Prepara la salsa madre',
      descripcion:
        'Licua los chiles con jitomate, ajo, cebolla, vinagre, orégano, comino, pimienta y un poco del agua de rehidratación. Cuela.',
      tiempo: '10 minutos',
      consejo:
        'Cuela la salsa para textura lisa. Si quieres más rusticidad, no cueles.',
      porQue:
        'La salsa madre define el sabor del consomé.',
      mensajeChef:
        'La salsa madre es el alma de la birria.',
      señalCorrecta:
        'Salsa espesa, color rojo oscuro, aromática.',
      errorEvitar:
        'No colar si vas a servir en tacos (queda con textura irregular).',
    },
    {
      numero: 3,
      titulo: 'Cocción larga de la carne',
      descripcion:
        'Coloca la carne en una olla grande con la salsa madre, laurel, sal y suficiente agua para cubrir. Cocina a fuego bajo 2.5-3 horas, hasta que la carne se deshebra sola.',
      tiempo: '2.5-3 horas',
      consejo:
        'No lo hiervas fuerte: el hervor violento endurece la carne. Mantén un hervor suave.',
      porQue:
        'La cocción lenta rompe el colágeno y hace que la carne se deshebra.',
      mensajeChef:
        'La carne se cocina con tiempo, no con prisa.',
      señalCorrecta:
        'Carne que se deshebra con tenedor, consomé aromático, color rojo profundo.',
      errorEvitar:
        'Hervor violento o poco tiempo de cocción.',
    },
    {
      numero: 4,
      titulo: 'Sirve en consomé o en tacos',
      descripcion:
        'Sirve la carne en plato hondo con consomé caliente, cebolla, cilantro y limón. O deshebra la carne y sirve en tacos dorados con queso y consomé aparte.',
      tiempo: '5 minutos',
      consejo:
        'El consomé se sirve muy caliente. El contraste con la carne fría es parte de la experiencia.',
      porQue:
        'El consomé concentra todo el sabor de la cocción.',
      mensajeChef:
        'La birria se sirve con consomé: es la mitad del plato.',
      señalCorrecta:
        'Consomé rojo, brillante, con aroma a chile y especias.',
      errorEvitar:
        'Servir sin consomé (pierdes la mitad de la experiencia).',
    },
  ],
  historiaChef:
    'La birria es un platillo originario de Jalisco, pero la versión de Tijuana se popularizó en la frontera a finales del siglo XX. La técnica de cocer carne en salsa de chiles es prehispánica; el uso de especias (comino, pimienta, orégano) es aportación española. En Tijuana se sirve con consomé y se come en tacos dorados, una innovación de la cocina de la frontera.',
  trucoChef:
    'La carne debe ser con hueso (diezmillo, chamorro, espinazo). El hueso da cuerpo al consomé. Si usas carne sin hueso, el consomé queda aguado. El vinagre es clave: da acidez que equilibra la grasa.',
  tip:
    'La birria sabe mejor al día siguiente. Puedes prepararla con un día de anticipación y recalentar el consomé. Acompaña con cebolla morada curtida y limones.',
  sustituciones: [
    { falta: 'carne_res', reemplazo: 'carne de cerdo o una mezcla de res y cerdo' },
    { falta: 'chile_pasilla', reemplazo: 'chile guajillo adicional' },
    { falta: 'vinagre', reemplazo: 'jugo de limón o naranja agria' },
  ],
  chefInicio:
    'Hoy vas a preparar una birria de res estilo Tijuana: carne cocida lentamente en una salsa de chiles, servida en consomé o en tacos dorados. Un plato de la frontera que huele a chile tostado y a especias.',
  chefFinal:
    'Listo. Tienes una birria con carne tierna, consomé aromático y ese sabor profundo de la frontera. ¡A armar los tacos!',
  erroresComunes: [
    'Hervor violento (endurece la carne)',
    'Poco tiempo de cocción (carne dura)',
    'No colar la salsa (textura irregular)',
    'Servir sin consomé',
  ],
  señalesExito: {
    vista: 'Carne deshebrada, consomé rojo brillante, cebolla y cilantro al lado.',
    olor: 'Aroma a chile tostado, comino y especias.',
    textura: 'Carne que se deshebra con tenedor, consomé con cuerpo.',
  },
  rescates: [
    {
      problema: 'La carne quedó dura',
      solucion:
        'Falta tiempo de cocción. Sigue cocinando a fuego bajo 30 minutos más. Si ya está muy tarde, deshebra la carne y sirve en tacos con consomé aparte.',
    },
    {
      problema: 'El consomé quedó aguado',
      solucion:
        'Falta hueso o cocción. Añade huesos y reduce a fuego medio hasta que espese ligeramente.',
    },
  ],
  tags: ['mexicana', 'tijuana', 'birria', 'res', 'coccion-larga', 'frontera'],
  popularidad: 96,
};