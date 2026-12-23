import type { Receta } from '@/types/receta';

export const POLLO_TICULENO: Receta = {
  id: 'pollo-ticuleno',
  titulo: 'Pollo Ticuleño',
  imagen: require('../../../assets/images/recetas/pollo-ticuleno.webp'),
  descripcion:
    'Piezas de pollo marinadas en una pasta de achiote y jugo de naranja agria, empanizadas y fritas hasta quedar crujientes por fuera y jugosas por dentro. Se sirven sobre una base de frijol colado, lechuga, rodajas de jitomate, aguacate y plátano macho frito, con queso de bola rallado por encima. Un plato mestizo originario de Ticul, Yucatán, que combina la técnica del empanizado europeo con los sabores profundos del recado rojo maya.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'marinado en achiote, empanizado y fritura',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 60, // 20 min activos + 2 h de marinado + 25 min de cocción
  dificultad: 'media',
  ingredientes: [
    // --- Pollo y marinada ---
    { id: 'pollo', cantidad: 1, unidad: 'kg' }, // 4 piezas (pierna, muslo o pechuga)
    { id: 'achiote', cantidad: 0.05, unidad: 'kg' }, // 50 g
    { id: 'naranja_agria', cantidad: 0.25, unidad: 'litro' }, // jugo de 4 naranjas
    { id: 'sal', cantidad: 0.01, unidad: 'kg' },
    { id: 'pimienta_negra', cantidad: 0.005, unidad: 'kg' },
    // --- Para empanizar y freír ---
    { id: 'huevo', cantidad: 2, unidad: 'pieza' },
    { id: 'pan_molido', cantidad: 0.2, unidad: 'kg' },
    { id: 'harina_trigo', cantidad: 0.1, unidad: 'kg' }, // opcional, para enharinar antes del huevo
    { id: 'aceite_vegetal', cantidad: 0.5, unidad: 'litro' }, // para freír
    // --- Para la base y guarniciones ---
    { id: 'frijol_negro', cantidad: 0.3, unidad: 'kg' },
    { id: 'manteca_cerdo', cantidad: 0.05, unidad: 'kg' },
   { id: 'epazote', cantidad: 0.005, unidad: 'kg' },
    { id: 'lechuga', cantidad: 1, unidad: 'pieza' },
    { id: 'jitomate', cantidad: 3, unidad: 'pieza' },
    { id: 'aguacate', cantidad: 2, unidad: 'pieza' },
    { id: 'platano_macho', cantidad: 2, unidad: 'pieza' },
    { id: 'queso_edam', cantidad: 0.1, unidad: 'kg' }, // para rallar
    { id: 'tortilla_maiz', cantidad: 12, unidad: 'pieza' }, // para acompañar
  ],
  aprendizajes: [
    'marinado de pollo en achiote y naranja agria',
    'técnica de empanizado (harina-huevo-pan molido)',
    'fritura de pollo para lograr exterior crujiente',
    'elaboración de frijol colado',
    'fritura de plátano macho',
    'montaje de un plato principal yucateco con capas',
  ],
  tecnicas: [
    'marinado',
    'empanizado',
    'fritura',
    'frijol-colado',
    'montaje',
    'equilibrio-sabores',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Marina el pollo en achiote',
      descripcion:
        'Disuelve la pasta de achiote en el jugo de naranja agria. Agrega la sal y la pimienta. Coloca las piezas de pollo en un recipiente y cúbrelas con la marinada. Tapa y refrigera por al menos 2 horas (idealmente toda la noche).',
      tiempo: '2 horas (o toda la noche)',
      consejo:
        'La naranja agria es clave para equilibrar el sabor del achiote. Si no la encuentras, mezcla 2/3 de jugo de naranja dulce con 1/3 de jugo de limón.',
      porQue:
        'El marinado impregna la carne con el sabor y el color del achiote, y la acidez de la naranja ayuda a ablandarla.',
      mensajeChef:
        'El pollo se marina con tiempo. La paciencia es un ingrediente invisible.',
      señalCorrecta:
        'Piezas de pollo completamente cubiertas de marinada roja, con aroma a especias.',
      errorEvitar:
        'Marinar por menos de 1 hora (el sabor no penetra) o dejar el pollo fuera del refrigerador.',
    },
    {
      numero: 2,
      titulo: 'Prepara el frijol colado',
      descripcion:
        'Cuece el frijol negro con la cebolla y el epazote hasta que esté muy suave. Escurre (reserva un poco del caldo) y licúalo con un poco de caldo y la manteca de cerdo hasta obtener un puré espeso. Si es necesario, pasa el puré por un colador. Sazona con sal.',
      tiempo: '1 hora (si ya tienes frijoles cocidos, 10 min)',
      consejo:
        'El frijol colado debe quedar espeso, como una pasta, no aguado. Si está muy líquido, cuécelo en una sartén hasta que espese.',
      porQue:
        'El frijol colado es la base del plato. Su consistencia espesa permite que el pollo se apoye sobre él sin que se corra.',
      mensajeChef:
        'El frijol colado se hace con paciencia y se cuela para que quede fino.',
      señalCorrecta:
        'Puré de frijol espeso, sin grumos, de color negro intenso.',
      errorEvitar:
        'Dejar el frijol aguado (se corre por el plato) o no colarlo (queda con textura granulosa).',
    },
    {
      numero: 3,
      titulo: 'Empaniza el pollo',
      descripcion:
        'Retira las piezas de pollo de la marinada (desecha la marinada). Prepara tres platos: uno con harina, otro con huevo batido y otro con pan molido. Pasa cada pieza por harina (sacudiendo el exceso), luego por huevo y finalmente por pan molido, presionando bien para que se adhiera.',
      tiempo: '10 minutos',
      consejo:
        'El orden harina-huevo-pan molido es fundamental para que el empanizado se adhiera y quede crujiente. Presiona el pan molido con las manos para que se fije.',
      porQue:
        'El empanizado crea una capa crujiente que sella los jugos del pollo durante la fritura, dando un contraste de texturas.',
      mensajeChef:
        'El empanizado se hace con tres pasos: harina, huevo y pan. No te saltes ninguno.',
      señalCorrecta:
        'Piezas de pollo completamente cubiertas de pan molido, sin zonas descubiertas.',
      errorEvitar:
        'No enharinar antes del huevo (el empanizado se desprende) o no presionar el pan molido (queda suelto).',
    },
    {
      numero: 4,
      titulo: 'Fríe el pollo',
      descripcion:
        'Calienta abundante aceite en una sartén honda a fuego medio-alto (aproximadamente 180°C). Fríe las piezas de pollo durante 8-10 minutos por cada lado, hasta que estén doradas y crujientes. Escurre en papel absorbente.',
      tiempo: '20 minutos',
      consejo:
        'El aceite debe estar bien caliente pero no humeante. Si está demasiado caliente, el exterior se dora y el interior queda crudo.',
      porQue:
        'La fritura sella la capa de empanizado y cocina el pollo, logrando un exterior crujiente y un interior jugoso.',
      mensajeChef:
        'El pollo se fríe hasta que cruje, pero sin quemarse.',
      señalCorrecta:
        'Pollo dorado y crujiente por fuera, jugoso por dentro (al cortar, los jugos son claros).',
      errorEvitar:
        'Freír a temperatura muy alta (se quema el empanizado) o muy baja (se ablanda y absorbe mucho aceite).',
    },
    {
      numero: 5,
      titulo: 'Fríe el plátano macho',
      descripcion:
        'Pela los plátanos machos y córtalos en rodajas diagonales de aproximadamente 1 cm de grosor. Fríelos en el mismo aceite hasta que estén dorados por ambos lados. Escurre en papel absorbente y sala ligeramente.',
      tiempo: '5 minutos',
      consejo:
        'El plátano macho debe estar maduro pero firme. Si está muy verde, quedará duro; si está muy maduro, se ablandará demasiado.',
      porQue:
        'El plátano frito aporta un contraste dulce y crujiente que complementa la riqueza del pollo y el frijol.',
      mensajeChef:
        'El plátano frito es el toque dulce que equilibra el plato.',
      señalCorrecta:
        'Rodajas de plátano doradas y crujientes por fuera, suaves por dentro.',
      errorEvitar:
        'Freír el plátano a temperatura muy alta (se quema) o muy baja (se ablanda).',
    },
    {
      numero: 6,
      titulo: 'Monta el plato',
      descripcion:
        'Coloca una cama de lechuga picada en un plato. Extiende una capa de frijol colado sobre la lechuga. Coloca el pollo empanizado encima. Corona con rodajas de jitomate, gajos de aguacate, plátano frito y queso de bola rallado por encima.',
      tiempo: '5 minutos',
      consejo:
        'El montaje en capas es parte de la experiencia: la lechuga aporta frescura, el frijol cremosidad, el pollo textura y el plátano un toque dulce.',
      porQue:
        'La combinación de texturas y sabores (crujiente, cremoso, fresco, dulce) hace de este plato una experiencia completa.',
      mensajeChef:
        'El Pollo Ticuleño se monta como una pequeña obra de arte: cada capa cuenta.',
      señalCorrecta:
        'Plato con pollo crujiente sobre frijol, rodeado de lechuga, jitomate, aguacate y plátano frito.',
      errorEvitar:
        'Servir el plato sin las guarniciones (se siente pesado) o montarlo demasiado pronto (el empanizado se ablanda).',
    },
    {
      numero: 7,
      titulo: 'Sirve',
      descripcion:
        'Sirve el Pollo Ticuleño inmediatamente, acompañado de tortillas de maíz calientes y, si se desea, salsa de chile habanero. Se come con las manos o con cubiertos, pero siempre caliente.',
      tiempo: '5 minutos',
      consejo:
        'El Pollo Ticuleño se disfruta mucho con una salsa de habanero asado y un toque de limón. El contraste de temperaturas (pollo caliente, guarniciones frescas) es clave.',
      porQue:
        'La combinación de texturas crujientes, suaves y frescas, y el equilibrio de sabores, hacen del Pollo Ticuleño un plato completo y equilibrado.',
      mensajeChef:
        'El Pollo Ticuleño se sirve caliente y se disfruta con todos los sentidos.',
      señalCorrecta:
        'Pollo crujiente, guarniciones frescas, tortillas calientes y salsa al lado.',
      errorEvitar:
        'Servir el pollo frío o sin la salsa que lo acompaña.',
    },
  ],
  historiaChef:
    'El Pollo Ticuleño es originario de Ticul, una ciudad del sur de Yucatán famosa por su cerámica y su gastronomía. Su nombre proviene de la localidad, y se considera un plato mestizo: nació como una adaptación local del pollo empanizado europeo, transformado con los ingredientes y técnicas mayas. La base es un pollo marinado en recado rojo de achiote diluido en naranja agria, la combinación más característica de la cocina yucateca, que luego se empaniza y se fríe. En restaurantes como Los Almendros, el plato se sirve sobre una tostada de maíz cubierta de frijol refrito, queso rallado y plátano frito, una combinación que se ha vuelto icónica. También existe una versión de guiso al vapor, envuelto en hoja de plátano con jitomate y cebolla, pero la versión empanizada y frita es la más reconocida fuera de la península. Hoy, el Pollo Ticuleño es un plato emblemático de la cocina yucateca, servido en fondas, mercados y restaurantes de toda la región.',
  trucoChef:
    'La clave está en dos cosas: un buen marinado (con naranja agria de verdad) y un empanizado bien adherido. Pasar el pollo por harina antes del huevo asegura que el pan molido se fije y no se desprenda al freír. El aceite debe estar a 180°C: si está muy caliente, el exterior se dora y el interior queda crudo. Para un toque más auténtico, sirve el pollo sobre una tostada de maíz con frijol refrito, como se hace en Los Almendros.',
  tip: 'Puedes marinar el pollo con un día de anticipación y tenerlo listo en el refrigerador. El frijol colado y el plátano frito también se pueden preparar con antelación. Acompaña con una salsa de chile habanero asado y un vaso de agua de jamaica.',
  sustituciones: [
    { falta: 'pollo', reemplazo: 'pavo o guajolote (la proteína original), o una mezcla de pollo y cerdo' },
    { falta: 'achiote', reemplazo: 'achiote molido diluido en un poco de aceite' },
    { falta: 'naranja_agria', reemplazo: 'mezcla de jugo de naranja dulce con vinagre blanco o jugo de limón' },
    { falta: 'platano_macho', reemplazo: 'plátano verde frito o yuca frita' },
    { falta: 'queso_edam_bola', reemplazo: 'queso de bola rallado o queso manchego' },
  ],
  chefInicio:
    'Hoy vas a preparar un Pollo Ticuleño, un plato emblemático de Yucatán: pollo marinado en achiote y naranja agria, empanizado y frito, servido sobre una cama de frijol colado con lechuga, jitomate, aguacate y plátano frito. Es un plato mestizo, lleno de texturas y sabores.',
  chefFinal:
    'Listo. Tienes un Pollo Ticuleño crujiente y jugoso, con todas las guarniciones que lo acompañan. Un pedazo de la tradición de Ticul en tu mesa.',
  erroresComunes: [
    'No marinar el pollo el tiempo suficiente (el sabor no penetra)',
    'No enharinar antes del huevo (el empanizado se desprende)',
    'Freír a temperatura muy alta (se quema el empanizado) o muy baja (se ablanda)',
    'No escurrir bien el pollo (queda grasoso)',
    'Montar el plato demasiado pronto (el empanizado se ablanda)',
  ],
  señalesExito: {
    vista: 'Pollo dorado y crujiente sobre una cama de frijol negro, rodeado de lechuga fresca, rodajas de jitomate, gajos de aguacate y plátano frito.',
    olor: 'Aroma a pollo frito, achiote, frijol y plátano dulce.',
    textura: 'Pollo crujiente por fuera y jugoso por dentro, frijol cremoso, guarniciones frescas y crujientes.',
  },
  rescates: [
    {
      problema: 'El empanizado se desprendió al freír',
      solucion: 'No se presionó bien el pan molido o no se enharinó antes del huevo. Para la próxima, sigue el orden harina-huevo-pan y presiona bien. Si ya se desprendió, fríelo de todos modos; el sabor será el mismo.',
    },
    {
      problema: 'El pollo quedó crudo por dentro',
      solucion: 'El aceite estaba demasiado caliente o las piezas eran muy gruesas. Fríe a temperatura más baja (170°C) por más tiempo, o termina de cocer en el horno a 180°C durante 10 minutos.',
    },
    {
      problema: 'El plátano quedó duro',
      solucion: 'El plátano estaba muy verde. Para la próxima, usa plátano macho maduro pero firme. Si ya está duro, córtalo en rodajas más delgadas y fríelo de nuevo.',
    },
  ],
  tags: [
    'mexicana',
    'yucatan',
    'peninsula',
    'pollo-ticuleno',
    'ticul',
    'achiote',
    'empanizado',
    'frito',
    'mestizo',
    'plato-fuerte',
  ],
  popularidad: 94,
};