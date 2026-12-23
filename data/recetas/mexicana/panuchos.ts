import type { Receta } from '@/types/receta';

export const PANUCHOS: Receta = {
  id: 'panuchos',
  titulo: 'Panuchos yucatecos',
  imagen: require('../../../assets/images/recetas/panuchos.webp'),
  descripcion:
    'Pequeñas tortillas de maíz rellenas de frijol colado, fritas hasta quedar crujientes y coronadas con pollo asado con achiote, cebolla morada curtida, aguacate, jitomate y lechuga. Un antojito emblemático de Mérida que combina la textura crujiente de la tortilla frita con la suavidad del frijol y la frescura de las guarniciones. Un plato que enseña a rellenar tortillas, a freírlas sin que pierdan la forma y a montar un antojito con capas de sabor.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'rellenado y fritura de tortillas de maíz con frijol colado',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'entrada',
  porciones: 6,
  tiempoMinutos: 120, // 20 min activos + 1 h de marinado + 1 h de cocción
  dificultad: 'media',
  ingredientes: [
    // --- Para el relleno de frijol ---
    { id: 'frijol_negro', cantidad: 0.5, unidad: 'kg' },
{ id: 'epazote', cantidad: 0.01, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 0.5, unidad: 'pieza' },
    { id: 'manteca_cerdo', cantidad: 0.1, unidad: 'kg' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
    // --- Para la carne (pollo asado con achiote) ---
    { id: 'pollo', cantidad: 1, unidad: 'kg' }, // piezas o pechuga
    { id: 'achiote', cantidad: 0.08, unidad: 'kg' },
    { id: 'naranja_agria', cantidad: 0.25, unidad: 'litro' },
    { id: 'ajo', cantidad: 3, unidad: 'pieza' },
    { id: 'oregano_seco', cantidad: 0.005, unidad: 'kg' },
    { id: 'pimienta_negra', cantidad: 0.0025, unidad: 'kg' },
    // --- Para las tortillas y la fritura ---
    { id: 'tortilla_maiz', cantidad: 18, unidad: 'pieza' }, // tortillas gruesas o especiales para panucho
    { id: 'aceite_vegetal', cantidad: 0.5, unidad: 'litro' }, // para freír
    // --- Para la guarnición ---
    { id: 'cebolla_morada', cantidad: 2, unidad: 'pieza' },
    { id: 'vinagre', cantidad: 0.125, unidad: 'litro' },
    { id: 'chile_habanero', cantidad: 1, unidad: 'pieza' },
    { id: 'aguacate', cantidad: 2, unidad: 'pieza' },
    { id: 'jitomate', cantidad: 3, unidad: 'pieza' },
    { id: 'lechuga', cantidad: 1, unidad: 'pieza' },
    { id: 'cilantro', cantidad: 0.5, unidad: 'manojo' },
  ],
  aprendizajes: [
    'elaboración de frijol colado',
    'rellenado de tortillas para panuchos',
    'fritura de tortillas rellenas',
    'preparación de pollo asado con achiote',
    'curtido de cebolla morada',
    'montaje de un antojito yucateco',
  ],
  tecnicas: [
    'frijol-colado',
    'rellenado',
    'fritura',
    'marinado',
    'curtido',
    'montaje',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara el frijol colado',
      descripcion:
        'Cuece el frijol negro con la cebolla y el epazote hasta que esté muy suave. Escurre (reserva un poco del caldo) y licúalo con un poco de caldo y la manteca de cerdo hasta obtener un puré espeso y suave. Si es necesario, pasa el puré por un colador para que quede más fino. Sazona con sal.',
      tiempo: '1 hora (si ya tienes frijoles cocidos, 10 min)',
      consejo:
        'El frijol colado debe quedar espeso, como una pasta, no aguado. Si está muy líquido, cuécelo en una sartén hasta que espese.',
      porQue:
        'El frijol colado es el relleno del panucho. Su consistencia espesa asegura que no se escape de la tortilla durante la fritura.',
      mensajeChef:
        'El frijol colado se hace con paciencia y se cuela para que quede fino.',
      señalCorrecta:
        'Puré de frijol espeso, sin grumos, de color negro intenso.',
      errorEvitar:
        'Dejar el frijol aguado (se escapa de la tortilla) o no colarlo (queda con textura granulosa).',
    },
    {
      numero: 2,
      titulo: 'Marina y asa el pollo con achiote',
      descripcion:
        'Disuelve la pasta de achiote en el jugo de naranja agria con el ajo machacado, el orégano, la pimienta y la sal. Marina las piezas de pollo en esta mezcla durante al menos 1 hora (o toda la noche). Luego ásalo en el horno a 180°C durante 40-50 minutos, o hasta que esté bien cocido. Deshébralo y reserva.',
      tiempo: '1 hora de marinado + 45 min de horno',
      consejo:
        'Puedes usar pollo asado sobrante o prepararlo específicamente. El achiote le da el color y el sabor característico que complementa el frijol.',
      porQue:
        'El pollo asado con achiote es la proteína tradicional del panucho. Su sabor ahumado y ligeramente dulce equilibra la suavidad del frijol.',
      mensajeChef:
        'El pollo se marina con tiempo y se asa hasta que el achiote impregna cada fibra.',
      señalCorrecta:
        'Pollo tierno, deshebrado, con color rojizo del achiote y aroma a especias.',
      errorEvitar:
        'Cocer el pollo en exceso (se seca) o no marinarlo el tiempo suficiente (el sabor no penetra).',
    },
    {
      numero: 3,
      titulo: 'Prepara la cebolla morada curtida',
      descripcion:
        'Filetea la cebolla morada en julianas finas. Colócala en un tazón y cúbrela con el vinagre, el chile habanero en rodajas y una pizca de sal. Deja reposar al menos 30 minutos.',
      tiempo: '30 minutos',
      consejo:
        'La cebolla morada curtida es el contrapunto ácido y fresco del panucho. No la dejes demasiado tiempo o se ablandará.',
      porQue:
        'El curtido suaviza el sabor fuerte de la cebolla y aporta acidez y frescura al antojito.',
      mensajeChef:
        'La cebolla curtida es el toque de frescura que despierta el paladar.',
      señalCorrecta:
        'Cebolla morada suave, ligeramente transparente, con aroma cítrico.',
      errorEvitar:
        'Cortar la cebolla demasiado gruesa o no dejarla reposar suficiente tiempo.',
    },
    {
      numero: 4,
      titulo: 'Rellena las tortillas',
      descripcion:
        'Toma una tortilla de maíz (preferiblemente gruesa o especial para panucho). Con un cuchillo pequeño, haz un corte en la orilla y separa ligeramente la "telita" (la capa superior). Introduce una cucharada de frijol colado en el espacio entre las dos capas. Presiona suavemente para distribuir el frijol. Repite con todas las tortillas.',
      tiempo: '15 minutos',
      consejo:
        'La tortilla debe estar ligeramente tibia para que sea flexible y no se rompa al rellenarla. Si está muy fría, caliéntala un poco en un comal.',
      porQue:
        'El relleno de frijol es lo que define al panucho. La técnica de abrir la tortilla y rellenarla es tradicional y da la textura crujiente por fuera y suave por dentro.',
      mensajeChef:
        'La tortilla se abre con cuidado y se rellena con paciencia.',
      señalCorrecta:
        'Tortillas rellenas de frijol, cerradas, sin romperse.',
      errorEvitar:
        'Romper la tortilla al rellenarla o poner demasiado frijol (se sale al freír).',
    },
    {
      numero: 5,
      titulo: 'Fríe los panuchos',
      descripcion:
        'Calienta abundante aceite o manteca en una sartén honda a fuego medio-alto. Fríe los panuchos rellenos durante 1-2 minutos por cada lado, hasta que estén dorados y crujientes. Escúrrelos en papel absorbente.',
      tiempo: '10 minutos',
      consejo:
        'El aceite debe estar bien caliente pero no humeante. Si está demasiado caliente, la tortilla se dora por fuera y el frijol queda frío por dentro.',
      porQue:
        'La fritura sella la tortilla, la vuelve crujiente y calienta el relleno de frijol, creando el contraste de texturas característico del panucho.',
      mensajeChef:
        'El panucho se fríe hasta que cruje, pero sin quemarse.',
      señalCorrecta:
        'Panuchos dorados y crujientes por fuera, con el frijol caliente por dentro.',
      errorEvitar:
        'Freír a temperatura muy alta (se quema) o muy baja (se ablanda y absorbe mucho aceite).',
    },
    {
      numero: 6,
      titulo: 'Monta los panuchos',
      descripcion:
        'Coloca una cama de lechuga picada en un plato. Sobre ella, coloca los panuchos fritos. Corona cada uno con pollo deshebrado, cebolla morada curtida, rodajas de aguacate, rodajas de jitomate y un poco de cilantro picado. Si lo deseas, añade unas gotas de jugo de limón.',
      tiempo: '5 minutos',
      consejo:
        'El montaje es parte de la experiencia: las capas de colores y texturas hacen que el plato luzca apetitoso y fresco.',
      porQue:
        'Las guarniciones frescas (lechuga, aguacate, jitomate, cebolla curtida) contrastan con la riqueza del panucho frito y el pollo.',
      mensajeChef:
        'El panucho se monta como una pequeña obra de arte: cada capa cuenta.',
      señalCorrecta:
        'Plato con panuchos crujientes, cubiertos de pollo, cebolla, aguacate y jitomate, sobre lechuga fresca.',
      errorEvitar:
        'Servir los panuchos sin guarniciones (se sienten pesados) o montarlos demasiado pronto (se ablandan).',
    },
    {
      numero: 7,
      titulo: 'Sirve',
      descripcion:
        'Sirve los panuchos inmediatamente, acompañados de salsa de chile habanero y, si se desea, más cebolla curtida. Se comen con las manos o con cubiertos, pero siempre calientes.',
      tiempo: '5 minutos',
      consejo:
        'Los panuchos se disfrutan mucho con una salsa de habanero asado y un toque de limón. El contraste de temperaturas (panucho caliente, guarniciones frescas) es clave.',
      porQue:
        'La combinación de texturas crujientes, suaves y frescas, y el equilibrio de sabores, hacen del panucho un antojito completo y equilibrado.',
      mensajeChef:
        'Los panuchos se sirven calientes y se disfrutan con todos los sentidos.',
      señalCorrecta:
        'Panuchos crujientes, guarniciones frescas, salsa al lado.',
      errorEvitar:
        'Servir los panuchos fríos o sin la salsa que los acompaña.',
    },
  ],
  historiaChef:
    'El panucho es un antojito emblemático de Mérida, Yucatán. Su origen se remonta al siglo XIX, en el barrio de San Sebastián, cerca de la Ermita de Santa Isabel. Según la leyenda, un cocinero conocido como "Don Hucho" tenía un puesto de comida para los viajeros que transitaban el Camino Real entre Mérida y Campeche. Don Hucho preparaba un "pan con frijoles y huevo cocido" que los viajeros llamaban "el pan de Don Hucho". Con el tiempo, el pan fue sustituido por una tortilla de maíz rellena de frijol, y el platillo se popularizó con el nombre de "panucho". Hoy es uno de los antojitos más queridos de la península, y se sirve en mercados, fondas y restaurantes, siempre con pollo o pavo, cebolla morada curtida y aguacate.',
  trucoChef:
    'La clave está en dos cosas: un buen frijol colado (espeso y sin grumos) y una fritura a temperatura media-alta para que la tortilla quede crujiente sin quemarse. Si las tortillas son muy delgadas, se romperán al rellenarlas; usa tortillas gruesas o especiales para panucho. El pollo puede ser asado con achiote o simplemente cocido y deshebrado, pero el achiote le da el sabor auténtico.',
  tip: 'Puedes preparar el frijol colado, el pollo y la cebolla curtida con un día de anticipación. Los panuchos se rellenan y fríen al momento de servir para que conserven su textura crujiente. Acompaña con una salsa de chile habanero asado y un vaso de agua de jamaica.',
  sustituciones: [
    { falta: 'pollo', reemplazo: 'pavo o guajolote deshebrado (la proteína original), o cochinita pibil' },
    { falta: 'frijol_negro', reemplazo: 'frijol bayo o pinto (el sabor cambia, pero la técnica es la misma)' },
    { falta: 'tortilla_maiz', reemplazo: 'tortillas de maíz gruesas (no las delgadas de supermercado)' },
    { falta: 'achiote', reemplazo: 'achiote molido diluido en un poco de aceite' },
  ],
  chefInicio:
    'Hoy vas a preparar unos panuchos yucatecos: tortillas rellenas de frijol colado, fritas hasta quedar crujientes y coronadas con pollo asado con achiote, cebolla morada curtida y aguacate. Es un antojito emblemático de Mérida, lleno de texturas y sabores.',
  chefFinal:
    'Listo. Tienes unos panuchos crujientes, con el frijol suave por dentro y el pollo y las guarniciones frescas por encima. Un pedazo de la tradición de Mérida en tu mesa.',
  erroresComunes: [
    'Frijol colado demasiado aguado (se escapa de la tortilla)',
    'Tortillas demasiado delgadas (se rompen al rellenar)',
    'Freír a temperatura muy alta (se quema la tortilla)',
    'No curtir la cebolla el tiempo suficiente (sabe muy fuerte)',
    'Montar los panuchos demasiado pronto (se ablandan)',
  ],
  señalesExito: {
    vista: 'Panuchos dorados y crujientes, cubiertos de pollo rojizo, cebolla morada curtida, aguacate y jitomate, sobre una cama de lechuga fresca.',
    olor: 'Aroma a tortilla frita, frijol, achiote y cebolla curtida.',
    textura: 'Tortilla crujiente por fuera, frijol suave por dentro, guarniciones frescas y crujientes.',
  },
  rescates: [
    {
      problema: 'Los panuchos se rompieron al freírlos',
      solucion: 'La tortilla era demasiado delgada o el frijol estaba muy aguado. Para la próxima, usa tortillas más gruesas y un frijol más espeso. Si ya se rompieron, fríelos de todos modos; el sabor será el mismo.',
    },
    {
      problema: 'El frijol quedó muy líquido',
      solucion: 'Cuécelo en una sartén a fuego medio, moviendo constantemente, hasta que espese. También puedes agregar un poco de masa de maíz disuelta en agua para espesar.',
    },
    {
      problema: 'La cebolla curtida quedó muy fuerte',
      solucion: 'Déjala reposar más tiempo en el vinagre o agrégale una pizca de azúcar para suavizar el sabor.',
    },
  ],
  tags: [
    'mexicana',
    'yucatan',
    'peninsula',
    'panuchos',
    'antojito',
    'frijol',
    'pollo',
    'achiote',
    'merida',
    'tradicional',
  ],
  popularidad: 95,
};