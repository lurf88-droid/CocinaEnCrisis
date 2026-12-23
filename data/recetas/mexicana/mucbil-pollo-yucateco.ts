import type { Receta } from '@/types/receta';

export const MUCBIL_POLLO_YUCATECO: Receta = {
  id: 'mucbil-pollo-yucateco',
  titulo: 'Mucbil pollo yucateco (pibipollo)',
  imagen: require('../../../assets/images/recetas/mucbil-pollo-yucateco.webp'),
  descripcion:
    'Un tamal ceremonial de gran formato, originario de la península de Yucatán. Se elabora con una masa de maíz enriquecida con manteca de cerdo y caldo, que se rellena con un guiso de pollo y cerdo (el kol) condimentado con achiote y especias, y se envuelve en hojas de plátano para cocerse lentamente. Tradicionalmente se entierra en un horno de tierra (pib) y es el plato central del Hanal Pixán (Día de Muertos). Un reto de paciencia que enseña a equilibrar masas, a cocer al vapor/vaporización y a dominar una técnica de herencia maya.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'elaboración de masa y cocción lenta de un tamal de gran formato envuelto en hoja de plátano',
  nivelChef: 5,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 12,
  tiempoMinutos: 240, // 4 horas (incluye cocción)
  dificultad: 'chef',
  ingredientes: [
    // --- Para la masa ---
    { id: 'masa_maiz', cantidad: 1, unidad: 'kg' },
    { id: 'manteca_cerdo', cantidad: 0.5, unidad: 'kg' },
    { id: 'sal', cantidad: 0.015, unidad: 'kg' },
    { id: 'chile_xcatic', cantidad: 2, unidad: 'pieza' }, // opcional, para dar color y sabor a la masa
    // --- Para el relleno (kol) ---
    { id: 'pollo', cantidad: 1, unidad: 'kg' }, // pechuga o piezas
    { id: 'filete_cerdo', cantidad: 0.5, unidad: 'kg' }, // pulpa o pierna en trozos
    { id: 'jitomate', cantidad: 0.5, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 0.15, unidad: 'kg' },
    { id: 'achiote', cantidad: 0.05, unidad: 'kg' },
    { id: 'ajo', cantidad: 4, unidad: 'pieza' },
    { id: 'pimienta_negra', cantidad: 0.01, unidad: 'kg' },
    { id: 'oregano_seco', cantidad: 0.01, unidad: 'kg' },
    { id: 'epazote', cantidad: 0.01, unidad: 'kg' },  // 10 hojas ≈ 10 g
    { id: 'pimiento_morron', cantidad: 1, unidad: 'pieza' },
    { id: 'chile_habanero', cantidad: 1, unidad: 'pieza' }, // opcional, para un toque de picor
    { id: 'frijol_espelon', cantidad: 0.2, unidad: 'kg' }, // opcional, pero tradicional
    { id: 'agua', cantidad: 2, unidad: 'litro' }, // para cocer las carnes
    // --- Para envolver ---
    { id: 'hoja_platano', cantidad: 4, unidad: 'pieza' }, // grandes, pasadas por fuego
  ],
  aprendizajes: [
    'elaboración de masa para tamal de gran formato',
    'cocción de carnes para un guiso (kol)',
    'espesado de caldo con masa',
    'armado y envuelto en hoja de plátano',
    'cocción lenta en horno o vaporera',
    'técnica de herencia maya (pib)',
  ],
  tecnicas: [
    'amasado',
    'coccion-de-carnes',
    'espesado-con-masa',
    'envuelto-en-hoja',
    'coccion-lenta',
    'vaporizacion',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Cuece las carnes y prepara el caldo',
      descripcion:
        'En una olla grande, coloca el pollo, el cerdo, los ajos, el orégano y sal. Cubre con el agua y hierve a fuego medio-bajo durante aproximadamente 1 hora, o hasta que las carnes estén bien cocidas y tiernas. Retira las carnes, deshébralas y córtalas en trozos. Cuela el caldo y resérvalo.',
      tiempo: '1 hora',
      consejo:
        'No tires el caldo de cocción: es la base del sabor del relleno y de la masa. Si usas pechuga de pollo, no la sobrecuezas para que no se seque.',
      porQue:
        'El caldo concentra los sabores de la carne y las especias, y será el líquido que dará humedad y sabor tanto al relleno como a la masa.',
      mensajeChef:
        'El caldo es el alma del Mucbil Pollo. Todo lo que hagas después dependerá de él.',
      señalCorrecta:
        'Carnes tiernas y jugosas, caldo sabroso y ligeramente dorado.',
      errorEvitar:
        'Cocer las carnes en exceso hasta que se deshagan, o no sazonar el caldo.',
    },
    {
      numero: 2,
      titulo: 'Prepara el kol (el relleno espeso)',
      descripcion:
        'En una sartén grande, calienta un poco de manteca y sofríe la cebolla y el ajo picados hasta que transparenten. Agrega el jitomate picado, el chile dulce en tiras, el chile habanero (si lo usas) y el epazote. Cocina unos minutos. Incorpora la pasta de achiote disuelta en un poco de caldo, la pimienta y el orégano. Añade las carnes deshebradas y el frijol espelón (si lo usas). Vierte el caldo restante y cocina a fuego medio. Para espesar, disuelve un poco de masa de maíz en agua fría y agrégala en hilo, moviendo constantemente, hasta que el guiso tenga una consistencia espesa, como de atole. Prueba y ajusta la sal.',
      tiempo: '30 minutos',
      consejo:
        'El kol debe quedar espeso, no aguado. La masa diluida es el espesante tradicional. Agrégala en hilo para evitar grumos.',
      porQue:
        'El kol es el corazón del Mucbil Pollo. Su consistencia espesa asegura que el relleno no humedezca demasiado la masa durante la cocción.',
      mensajeChef:
        'El kol se espesa con paciencia, moviendo sin parar.',
      señalCorrecta:
        'Guiso espeso, con trozos de carne y verduras visibles, aroma a achiote y especias.',
      errorEvitar:
        'Dejar el kol aguado (la masa se deshace) o agregar la masa de golpe (se forman grumos).',
    },
    {
      numero: 3,
      titulo: 'Prepara la masa',
      descripcion:
        'En un tazón grande, mezcla la masa de maíz con la manteca de cerdo derretida y la sal. Agrega poco a poco el caldo reservado (de la cocción de las carnes) y amasa hasta obtener una masa suave, húmeda y maleable, que no se pegue en las manos. Si lo deseas, incorpora el chile xcatic finamente picado para dar color y sabor.',
      tiempo: '15 minutos',
      consejo:
        'La masa debe quedar húmeda pero no pegajosa. Si está muy seca, agrega más caldo; si está muy aguada, agrega más masa.',
      porQue:
        'La manteca aporta grasa y suavidad, mientras que el caldo da sabor y humedad. Una masa bien amasada se extiende sin romperse y cuece de manera uniforme.',
      mensajeChef:
        'La masa se amasa con las manos y con paciencia. El caldo es su secreto.',
      señalCorrecta:
        'Masa suave, uniforme, que se moldea fácilmente y no se pega.',
      errorEvitar:
        'Masa seca (se agrieta) o demasiado húmeda (se pegajosa y no se sostiene).',
    },
    {
      numero: 4,
      titulo: 'Forra el molde con hojas de plátano',
      descripcion:
        'Pasa las hojas de plátano por la llama de la estufa o sobre un comal caliente para suavizarlas. Forra un molde para hornear (cuadrado o redondo, de aproximadamente 20 cm de lado y 6-7 cm de profundidad) con las hojas, asegurándote de que sobresalgan por los bordes. Coloca la parte brillante de la hoja hacia arriba.',
      tiempo: '10 minutos',
      consejo:
        'Pasar las hojas por el fuego las hace flexibles y evita que se rompan al forrar el molde. Deja que sobresalgan lo suficiente para poder cubrir el tamal después.',
      porQue:
        'La hoja de plátano es la envoltura tradicional. Aporta un aroma vegetal y ligeramente ahumado, y protege la masa durante la cocción.',
      mensajeChef:
        'Las hojas de plátano son el papel de regalo del Mucbil Pollo.',
      señalCorrecta:
        'Molde completamente forrado, sin huecos, con hojas que sobresalen por los bordes.',
      errorEvitar:
        'Usar hojas secas o rígidas (se rompen) o no dejar suficiente hoja para cubrir después.',
    },
    {
      numero: 5,
      titulo: 'Arma el Mucbil Pollo',
      descripcion:
        'Extiende una capa gruesa de masa (aproximadamente dos tercios de la masa total) en el fondo y las paredes del molde forrado. Presiona ligeramente para que se adhiera. Vierte el kol (el relleno) en el centro, dejando un borde de masa. Cubre el relleno con el tercio de masa restante, extendiéndola sobre una hoja de plátano y colocándola encima (con la masa hacia abajo). Sella bien los bordes. Dobla las hojas de plátano que sobresalen hacia dentro para cubrir completamente el tamal.',
      tiempo: '15 minutos',
      consejo:
        'No sobrellenes el molde: el relleno debe quedar contenido. Sella bien los bordes de masa para que el relleno no se escape durante la cocción.',
      porQue:
        'El armado en capas (masa-relleno-masa) es lo que define al Mucbil Pollo. La masa superior actúa como "tapa" y sella los jugos del relleno.',
      mensajeChef:
        'El Mucbil Pollo se arma como una pequeña fortaleza: todo debe quedar bien sellado.',
      señalCorrecta:
        'Molde lleno, relleno cubierto por masa, hojas dobladas sobre el tamal.',
      errorEvitar:
        'Dejar huecos en la masa (el relleno se escapa) o no sellar bien los bordes.',
    },
    {
      numero: 6,
      titulo: 'Cuece el Mucbil Pollo',
      descripcion:
        'Opción tradicional (pib): Cava un hoyo en la tierra, coloca leña y piedras, enciende y espera a que se formen brasas y las piedras estén muy calientes. Retira las brasas y piedras, coloca el molde con el Mucbil Pollo, cúbrelo con hojas de plátano, luego con las piedras calientes y tierra. Deja cocer durante 4-5 horas.\nOpción horno: Precalienta el horno a 180°C. Coloca el molde (sin las hojas que sobresalen, o con ellas) en una charola y hornea durante aproximadamente 2 horas, o hasta que la masa esté bien cocida y firme al tacto.',
      tiempo: '2 horas (horno) / 4-5 horas (pib)',
      consejo:
        'En horno, revisa a la hora y media. Si la superficie se dora demasiado, cubre con papel aluminio. La masa debe estar firme y un palillo insertado en el centro debe salir limpio.',
      porQue:
        'La cocción lenta y uniforme permite que la masa se cueza completamente y que el relleno se integre, sin que se seque en exceso.',
      mensajeChef:
        'El Mucbil Pollo se cuece con tiempo. La prisa es enemiga de la masa.',
      señalCorrecta:
        'Masa firme, ligeramente dorada, que se despega de las hojas. Palillo limpio al insertarlo.',
      errorEvitar:
        'Hornear a temperatura muy alta (se dora por fuera y queda crudo por dentro) o no cocer el tiempo suficiente.',
    },
    {
      numero: 7,
      titulo: 'Reposa y sirve',
      descripcion:
        'Retira el Mucbil Pollo del horno o del pib y déjalo reposar durante 20-30 minutos antes de desmoldar. Desdobla las hojas de plátano con cuidado. Corta en porciones, como si fuera un pastel. Sirve caliente, acompañado de cebolla morada curtida con chile habanero y, si se desea, salsa de jitomate asado (chiltomate).',
      tiempo: '30 minutos',
      consejo:
        'El reposo es fundamental: permite que la masa se asiente y que el relleno se concentre, facilitando el corte. No lo desmoldes caliente o se desmoronará.',
      porQue:
        'El reposo permite que los jugos del relleno se redistribuyan y que la masa adquiera la firmeza necesaria para cortarse en porciones limpias.',
      mensajeChef:
        'El Mucbil Pollo se sirve con generosidad, como se sirve una tradición.',
      señalCorrecta:
        'Tamal firme, que se corta en porciones que mantienen su forma, con el relleno visible en el centro.',
      errorEvitar:
        'Desmoldar caliente (se rompe) o servir sin acompañamientos frescos.',
    },
  ],
  historiaChef:
    'El Mucbil Pollo, también conocido como pibipollo o mukbil pollo, es el platillo ceremonial más importante de la península de Yucatán. Su nombre proviene del maya: mukbil significa "algo que debe ser enterrado", en referencia a su cocción bajo tierra en el horno maya llamado pib. Su origen se remonta a la época prehispánica, cuando se preparaba con pavo o guajolote, y estaba ligado a rituales agrícolas y de culto a los muertos. Con la llegada de los españoles, se incorporaron el cerdo, la manteca y especias del Viejo Mundo, dando forma al plato que conocemos hoy. Es el centro absoluto del Hanal Pixán (la celebración yucateca del Día de Muertos), donde se coloca en los altares como ofrenda para los difuntos. La tradición dicta que se come con chocolate caliente y se comparte en familia, reafirmando los lazos comunitarios. Su preparación es un acto colectivo que se transmite de generación en generación.',
  trucoChef:
    'La clave está en dos cosas: una masa bien hidratada (ni seca ni pegajosa) y un kol (relleno) bien espeso. Si el relleno está aguado, humedecerá la masa y el tamal no cuajará. Si no tienes horno de tierra (pib), el horno tradicional a 180°C funciona perfectamente. Otra opción es cocerlo al vapor en una vaporera grande, aunque el sabor no será el mismo. Para un toque más auténtico, añade un poco de chile xcatic picado a la masa.',
  tip: 'El Mucbil Pollo se puede preparar con un día de anticipación y recalentar suavemente en el horno antes de servir. Acompaña con cebolla morada curtida con chile habanero (xnipec) y chocolate caliente batido, como manda la tradición yucateca.',
  sustituciones: [
    { falta: 'pollo', reemplazo: 'pavo o guajolote (la proteína original), o una mezcla de pollo y cerdo' },
    { falta: 'frijol_espelon', reemplazo: 'frijol negro o bayo cocido (el sabor cambia, pero la textura es similar)' },
    { falta: 'hoja_platano', reemplazo: 'hojas de maíz (para tamales) o papel aluminio (menos aromático, pero funcional)' },
    { falta: 'achiote', reemplazo: 'achiote molido diluido en un poco de aceite' },
  ],
  chefInicio:
    'Hoy vas a preparar un Mucbil Pollo, el tamal ceremonial de Yucatán. Vamos a cocer carnes, a preparar un relleno espeso (el kol), a amasar una masa con caldo y manteca, y a cocerlo lentamente envuelto en hojas de plátano. Es un plato de paciencia y de historia, el corazón del Hanal Pixán.',
  chefFinal:
    'Listo. Tienes un Mucbil Pollo digno de una ofrenda: masa firme y esponjosa, relleno jugoso y aromático, y un envoltorio de hoja de plátano que huele a tradición. Un pedazo de Yucatán en tu mesa.',
  erroresComunes: [
    'Masa demasiado seca o demasiado húmeda',
    'Relleno (kol) aguado, que humedece la masa',
    'No sellar bien los bordes de masa (el relleno se escapa)',
    'Hornear a temperatura muy alta (se dora por fuera y queda crudo por dentro)',
    'Desmoldar caliente (el tamal se desmorona)',
  ],
  señalesExito: {
    vista: 'Tamal de gran formato, de color ligeramente dorado, que se corta en porciones limpias y muestra las capas de masa y relleno.',
    olor: 'Aroma a masa de maíz, manteca, achiote, especias y un ligero toque ahumado de la hoja de plátano.',
    textura: 'Masa firme pero esponjosa, húmeda y sabrosa. Relleno espeso y jugoso, con trozos de carne visibles.',
  },
  rescates: [
    {
      problema: 'La masa quedó cruda en el centro',
      solucion: 'Se coció a temperatura muy alta o por poco tiempo. Cubre el tamal con papel aluminio y hornea a 160°C por 30 minutos más, o hasta que un palillo salga limpio.',
    },
    {
      problema: 'El relleno se escapó por los lados',
      solucion: 'No se sellaron bien los bordes de masa. Para la próxima, presiona firmemente los bordes para unirlos. Si ya se escapó, sirve el tamal con el relleno que quedó en el fondo del molde.',
    },
    {
      problema: 'La masa quedó muy dura o seca',
      solucion: 'Faltó caldo en la masa o se horneó demasiado. La próxima vez, ajusta la humedad de la masa y revisa la cocción. Si ya está dura, córtala en rebanadas y recalienta con un poco de caldo o salsa.',
    },
  ],
  tags: [
    'mexicana',
    'yucatan',
    'peninsula',
    'mucbil-pollo',
    'pibipollo',
    'tamal',
    'hanal-pixan',
    'dia-de-muertos',
    'maya',
    'ceremonial',
  ],
  popularidad: 97,
};