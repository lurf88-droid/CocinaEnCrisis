import type { Receta } from '@/types/receta';

export const POLLO_PIBIL: Receta = {
  id: 'pollo-pibil',
  titulo: 'Pollo Pibil yucateco',
  imagen: require('../../../assets/images/recetas/pollo-pibil.webp'),
  descripcion:
    'Piezas de pollo marinadas en una pasta de achiote y jugo de naranja agria, con ajo, orégano y especias, y cocidas lentamente envueltas en hojas de plátano. El resultado es una carne tierna, jugosa y profundamente aromática, con ese toque ahumado característico de la técnica del pib. Un plato mestizo que enseña a marinar aves, a usar la hoja de plátano como envoltura y a equilibrar sabores terrosos con acidez cítrica.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'marinado en achiote y cocción lenta envuelto en hoja de plátano',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 6,
  tiempoMinutos: 150, // 30 min activos + 2 h de marinado (mínimo)
  dificultad: 'media',
  ingredientes: [
    // --- Pollo y marinada ---
    { id: 'pollo', cantidad: 1.5, unidad: 'kg' }, // piezas (muslos, piernas, pechuga)
    { id: 'achiote', cantidad: 0.1, unidad: 'kg' }, // 100 g
    { id: 'naranja_agria', cantidad: 0.25, unidad: 'litro' }, // 1 taza de jugo
    { id: 'ajo', cantidad: 4, unidad: 'pieza' },
    { id: 'oregano_seco', cantidad: 0.005, unidad: 'kg' }, // 1 cucharadita
    { id: 'pimienta_negra', cantidad: 0.0025, unidad: 'kg' }, // 1/2 cucharadita
    { id: 'comino', cantidad: 0.0025, unidad: 'kg' }, // 1/2 cucharadita
    { id: 'sal', cantidad: 0.015, unidad: 'kg' },
    // --- Para envolver y acompañar ---
    { id: 'hoja_platano', cantidad: 2, unidad: 'pieza' }, // grandes, pasadas por fuego
    { id: 'cebolla_morada', cantidad: 2, unidad: 'pieza' }, // para curtir
    { id: 'vinagre', cantidad: 0.125, unidad: 'litro' }, // 1/2 taza, para el curtido
    { id: 'chile_habanero', cantidad: 1, unidad: 'pieza' }, // opcional, para el curtido
    { id: 'tortilla_maiz', cantidad: 18, unidad: 'pieza' }, // para servir
    { id: 'aceite_vegetal', cantidad: 0.02, unidad: 'litro' }, // opcional, para engrasar
  ],
  aprendizajes: [
    'marinado de aves en pasta de achiote',
    'uso de la hoja de plátano como envoltura',
    'cocción lenta en horno o pib',
    'elaboración de cebolla morada curtida',
    'equilibrio de sabores terrosos y ácidos',
    'cocina yucateca mestiza',
  ],
  tecnicas: [
    'marinado',
    'envuelto-en-hoja',
    'coccion-lenta',
    'curtido',
    'equilibrio-sabores',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara la marinada de achiote',
      descripcion:
        'En un tazón, disuelve la pasta de achiote en el jugo de naranja agria. Agrega los ajos machacados, el orégano seco, la pimienta negra, el comino y la sal. Mezcla hasta obtener una pasta homogénea y ligeramente espesa. Si está muy densa, añade un poco más de jugo de naranja.',
      tiempo: '10 minutos',
      consejo:
        'El jugo de naranja agria es fundamental: su acidez equilibra el sabor terroso del achiote y ayuda a que la marinada penetre en la carne. Si no lo encuentras, usa una mezcla de jugo de naranja dulce con un poco de vinagre o jugo de limón.',
      porQue:
        'El achiote es la base del sabor y del color rojizo característico. La naranja agria lo diluye y lo hace penetrar en la carne del pollo.',
      mensajeChef:
        'La marinada es el alma del Pollo Pibil: achiote, cítrico y especias en perfecta armonía.',
      señalCorrecta:
        'Marinada de color rojo oscuro, espesa, con aroma a especias y cítrico.',
      errorEvitar:
        'Usar poca naranja agria (la marinada queda pastosa y no penetra) o demasiada (se vuelve aguada).',
    },
    {
      numero: 2,
      titulo: 'Marina el pollo',
      descripcion:
        'Limpia las piezas de pollo y sécalas ligeramente. Úntalas generosamente con la marinada de achiote, asegurándote de cubrir todos los pliegues. Colócalas en un recipiente hondo, tapa con papel plástico y refrigera durante al menos 2 horas (idealmente toda la noche).',
      tiempo: '2 horas (o toda la noche)',
      consejo:
        'Entre más tiempo, mejor. Si lo dejas toda la noche, los sabores penetran profundamente y la carne queda más tierna. Voltea las piezas a la mitad del marinado.',
      porQue:
        'El marinado no solo da sabor, también ayuda a que la carne del pollo se ablande ligeramente gracias a la acidez de la naranja.',
      mensajeChef:
        'El pollo se marina con tiempo, no con prisa. La paciencia es un ingrediente invisible.',
      señalCorrecta:
        'Piezas de pollo completamente cubiertas de marinada roja, con aroma intenso a especias.',
      errorEvitar:
        'Marinar por menos de 1 hora (el sabor no penetra) o dejar el pollo fuera del refrigerador.',
    },
    {
      numero: 3,
      titulo: 'Prepara la cebolla curtida',
      descripcion:
        'Mientras el pollo se marina, filetea la cebolla morada en julianas finas. Colócala en un tazón y cúbrela con el vinagre (o una mezcla de jugo de limón y naranja). Agrega el chile habanero en julianas finas (si lo usas) y una pizca de sal. Deja reposar al menos 30 minutos para que se curta.',
      tiempo: '30 minutos',
      consejo:
        'La cebolla morada curtida es el contrapunto perfecto para el pollo: ácida, fresca y crujiente. No la dejes demasiado tiempo o se ablandará en exceso.',
      porQue:
        'El curtido suaviza el sabor fuerte de la cebolla cruda y la vuelve más agradable y digerible, además de aportar acidez y frescura al plato.',
      mensajeChef:
        'La cebolla curtida es el toque de frescura que despierta el paladar.',
      señalCorrecta:
        'Cebolla morada suave, ligeramente transparente, con aroma cítrico.',
      errorEvitar:
        'Cortar la cebolla demasiado gruesa o no dejarla reposar suficiente tiempo.',
    },
    {
      numero: 4,
      titulo: 'Prepara las hojas de plátano y el molde',
      descripcion:
        'Pasa las hojas de plátano por la llama de la estufa o sobre un comal caliente durante unos segundos, hasta que se ablanden y se vuelvan flexibles (se "marchiten"). Forra un molde para hornear (cuadrado o rectangular) con las hojas, asegurándote de que sobresalgan por los bordes. Si lo deseas, engrasa ligeramente las hojas con un poco de aceite.',
      tiempo: '10 minutos',
      consejo:
        'Pasar la hoja por el fuego la hace flexible y evita que se rompa al envolver. Deja que sobresalgan lo suficiente para poder cubrir el pollo después.',
      porQue:
        'La hoja de plátano es la envoltura tradicional. Aporta un aroma vegetal y ligeramente ahumado, y atrapa los vapores durante la cocción.',
      mensajeChef:
        'Las hojas de plátano son el papel de regalo del Pollo Pibil.',
      señalCorrecta:
        'Molde forrado, sin huecos, con hojas flexibles que sobresalen por los bordes.',
      errorEvitar:
        'Usar hojas secas o rígidas (se rompen) o no dejar suficiente hoja para cubrir después.',
    },
    {
      numero: 5,
      titulo: 'Arma y cuece el Pollo Pibil',
      descripcion:
        'Coloca las piezas de pollo marinado sobre las hojas de plátano en el molde. Vierte la marinada restante por encima. Cubre completamente el pollo con más hojas de plátano, doblando los bordes hacia dentro para sellar. Hornea a 180°C durante aproximadamente 1.5 horas, o hasta que el pollo esté bien cocido y tierno.',
      tiempo: '1.5 horas',
      consejo:
        'Si usas un horno convencional, revisa a la hora. Si la superficie se dora demasiado, cubre con papel aluminio. El pollo debe estar opaco y jugoso por dentro.',
      porQue:
        'La cocción lenta y envolvente permite que el pollo se cocine en sus propios jugos y absorba los sabores del marinado y de la hoja de plátano.',
      mensajeChef:
        'El horno lento y la hoja de plátano hacen el trabajo. Tú solo espera.',
      señalCorrecta:
        'Pollo tierno, jugoso, con la carne opaca y las hojas de plátano ligeramente tostadas.',
      errorEvitar:
        'Hornear a temperatura muy alta (se dora por fuera y queda crudo por dentro) o no cocer el tiempo suficiente.',
    },
    {
      numero: 6,
      titulo: 'Sirve',
      descripcion:
        'Retira el molde del horno y deja reposar 5 minutos. Desdobla las hojas de plátano con cuidado. Sirve el pollo con las cebollas curtidas, tortillas de maíz calientes y, si se desea, salsa de chile habanero. También puedes desmenuzar el pollo y servirlo en tacos.',
      tiempo: '5 minutos',
      consejo:
        'El Pollo Pibil se disfruta mucho en tacos: desmenuza el pollo con un poco de su jugo y sírvelo en tortillas calientes con cebolla curtida.',
      porQue:
        'Las guarniciones frescas y ácidas (cebolla curtida, salsa de habanero) contrastan con la riqueza del pollo marinado.',
      mensajeChef:
        'El Pollo Pibil se comparte: se pone al centro y cada quien arma su taco.',
      señalCorrecta:
        'Pollo entero, rodeado de jugos aromáticos, con cebolla curtida y tortillas calientes.',
      errorEvitar:
        'Servir el plato frío o sin las guarniciones frescas que equilibran el sabor.',
    },
  ],
  historiaChef:
    'El Pollo Pibil es una variante directa de la cochinita pibil, adaptada a una proteína más ligera y accesible. La técnica del pib (horno de tierra) es de origen prehispánico y se usaba para cocinar carnes de caza como venado, faisán o jabalí. Con la llegada de los españoles, se introdujo el pollo y el cerdo, y se incorporaron ingredientes como la naranja agria y las especias del Viejo Mundo. El resultado es un plato mestizo que conserva la esencia de la cocina maya: el marinado en achiote y la cocción lenta en hojas de plátano. Hoy, el Pollo Pibil es un clásico de la península de Yucatán, servido en fondas, mercados y restaurantes, y es una excelente puerta de entrada para quien quiere probar los sabores del pibil sin la contundencia de la cochinita.',
  trucoChef:
    'La clave está en dos cosas: una buena marinada (con naranja agria de verdad, no sustitutos) y un pollo de buena calidad. Si puedes, usa piezas con hueso (muslos, piernas) porque quedan más jugosas. El horno convencional a 180°C funciona perfectamente; si tienes acceso a un pib, el sabor será aún más auténtico. Pasar las hojas de plátano por el fuego es obligatorio para que no se rompan.',
  tip: 'El Pollo Pibil sabe mejor al día siguiente, cuando los sabores se han asentado. Puedes prepararlo con un día de anticipación y recalentarlo suavemente en el horno antes de servir. Acompaña con arroz blanco y cebolla morada curtida, como manda la tradición yucateca.',
  sustituciones: [
    { falta: 'pollo', reemplazo: 'pavo o guajolote (la proteína original del pibil), o una mezcla de pollo y cerdo' },
    { falta: 'achiote', reemplazo: 'achiote molido diluido en un poco de aceite (la textura cambia, pero el sabor es similar)' },
    { falta: 'naranja_agria', reemplazo: 'mezcla de jugo de naranja dulce con vinagre blanco o jugo de limón' },
    { falta: 'hoja_platano', reemplazo: 'papel aluminio (menos aromático, pero funcional)' },
  ],
  chefInicio:
    'Hoy vas a preparar un Pollo Pibil yucateco: piezas de pollo marinadas en achiote y naranja agria, y cocidas lentamente envueltas en hojas de plátano. Es un plato de herencia maya, con un sabor profundo y ahumado que te va a encantar.',
  chefFinal:
    'Listo. Tienes un Pollo Pibil con carne tierna, marinada roja y aromas de achiote y naranja agria. Un pedazo de la península de Yucatán en tu mesa. ¡A armar los tacos!',
  erroresComunes: [
    'No marinar el pollo el tiempo suficiente (el sabor no penetra)',
    'Hornear a temperatura muy alta (se dora por fuera y queda crudo por dentro)',
    'No pasar las hojas de plátano por el fuego (se rompen al envolver)',
    'Cocer el pollo en exceso (se seca y pierde jugosidad)',
  ],
  señalesExito: {
    vista: 'Pollo entero, bañado en marinada roja, rodeado de jugos aromáticos y con las hojas de plátano ligeramente tostadas.',
    olor: 'Aroma a achiote, naranja agria, especias y un ligero toque ahumado de la hoja de plátano.',
    textura: 'Pollo tierno y jugoso, que se desmenuza fácilmente con el tenedor.',
  },
  rescates: [
    {
      problema: 'El pollo quedó seco',
      solucion: 'Se coció demasiado. La próxima vez, reduce el tiempo de horno y revisa a la hora. Si ya está seco, sirve el pollo desmenuzado en tacos con un poco de su jugo o una salsa fresca para aportar humedad.',
    },
    {
      problema: 'El pollo quedó crudo por dentro',
      solucion: 'Se horneó a temperatura muy alta o por poco tiempo. Cubre con papel aluminio y hornea a 160°C por 20-30 minutos más, o hasta que un palillo insertado en la parte más gruesa salga limpio.',
    },
    {
      problema: 'Las hojas de plátano se rompieron al envolver',
      solucion: 'No las pasaste suficiente tiempo por el fuego. Para la próxima, ablanda bien las hojas. Si ya se rompieron, envuelve el paquete con una segunda hoja o con papel aluminio.',
    },
  ],
  tags: [
    'mexicana',
    'yucatan',
    'peninsula',
    'pollo-pibil',
    'pibil',
    'achiote',
    'hoja-platano',
    'maya',
    'mestizo',
  ],
  popularidad: 93,
};