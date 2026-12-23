import type { Receta } from '@/types/receta';

export const TIKIN_XIC: Receta = {
  id: 'tikin-xic',
  titulo: 'Tikin Xic yucateco',
  imagen: require('../../../assets/images/recetas/tikin-xic.webp'),
  descripcion:
    'Pescado blanco de la península (mero, huachinango o boquinete) abierto en corte mariposa, marinado en una pasta de achiote y especias diluida en naranja agria, y cocinado lentamente envuelto en hoja de plátano sobre brasas. Un plato de herencia maya que enseña a marinar un pescado entero, a usar la hoja de plátano como envoltura y a lograr una cocción jugosa con sabor ahumado.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'marinado en achiote y cocción envuelto en hoja de plátano',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 6,
  tiempoMinutos: 90, // 30 min de preparación + 3 h de marinado (pero el tiempo activo es ~1h)
  dificultad: 'media',
  ingredientes: [
    // --- Pescado y marinado ---
    { id: 'pescado_mero', cantidad: 3, unidad: 'kg' }, // entero, abierto en mariposa
    { id: 'achiote', cantidad: 0.2, unidad: 'kg' },
    { id: 'naranja_agria', cantidad: 1, unidad: 'litro' }, // aprox. 6-8 naranjas
    { id: 'ajo', cantidad: 6, unidad: 'pieza' },
    { id: 'pimienta_gorda', cantidad: 0.005, unidad: 'kg' },
    { id: 'pimienta_negra', cantidad: 0.005, unidad: 'kg' },
    { id: 'comino', cantidad: 0.005, unidad: 'kg' },
    { id: 'orégano', cantidad: 0.01, unidad: 'kg' },
    { id: 'sal', cantidad: 0.02, unidad: 'kg' },
    // --- Para envolver y aromatizar ---
    { id: 'hoja_platano', cantidad: 2, unidad: 'pieza' }, // grandes, pasadas por fuego
    { id: 'cebolla_morada', cantidad: 2, unidad: 'pieza' },
    { id: 'jitomate', cantidad: 3, unidad: 'pieza' },
    { id: 'chile_xcatic', cantidad: 3, unidad: 'pieza' },
    { id: 'pimiento_morron', cantidad: 2, unidad: 'pieza' }, // pimiento morrón
    { id: 'epazote', cantidad: 0.005, unidad: 'kg' },  // 5 hojas ≈ 5 g
    { id: 'cerveza_clara', cantidad: 0.33, unidad: 'litro' }, // una lata
    { id: 'aceite_vegetal', cantidad: 0.05, unidad: 'litro' },
  ],
  aprendizajes: [
    'corte mariposa de pescado entero',
    'elaboración de marinado de achiote',
    'uso de hoja de plátano como envoltura',
    'cocción a las brasas o al horno',
    'equilibrio de sabores ahumados y ácidos',
    'cocina yucateca de herencia maya',
  ],
  tecnicas: ['marinado', 'corte-mariposa', 'coccion-en-hoja', 'asado-a-las-brasas', 'equilibrio-sabores'],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara el pescado (corte mariposa)',
      descripcion:
        'Lava perfectamente el pescado entero y sécalo con papel absorbente. Con un cuchillo filoso, ábrelo por la mitad a lo largo (corte mariposa), desde la cabeza hasta la cola, sin separar las dos mitades. Retira el espinazo y las espinas grandes con cuidado, dejando la piel intacta. Sazona generosamente por ambos lados con sal y pimienta.',
      tiempo: '15 minutos',
      consejo:
        'Pide en la pescadería que lo abran en mariposa, pero si lo haces tú, usa un cuchillo bien afilado y ve despacio. El espinazo debe salir entero para que el pescado quede plano.',
      porQue:
        'El corte mariposa permite que el pescado se marine de manera uniforme y se cocine parejo, además de que es la forma tradicional de prepararlo.',
      mensajeChef:
        'El pescado se abre como un libro, con respeto y precisión.',
      señalCorrecta:
        'Pescado abierto y plano, sin espinazo ni espinas grandes, piel intacta.',
      errorEvitar:
        'Romper la piel o dejar espinas que arruinen la textura al comer.',
    },
    {
      numero: 2,
      titulo: 'Elabora el marinado de achiote',
      descripcion:
        'En un tazón, disuelve la pasta de achiote en el jugo de naranja agria. Agrega el ajo finamente picado, la pimienta gorda molida, la pimienta negra, el comino, el orégano y la sal. Mezcla hasta obtener una pasta homogénea y ligeramente espesa. Si está muy densa, agrega más jugo de naranja.',
      tiempo: '10 minutos',
      consejo:
        'El jugo de naranja agria es clave: aporta acidez y aromas que equilibran el sabor terroso del achiote. Si no lo encuentras, usa una mezcla de jugo de naranja dulce con un poco de vinagre o jugo de limón.',
      porQue:
        'El achiote es la base del sabor y el color rojizo característico del plato. La naranja agria lo diluye y lo hace penetrar en la carne.',
      mensajeChef:
        'El achiote se disuelve en cítrico, no en agua. Ahí está su magia.',
      señalCorrecta:
        'Marinado rojo oscuro, espeso, con aroma a especias y cítrico.',
      errorEvitar:
        'Usar poca naranja agria (el marinado queda pastoso y no penetra) o demasiada (se vuelve aguado).',
    },
    {
      numero: 3,
      titulo: 'Marina el pescado',
      descripcion:
        'Unta el marinado de achiote de manera generosa por ambos lados del pescado, asegurándote de cubrir todos los pliegues y la piel. Colócalo en un recipiente hondo, tapa con papel plástico y deja marinar en el refrigerador durante al menos 3 horas (idealmente toda la noche).',
      tiempo: '3 horas (o toda la noche)',
      consejo:
        'Entre más tiempo, mejor. Si lo dejas toda la noche, los sabores penetran profundamente y la carne queda más tierna. Voltea el pescado a la mitad del marinado.',
      porQue:
        'El marinado no solo da sabor, también ayuda a que la carne del pescado se ablande ligeramente gracias a la acidez de la naranja.',
      mensajeChef:
        'El pescado se marina con tiempo, no con prisa.',
      señalCorrecta:
        'Pescado completamente cubierto de marinado rojo, con aroma intenso a especias.',
      errorEvitar:
        'Marinar por menos de 1 hora (el sabor no penetra) o dejar el pescado fuera del refrigerador.',
    },
    {
      numero: 4,
      titulo: 'Prepara la hoja de plátano y las verduras',
      descripcion:
        'Pasa las hojas de plátano por la llama de la estufa o sobre un comal caliente durante unos segundos, hasta que se ablanden y se vuelvan flexibles (se "marchiten"). Corta la cebolla morada, el jitomate, los chiles xcatic y el pimiento en rodajas o tiras. Reserva.',
      tiempo: '10 minutos',
      consejo:
        'Pasar la hoja por el fuego la hace flexible y evita que se rompa al envolver. Si no tienes estufa de gas, puedes usar un sartén caliente.',
      porQue:
        'La hoja de plátano actúa como una envoltura que atrapa los vapores y los aromas, y al asarse aporta un ligero sabor ahumado y vegetal.',
      mensajeChef:
        'La hoja de plátano es el papel de regalo del Tikin Xic.',
      señalCorrecta:
        'Hojas flexibles, ligeramente brillantes, sin romperse al doblarlas.',
      errorEvitar:
        'Usar hojas secas o rígidas (se rompen al envolver) o no pasarlas por el fuego.',
    },
    {
      numero: 5,
      titulo: 'Arma el Tikin Xic',
      descripcion:
        'Coloca una hoja de plátano grande sobre la mesa. Pon el pescado marinado encima, con la piel hacia abajo. Sobre el pescado, acomoda las rodajas de cebolla morada, jitomate, chiles xcatic, pimiento y unas hojas de epazote. Rocía con un poco de cerveza y aceite de oliva. Envuelve el pescado con la hoja de plátano, formando un paquete bien cerrado. Si es necesario, usa otra hoja para reforzar.',
      tiempo: '10 minutos',
      consejo:
        'No aprietes demasiado el paquete: debe quedar algo holgado para que el vapor circule. Sella bien los bordes doblando la hoja.',
      porQue:
        'Las verduras y la cerveza aportan humedad y aromas que se concentran dentro del paquete durante la cocción.',
      mensajeChef:
        'El Tikin Xic se envuelve como un tesoro.',
      señalCorrecta:
        'Paquete bien cerrado, con las verduras visibles a través de la hoja, sin romperla.',
      errorEvitar:
        'Sobrellenar el paquete o no cerrarlo bien (se escapan los jugos).',
    },
    {
      numero: 6,
      titulo: 'Cocina a las brasas (tradicional) o al horno',
      descripcion:
        'Tradicional: Coloca el paquete sobre una parrilla a unas brasas medianas (no fuego directo) y cocina durante 40-60 minutos, volteando con cuidado a la mitad. El pescado está listo cuando la carne se ve opaca y se desmenuza fácilmente con un tenedor.\nHorno: Precalienta a 180°C. Coloca el paquete en una charola y hornea durante 30-40 minutos, hasta que el pescado esté bien cocido y jugoso.',
      tiempo: '40-60 minutos (brasas) / 30-40 minutos (horno)',
      consejo:
        'Si usas brasas, el fuego debe ser moderado, no alto. La hoja de plátano se irá tostando y aportará un aroma ahumado. Si usas horno, revisa a los 30 minutos para no pasarte de cocción.',
      porQue:
        'La cocción lenta y envolvente permite que el pescado se cocine en sus propios jugos y absorba los sabores del marinado y de las verduras.',
      mensajeChef:
        'El fuego lento y la hoja de plátano hacen el trabajo. Tú solo espera.',
      señalCorrecta:
        'Pescado opaco, jugoso, que se desmenuza fácilmente. La hoja de plátano ligeramente tostada.',
      errorEvitar:
        'Cocer a fuego alto (se seca el pescado) o destapar el paquete antes de tiempo (se pierden los vapores).',
    },
    {
      numero: 7,
      titulo: 'Sirve',
      descripcion:
        'Retira el paquete del fuego y ábrelo con cuidado (el vapor es intenso). Sirve el pescado con las verduras y los jugos que soltó. Acompaña con tortillas de maíz calientes, cebolla morada encurtida con limón y una salsa de habanero. También puedes servir el pescado desmenuzado en tacos.',
      tiempo: '5 minutos',
      consejo:
        'El Tikin Xic se disfruta mucho en tacos: desmenuza el pescado con las verduras y sírvelo en tortillas calientes con un poco de su jugo.',
      porQue:
        'Las guarniciones frescas y ácidas (cebolla encurtida, salsa de habanero) contrastan con la riqueza del pescado marinado.',
      mensajeChef:
        'El Tikin Xic se comparte: se pone al centro y cada quien arma su taco.',
      señalCorrecta:
        'Pescado entero, rodeado de verduras, con jugos aromáticos en el fondo del paquete.',
      errorEvitar:
        'Servir el plato frío o sin las guarniciones frescas que equilibran el sabor.',
    },
  ],
  historiaChef:
    'El Tikin Xic es un platillo de origen maya cuyo nombre proviene de las palabras tikin (cosa seca) y xiik (aleta), en referencia a la forma en que se corta el pescado en mariposa, dejando las aletas extendidas. Tradicionalmente se considera que se originó en Isla Mujeres, Quintana Roo, cuando ese territorio aún formaba parte de Yucatán, por lo que se le considera parte de la gastronomía yucateca. La técnica es ancestral: se marina el pescado con achiote y especias, se envuelve en hoja de plátano y se asa lentamente a las brasas, tradicionalmente de coco seco o de manglar. Con la llegada de los españoles se incorporaron ingredientes como la naranja agria y las especias del Viejo Mundo, que se integraron al recado. Hoy es un plato emblemático de la Cuaresma y de la cocina peninsular, y se sirve tanto en restaurantes de lujo como en fondas y mercados.',
  trucoChef:
    'La clave está en dos cosas: un buen marinado (con naranja agria de verdad, no sustitutos) y un pescado fresco de carne firme. El mero es el más tradicional, pero el huachinango, el robalo o el boquinete funcionan de maravilla. Si no consigues hoja de plátano, puedes usar papel aluminio, aunque el sabor no será el mismo.',
  tip: 'Puedes preparar el marinado con un día de anticipación y tenerlo listo en el refrigerador. También puedes asar el Tikin Xic en una sartén grande con tapa a fuego medio-bajo, aunque el sabor ahumado de las brasas es insustituible.',
  sustituciones: [
    { falta: 'pescado_mero', reemplazo: 'huachinango, robalo, pargo o boquinete (pescados blancos de carne firme)' },
    { falta: 'achiote', reemplazo: 'achiote molido diluido en un poco de aceite (la textura cambia, pero el sabor es similar)' },
    { falta: 'naranja_agria', reemplazo: 'mezcla de jugo de naranja dulce con vinagre blanco o jugo de limón' },
    { falta: 'hoja_platano', reemplazo: 'papel aluminio (menos aromático, pero funcional)' },
    { falta: 'chile_xcatic', reemplazo: 'chile güero, chile amarillo o pimiento morrón en tiras' },
  ],
  chefInicio:
    'Hoy vas a preparar un Tikin Xic yucateco: un pescado entero abierto en mariposa, marinado en achiote y especias, y cocinado envuelto en hoja de plátano. Es un plato de herencia maya, con un sabor ahumado y profundo que te va a encantar.',
  chefFinal:
    'Listo. Tienes un Tikin Xic con pescado jugoso, marinado rojo y aromas de achiote y naranja agria. Un pedazo de la península de Yucatán en tu mesa. ¡A disfrutar!',
  erroresComunes: [
    'No marinar el pescado el tiempo suficiente (el sabor no penetra)',
    'Usar un pescado que no sea firme (se deshace al cocer)',
    'No pasar la hoja de plátano por el fuego (se rompe al envolver)',
    'Cocer a fuego alto (se seca el pescado)',
    'No cerrar bien el paquete (se escapan los jugos y aromas)',
  ],
  señalesExito: {
    vista: 'Pescado entero, bañado en marinado rojo, rodeado de verduras y con la hoja de plátano ligeramente tostada.',
    olor: 'Aroma a achiote, naranja agria, especias y un ligero toque ahumado de la hoja de plátano.',
    textura: 'Pescado firme pero jugoso, que se desmenuza fácilmente con el tenedor. Verduras suaves.',
  },
  rescates: [
    {
      problema: 'El pescado quedó seco',
      solucion: 'Se coció demasiado. La próxima vez, reduce el tiempo de cocción y revisa a los 30 minutos. Si ya está seco, sirve el pescado desmenuzado en tacos con una salsa fresca para aportar humedad.',
    },
    {
      problema: 'El marinado quedó muy salado',
      solucion: 'La pasta de achiote comercial ya suele tener sal. Ajusta la sal en el marinado. Si ya está salado, sirve el pescado con una guarnición ácida (cebolla encurtida, limón) para equilibrar.',
    },
    {
      problema: 'La hoja de plátano se rompió al envolver',
      solucion: 'No la pasaste suficiente tiempo por el fuego. Para la próxima, ablanda bien la hoja. Si ya se rompió, envuelve el paquete con una segunda hoja o con papel aluminio.',
    },
  ],
  tags: [
    'mexicana',
    'yucatan',
    'peninsula',
    'tikin-xic',
    'pescado',
    'achiote',
    'hoja-platano',
    'maya',
    'cuaresma',
  ],
  popularidad: 93,
};