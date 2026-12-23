import type { Receta } from '@/types/receta';

export const PAMBAZO_TINGA: Receta = {
  id: 'pambazo-tinga',

  titulo: 'Pambazo de tinga tradicional',

  imagen: require('../../../assets/images/recetas/pambazo-tinga.webp'),

  descripcion:
    'Un clásico callejero mexicano: pan de pambazo bañado en salsa roja de chile guajillo y relleno de tinga de pollo casera. La combinación perfecta entre un pan crujiente por fuera, suave por dentro, y un relleno jugoso con carácter. Aprenderás a controlar el tiempo de baño del pan, una de las técnicas más importantes de la cocina callejera mexicana.',

  // 🌎 IDENTIDAD CULINARIA
  cocina: 'mexicana',

  tecnicaPrincipal: 'sellado de pan, baño en salsa de guajillo y fritura controlada',

  nivelChef: 3,

  categoria: 'comida',
  rolCulinario: 'plato_principal',

  // 👥 DATOS
  porciones: 4,

  tiempoMinutos: 50,

  dificultad: 'media',

  ingredientes: [
  { id: 'pan_bolillo', cantidad: 4, unidad: 'pieza' },
  { id: 'pechuga_pollo', cantidad: 0.4, unidad: 'kg' },
  { id: 'jitomate', cantidad: 0.4, unidad: 'kg' },
  { id: 'cebolla_blanca', cantidad: 0.2, unidad: 'kg' },   // 0.15 + 0.05
  { id: 'ajo', cantidad: 4, unidad: 'pieza' },              // 2 + 2
  { id: 'chipotle_adobado_lata', cantidad: 0.025, unidad: 'kg' },
  { id: 'chile_guajillo', cantidad: 0.06, unidad: 'kg' },
  { id: 'aceite_vegetal', cantidad: 0.25, unidad: 'litro' },
  { id: 'lechuga', cantidad: 0.1, unidad: 'kg' },
  { id: 'crema', cantidad: 0.1, unidad: 'litro' },
  { id: 'queso_fresco', cantidad: 0.15, unidad: 'kg' },
  { id: 'sal', cantidad: 0.008, unidad: 'kg' },
],

  aprendizajes: [
    'cocción y deshebrado de pollo',
    'preparación de tinga tradicional',
    'rehidratación y licuado de chiles secos',
    'control del baño de salsa en el pan',
    'fritura por inmersión controlada',
  ],
tecnicas: ['coccion-proteina', 'deshebrar-pollo', 'rehidratar-chiles', 'bano-salsa', 'fritura'],
  pasos: [
    {
      numero: 1,
      titulo: 'Cocina el pollo para la tinga',
      descripcion:
        'Coloca la pechuga en una olla con agua, sal, un diente de ajo y un trozo de cebolla. Cocina a fuego medio hasta que el pollo se deshebre fácilmente. Retira y desmenuza en tiras medianas. Reserva el caldo.',
      tiempo: '25 minutos',
      consejo:
        'No tires el caldo de cocción. Lo usarás para ajustar la consistencia de la tinga.',
      porQue:
        'El caldo de pollo concentra sabor y colágeno. Añadirlo a la salsa crea una tinga más untuosa.',
      mensajeChef:
        'Cocinar con caldo es cocinar con memoria. Cada ingrediente deja algo en el agua.',
      señalCorrecta:
        'El pollo se deshebra sin esfuerzo con dos tenedores y conserva humedad.',
      errorEvitar:
        'Hervir el pollo a fuego alto: la carne queda dura y seca por fuera.',
    },

    {
      numero: 2,
      titulo: 'Construye la salsa de la tinga',
      descripcion:
        'Asa ligeramente jitomate, cebolla y ajo en un comal o sartén. Licúa con el chipotle adobado y un poco de caldo de pollo. Cocina la mezcla en una sartén con aceite hasta que cambie de color y reduzca.',
      tiempo: '10 minutos',
      consejo:
        'Asar los jitomates antes de licuar intensifica su dulzor natural.',
      porQue:
        'El asado crea reacciones de Maillard que dan profundidad a la salsa.',
      mensajeChef:
        'Una salsa no se apura. Se construye.',
      señalCorrecta:
        'La salsa espesa ligeramente y cambia de color rojo brillante a rojo oscuro.',
      errorEvitar:
        'Agregar el pollo antes de que la salsa haya cocido lo suficiente.',
    },

    {
      numero: 3,
      titulo: 'Integra la tinga',
      descripcion:
        'Agrega el pollo deshebrado a la salsa y cocina a fuego bajo durante 8-10 minutos. Si está seca, añade caldo de pollo poco a poco. Rectifica sal.',
      tiempo: '10 minutos',
      consejo:
        'La tinga debe quedar húmeda pero no aguada. El punto ideal es cuando la salsa cubre el pollo sin escurrir.',
      porQue:
        'La humedad correcta asegura que el relleno no seque el pan durante el armado.',
      mensajeChef:
        'El punto de humedad es lo que separa una tinga casera de una tinga memorable.',
      señalCorrecta:
        'El pollo está cubierto por la salsa y la mezcla mantiene su forma al servir.',
      errorEvitar:
        'Cocinar en exceso hasta que la tinga quede casi seca.',
    },

    {
      numero: 4,
      titulo: 'Prepara la salsa de guajillo para bañar',
      descripcion:
        'Limpia los chiles guajillo (quita rabo y semillas). Remójalos en agua caliente durante 15 minutos. Licúa con ajo, un trozo de cebolla y un poco del agua de remojo. Cuela la mezcla para obtener una salsa tersa.',
      tiempo: '15 minutos',
      consejo:
        'Cuela la salsa. Los restos de piel del chile arruinan la textura del baño.',
      porQue:
        'Una salsa tersa se adhiere de manera uniforme al pan, creando la capa roja característica del pambazo.',
      mensajeChef:
        'Colar no es un lujo. Es lo que separa lo rústico de lo bien hecho.',
      señalCorrecta:
        'La salsa es roja intensa, tersa y de consistencia ligeramente espesa.',
      errorEvitar:
        'Usar poca agua de remojo: la salsa queda demasiado espesa y no baña bien.',
    },

    {
      numero: 5,
      titulo: 'Abre y rellena el pambazo',
      descripcion:
        'Corta cada bolillo por la mitad (como sándwich, sin llegar al fondo). Rellena generosamente con la tinga. Presiona ligeramente para compactar.',
      tiempo: '5 minutos',
      consejo:
        'No sobrecargues. Un pambazo mal relleno se rompe al bañarlo.',
      porQue:
        'El relleno equilibrado mantiene la estructura del pan durante el baño y la fritura.',
      mensajeChef:
        'El equilibrio es lo que hace que un platillo callejero funcione.',
      señalCorrecta:
        'El pan se mantiene cerrado sin necesidad de forzarlo.',
      errorEvitar:
        'Rellenar tanto que el pan se abra al primer baño.',
    },

    {
      numero: 6,
      titulo: 'Baña el pambazo en la salsa de guajillo',
      descripcion:
        'Sumerge cada pambazo en la salsa de guajillo durante 2-3 segundos por cada lado. Escurre ligeramente el exceso. El pan debe quedar cubierto de rojo sin estar empapado.',
      tiempo: '3 minutos',
      consejo:
        'Mueve el pan rápido. Si lo dejas más de 5 segundos por lado, se deshace.',
      porQue:
        'El pan absorbe la salsa superficialmente, creando una costra roja que se vuelve crujiente al freír.',
      mensajeChef:
        'La velocidad también es técnica. En la cocina callejera, cada segundo cuenta.',
      señalCorrecta:
        'El pan está completamente rojo pero mantiene su forma y firmeza.',
      errorEvitar:
        'Dejar el pan demasiado tiempo en la salsa: se deshace y pierde estructura.',
    },

    {
      numero: 7,
      titulo: 'Fríe hasta dorar',
      descripcion:
        'Calienta abundante aceite en una sartén honda a fuego medio-alto. Fríe cada pambazo 2-3 minutos por lado hasta que la corteza esté crujiente. Escurre sobre papel absorbente.',
      tiempo: '8 minutos',
      consejo:
        'El aceite debe estar caliente (175 °C aprox). Si está tibio, el pan absorbe aceite y queda grasoso.',
      porQue:
        'La fritura a temperatura correcta sella la salsa sobre el pan y crea la corteza crujiente característica.',
      mensajeChef:
        'Freír bien es un arte. La temperatura correcta lo cambia todo.',
      señalCorrecta:
        'El pambazo está crujiente por fuera, rojo oscuro uniforme, y al partir se ve el relleno caliente.',
      errorEvitar:
        'Freír a fuego bajo: el pan se llena de aceite y pierde textura.',
    },

    {
      numero: 8,
      titulo: 'Sirve con guarniciones',
      descripcion:
        'Abre ligeramente el pambazo y agrega lechuga picada, crema y queso fresco desmoronado. Sirve inmediatamente.',
      tiempo: '2 minutos',
      consejo:
        'Sirve los pambazos en plato caliente. Se enfrían rápido.',
      porQue:
        'Las guarniciones frescas contrastan con el pan crujiente y el relleno caliente, creando el balance perfecto.',
      mensajeChef:
        'Un pambazo bien servido es una experiencia completa.',
      señalCorrecta:
        'Contraste entre pan crujiente, relleno caliente y guarniciones frías.',
      errorEvitar:
        'Agregar las guarniciones antes de tiempo: se marchitan con el calor.',
    },
  ],

  historiaChef:
    'El pambazo es una de las preparaciones más representativas de la cocina callejera mexicana. Su origen se remonta al siglo XIX, cuando se popularizó como comida económica en los mercados y calles de México. El nombre viene del pan "pambazo" (un bolillo grande y ovalado) y la característica salsa roja de chile guajillo que lo cubre. Es un platillo versátil: puede rellenarse de tinga, picadillo, papa con chorizo, o cualquier guiso casero.',

  trucoChef:
    'Sella el pambazo relleno con un poco de la misma salsa de guajillo en los bordes antes de freír. Esto evita que se abra durante la fritura y mantiene todo el relleno adentro.',

  tip:
    'Si te sobra tinga, congélala en porciones. La tinga del día siguiente sabe mejor y se convierte en un relleno perfecto para pambazos o tacos de emergencia.',

  sustituciones: [
    {
      falta: 'pan_bolillo',
      reemplazo: 'pan de pambazo tradicional o teleras grandes',
    },
    {
      falta: 'pechuga_pollo',
      reemplazo: 'muslo de pollo deshebrado o pierna de pollo cocida y desmenuzada',
    },
    {
      falta: 'chile_guajillo',
      reemplazo: 'chile ancho o chile pasilla (dan color similar)',
    },
    {
      falta: 'chipotle_adobado_lata',
      reemplazo: 'chile chipotle seco remojado o chile mora',
    },
  ],

  chefInicio:
    'Hoy vas a aprender una de las técnicas más apreciadas de la cocina callejera mexicana: bañar un pan en salsa de guajillo sin destruirlo. Es un equilibrio entre velocidad, temperatura y precisión.',

  chefFinal:
    'Excelente trabajo. Ahora sabes que un buen pambazo no es solo cuestión de ingredientes: es control del tiempo, del calor y del baño. Esa técnica la puedes aplicar a cualquier platillo callejero mexicano.',

  erroresComunes: [
    'Dejar el pan demasiado tiempo en la salsa de guajillo (se deshace).',
    'Freír a temperatura baja (el pan se llena de aceite).',
    'Rellenar demasiado el pan (se rompe al bañarlo).',
    'No colar la salsa de guajillo (textura rugosa).',
    'Tinga demasiado seca (el relleno no se integra con el pan).',
  ],

  señalesExito: {
    vista:
      'El pambazo debe estar completamente rojo oscuro por fuera, crujiente, y al partir se ve el relleno jugoso con guarniciones frescas.',
    olor:
      'Aroma de chile guajillo tostado, tinga cocida y un toque de pan frito.',
    textura:
      'Corteza crujiente que cede al morder, pan suave por dentro, relleno húmedo pero no aguado.',
  },

  rescates: [
    {
      problema: 'El pambazo se rompió al bañarlo',
      solucion:
        'Fue por exceso de tiempo en la salsa o por sobrecarga de relleno. Retira el pan inmediatamente, sella con un poco de la misma salsa en los bordes y fríe con cuidado.',
    },
    {
      problema: 'El pan quedó grasoso por fuera',
      solucion:
        'El aceite estaba tibio. Sube la temperatura a 175-180 °C y fríe los siguientes 2-3 minutos por lado hasta que la corteza esté firme.',
    },
    {
      problema: 'La tinga quedó muy seca',
      solucion:
        'Agrega caldo de pollo poco a poco a la sartén y cocina 2 minutos más a fuego bajo. La tinga debe cubrir el pollo sin escurrir.',
    },
    {
      problema: 'La salsa de guajillo quedó muy espesa',
      solucion:
        'Agrega agua de remojo de los chiles poco a poco hasta obtener la consistencia de salsa ligera que cubra el pan sin empaparlo.',
    },
  ],

  tags: [
    'mexicana',
    'pambazo',
    'tinga',
    'comida-callejera',
    'pan',
    'guajillo',
    'tradicional',
    'nivel-intermedio',
  ],

  popularidad: 92,
};