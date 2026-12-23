import type { Receta } from '@/types/receta';

export const POC_CHUC: Receta = {
  id: 'poc-chuc',
  titulo: 'Poc Chuc yucateco',
  imagen: require('../../../assets/images/recetas/poc-chuc.webp'),
  descripcion:
    'Finas rebanadas de cerdo marinadas en jugo de naranja agria, ajo y especias, asadas a las brasas hasta quedar ligeramente ahumadas y jugosas. Se sirven con cebolla morada curtida, salsa de jitomate asado (chiltomate), rábanos, aguacate y tortillas de maíz. Un plato de origen mestizo que enseña a marinar carne para ablandarla y a dominar el punto de asado en la parrilla.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'marinado en cítrico y asado a la parrilla',
  nivelChef: 2,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 6,
  tiempoMinutos: 150, // 30 min activos + 2 h de marinado
  dificultad: 'media',
  ingredientes: [
    // --- Carne y marinada ---
    { id: 'filete_cerdo', cantidad: 1.5, unidad: 'kg' }, // cortado en rebanadas delgadas
    { id: 'naranja_agria', cantidad: 1, unidad: 'litro' }, // aprox. 8-10 naranjas
    { id: 'ajo', cantidad: 8, unidad: 'pieza' },
    { id: 'oregano_seco', cantidad: 0.02, unidad: 'kg' },
    { id: 'tomillo_seco', cantidad: 0.01, unidad: 'kg' },
    { id: 'pimienta_negra', cantidad: 0.01, unidad: 'kg' },
    { id: 'sal', cantidad: 0.02, unidad: 'kg' },
    // --- Para la guarnición y salsas ---
    { id: 'cebolla_morada', cantidad: 2, unidad: 'pieza' },
    { id: 'jitomate', cantidad: 5, unidad: 'pieza' }, // para el chiltomate
    { id: 'cilantro', cantidad: 1, unidad: 'manojo' },
    { id: 'chile_habanero', cantidad: 2, unidad: 'pieza' },
    { id: 'rabano', cantidad: 0.5, unidad: 'kg' },  // 1 manojo ≈ 500 g
    { id: 'aguacate', cantidad: 2, unidad: 'pieza' },
    { id: 'frijol_negro', cantidad: 0.3, unidad: 'kg' }, // para frijoles colados
    { id: 'tortilla_maiz', cantidad: 18, unidad: 'pieza' },
    { id: 'aceite_vegetal', cantidad: 0.03, unidad: 'litro' },
  ],
  aprendizajes: [
    'marinado en cítrico para ablandar carne',
    'asado a la parrilla de cortes delgados',
    'elaboración de chiltomate',
    'cebolla morada curtida',
    'equilibrio de sabores y texturas',
    'cocina yucateca mestiza',
  ],
  tecnicas: ['marinado', 'asado-a-la-parrilla', 'salsa-de-jitomate', 'curtido', 'equilibrio-sabores'],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara la marinada',
      descripcion:
        'Exprimen las naranjas agrias y vierte el jugo en un tazón. Agrega los dientes de ajo machacados, el orégano seco, el tomillo seco, la pimienta negra recién molida y la sal. Mezcla bien hasta integrar todos los ingredientes.',
      tiempo: '10 minutos',
      consejo:
        'El jugo de naranja agria es el corazón de este plato. Si no lo encuentras, usa una mezcla de jugo de naranja dulce con un poco de jugo de limón o vinagre blanco.',
      porQue:
        'La acidez de la naranja agria no solo da sabor, también ayuda a ablandar las fibras de la carne y a que las especias penetren mejor.',
      mensajeChef:
        'La marinada es el alma del Poc Chuc: cítrico, ajo y especias en perfecta armonía.',
      señalCorrecta:
        'Marinada de color verde oscuro, con aroma intenso a ajo, orégano y cítrico.',
      errorEvitar:
        'Usar jugo de naranja dulce sin acidificar (la carne no se ablanda igual) o quedarse corto de ajo.',
    },
    {
      numero: 2,
      titulo: 'Marina la carne',
      descripcion:
        'Coloca las rebanadas delgadas de cerdo en un recipiente hondo y vierte la marinada encima, asegurándote de que todas las piezas queden bien cubiertas. Tapa con papel plástico y refrigera por al menos 2 horas (idealmente toda la noche).',
      tiempo: '2 horas (o toda la noche)',
      consejo:
        'Entre más tiempo, mejor. Si lo dejas toda la noche, la carne absorbe todos los sabores y queda más tierna. Voltea las rebanadas a la mitad del marinado.',
      porQue:
        'El marinado penetra las fibras de la carne, aportando sabor y jugosidad. La acidez de la naranja agria actúa como ablandador natural.',
      mensajeChef:
        'La carne se marina con tiempo, no con prisa. La paciencia es un ingrediente invisible.',
      señalCorrecta:
        'Rebanadas de carne bien cubiertas por la marinada, con aroma a especias y cítrico.',
      errorEvitar:
        'Marinar por menos de 30 minutos (el sabor no penetra) o dejar la carne fuera del refrigerador.',
    },
    {
      numero: 3,
      titulo: 'Prepara la cebolla curtida',
      descripcion:
        'Mientras la carne se marina, filetea la cebolla morada en julianas finas. Colócala en un tazón y cúbrela con el jugo de una naranja agria (o una mezcla de limón y naranja dulce). Agrega una pizca de sal y deja reposar al menos 30 minutos para que se curta.',
      tiempo: '30 minutos',
      consejo:
        'La cebolla morada curtida es el contrapunto perfecto para la carne: ácida, fresca y crujiente. No la dejes demasiado tiempo o se ablandará en exceso.',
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
      titulo: 'Prepara el chiltomate',
      descripcion:
        'Asa los jitomates enteros en un comal o sartén caliente hasta que la piel se tueste y se desprenda fácilmente. Retíralos del fuego, pélalos y córtalos en cuadros pequeños. Mezcla con el cilantro finamente picado, un poco de chile habanero picado (al gusto) y sal. Si lo deseas, agrega un chorrito de aceite de oliva.',
      tiempo: '15 minutos',
      consejo:
        'El chiltomate es una salsa rústica, no una salsa licuada. El jitomate asado y picado a cuchillo da una textura y un sabor muy superiores.',
      porQue:
        'El jitomate asado concentra su dulzor natural, y el cilantro y el habanero aportan frescura y un toque de picor que equilibra la riqueza de la carne.',
      mensajeChef:
        'El chiltomate se hace con cuchillo, no con licuadora. Ahí está su carácter.',
      señalCorrecta:
        'Salsa de jitomate rústica, con trozos visibles, aroma ahumado y color rojo intenso.',
      errorEvitar:
        'Licuar los jitomates (se pierde la textura) o no asarlos (el sabor es plano).',
    },
    {
      numero: 5,
      titulo: 'Asa la carne',
      descripcion:
        'Calienta una parrilla o plancha a fuego alto. Escurre las rebanadas de carne de la marinada (desecha la marinada) y ásalas de 2 a 3 minutos por lado, hasta que estén bien cocidas y ligeramente doradas por fuera pero jugosas por dentro. No las cocines en exceso.',
      tiempo: '5-6 minutos en total',
      consejo:
        'La carne debe ser delgada, de unos 5 milímetros de grosor. A fuego alto y poco tiempo es el secreto: dorada por fuera, jugosa por dentro. Si usas plancha, asegúrate de que esté muy caliente antes de poner la carne.',
      porQue:
        'El asado a fuego alto sella rápidamente la superficie de la carne, creando una costra sabrosa y ahumada que contrasta con el interior jugoso.',
      mensajeChef:
        'La carne se sella a fuego alto: dorada por fuera, jugosa por dentro. Esa es la regla.',
      señalCorrecta:
        'Rebanadas de carne doradas y con marcas de parrilla, jugosas al cortar.',
      errorEvitar:
        'Cocer la carne en exceso (se seca) o a fuego bajo (no se dora y suelta jugos).',
    },
    {
      numero: 6,
      titulo: 'Prepara los frijoles colados',
      descripcion:
        'Si vas a servir frijoles colados, cuece los frijoles negros hasta que estén muy suaves. Licúalos con un poco de su caldo y un chorrito de aceite hasta obtener un puré espeso. Caliéntalos en una sartén y ajusta la sal.',
      tiempo: '20 minutos (si ya tienes frijoles cocidos)',
      consejo:
        'Los frijoles colados son una guarnición tradicional del Poc Chuc. Deben quedar espesos, como un puré, no aguados.',
      porQue:
        'Los frijoles aportan proteína y una textura cremosa que complementa la carne asada y las tortillas.',
      mensajeChef:
        'Unos buenos frijoles colados son la base de una comida yucateca completa.',
      señalCorrecta:
        'Puré de frijol espeso, de color negro intenso, con textura sedosa.',
      errorEvitar:
        'Dejar los frijoles aguados o sin sazonar.',
    },
    {
      numero: 7,
      titulo: 'Sirve',
      descripcion:
        'Coloca las rebanadas de carne asada en un plato. Acompaña con la cebolla curtida, el chiltomate, los rábanos rebanados, el aguacate en gajos, los frijoles colados y tortillas de maíz calientes. Cada comensal arma sus tacos con la carne y las guarniciones.',
      tiempo: '5 minutos',
      consejo:
        'El Poc Chuc se sirve para compartir: la carne y las guarniciones van al centro de la mesa y cada quien arma sus tacos. También puedes cortar la carne en tiras para facilitar el armado.',
      porQue:
        'La combinación de carne asada, guarniciones frescas y tortillas calientes crea una experiencia de sabores y texturas muy completa y equilibrada.',
      mensajeChef:
        'El Poc Chuc se disfruta en comunidad: todos alrededor de la mesa, armando tacos.',
      señalCorrecta:
        'Plato con carne dorada, guarniciones coloridas y tortillas calientes.',
      errorEvitar:
        'Servir la carne fría o sin las guarniciones que la complementan.',
    },
  ],
  historiaChef:
    'El Poc Chuc es un plato emblemático de la península de Yucatán, cuyo nombre proviene del maya: poc (tostar o asar) y chuc (carbón), es decir, "asar al carbón". Aunque comúnmente se considera parte de la gastronomía maya, es un plato netamente mestizo: no existía antes de la llegada de los españoles, ya que ni el cerdo ni la naranja agria son originarios de la región. Según el historiador yucateco Gonzalo Navarrete, el Poc Chuc fue creado a mediados del siglo XX en la ciudad de Ticul, en la cocina del restaurante Los Almendros. Otras versiones señalan que sus orígenes se remontan a la época prehispánica, cuando los mayas asaban carne de lisa o pecarí sobre piedras calientes. En cualquier caso, el Poc Chuc es hoy uno de los platillos más representativos de Yucatán, servido en fondas, mercados y restaurantes de toda la península.',
  trucoChef:
    'La clave está en dos cosas: una buena marinada (con naranja agria de verdad, no sustitutos) y un asado a fuego alto y poco tiempo. La carne debe quedar dorada por fuera y jugosa por dentro. Si no tienes parrilla, una plancha o sartén muy caliente funciona igual de bien. El corte de la carne es importante: debe ser delgado (unos 5 mm) para que se cocine rápido y quede tierno.',
  tip: 'Puedes marinar la carne con un día de anticipación y tenerla lista en el refrigerador. El chiltomate y la cebolla curtida también se pueden preparar con antelación. Acompaña con una salsa de habanero asado para los que quieran más picante.',
  sustituciones: [
    { falta: 'filete_cerdo', reemplazo: 'lomo de cerdo o pierna, cortado en rebanadas delgadas' },
    { falta: 'naranja_agria', reemplazo: 'mezcla de jugo de naranja dulce con vinagre blanco o jugo de limón' },
    { falta: 'oregano_seco', reemplazo: 'orégano fresco (usar el doble de cantidad)' },
    { falta: 'tomillo_seco', reemplazo: 'tomillo fresco (usar el doble de cantidad)' },
  ],
  chefInicio:
    'Hoy vas a preparar un Poc Chuc yucateco: finas rebanadas de cerdo marinadas en naranja agria y especias, asadas a la parrilla y servidas con cebolla curtida, chiltomate y tortillas calientes. Es un plato sencillo pero lleno de carácter, con un equilibrio perfecto entre acidez, humo y frescura.',
  chefFinal:
    'Listo. Tienes un Poc Chuc con carne dorada y jugosa, cebolla curtida, chiltomate rústico y todas las guarniciones. Un plato para compartir que huele a Yucatán. ¡A armar los tacos!',
  erroresComunes: [
    'Cocer la carne en exceso (se seca y pierde jugosidad)',
    'Usar un corte de carne demasiado grueso (no se cocina bien por dentro)',
    'No marinar la carne el tiempo suficiente (el sabor no penetra)',
    'Usar jugo de naranja dulce sin acidificar (no ablanda la carne)',
    'Licuar los jitomates para el chiltomate (se pierde la textura rústica)',
  ],
  señalesExito: {
    vista: 'Carne dorada con marcas de parrilla, cebolla morada curtida de color rosado, chiltomate rojo intenso con trozos visibles, rábanos y aguacate.',
    olor: 'Aroma a carne asada, cítrico de naranja agria, ajo y especias, con un toque de humo de la parrilla.',
    textura: 'Carne tierna y jugosa, cebolla crujiente, salsa rústica con textura.',
  },
  rescates: [
    {
      problema: 'La carne quedó seca',
      solucion: 'Se coció demasiado. La próxima vez, reduce el tiempo de asado y retírala en cuanto esté dorada por fuera. Si ya está seca, sirve la carne en tiras y añade un poco de la marinada (hervida) por encima para devolverle humedad.',
    },
    {
      problema: 'La carne quedó dura',
      solucion: 'El corte era demasiado grueso o la marinada no tuvo suficiente acidez. Para la próxima, usa rebanadas más delgadas y asegúrate de que la naranja agria sea de verdad. Si ya está dura, córtala en tiras muy finas y úsala en tacos con salsa fresca.',
    },
    {
      problema: 'El chiltomate quedó muy líquido',
      solucion: 'Los jitomates soltaron demasiado jugo. Escúrrelos ligeramente antes de picarlos o cocina la salsa unos minutos en una sartén para reducir el líquido.',
    },
  ],
  tags: [
    'mexicana',
    'yucatan',
    'peninsula',
    'poc-chuc',
    'cerdo',
    'parrilla',
    'naranja-agria',
    'mestizo',
    'plato-fuerte',
  ],
  popularidad: 94,
};