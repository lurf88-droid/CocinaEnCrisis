import type { Receta } from '@/types/receta';

export const CHAMORRO_PIBIL_YUCATECO: Receta = {
  id: 'chamorro-pibil-yucateco',
  titulo: 'Chamorro Pibil yucateco',
  imagen: require('../../../assets/images/recetas/chamorro-pibil-yucateco.webp'),
  descripcion:
    'Un chamorro de cerdo (pierna) marinado en una pasta de achiote y jugo de naranja agria, con especias y aromáticos, y cocido lentamente envuelto en hojas de plátano. El resultado es una carne extremadamente tierna, jugosa y profundamente aromática, que se desprende del hueso. Un plato de fiesta que enseña a marinar un corte grande, a usar la hoja de plátano como envoltura y a lograr una cocción lenta que concentra todos los sabores.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'marinado en achiote y cocción lenta envuelto en hoja de plátano',
  nivelChef: 4,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 6,
  tiempoMinutos: 210, // 30 min activos + 2 h de marinado + 2 h de horno
  dificultad: 'avanzada',
  ingredientes: [
    // --- Chamorro y marinada ---
    { id: 'chamorro_cerdo', cantidad: 2, unidad: 'pieza' }, // approx. 2 kg en total
    { id: 'achiote', cantidad: 0.08, unidad: 'kg' }, // 80 g
    { id: 'naranja_agria', cantidad: 0.25, unidad: 'litro' }, // 1 taza de jugo
    { id: 'vinagre', cantidad: 0.06, unidad: 'litro' }, // 3 cucharadas
    { id: 'ajo', cantidad: 4, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 0.5, unidad: 'pieza' },
    { id: 'pimienta_gorda', cantidad: 4, unidad: 'pieza' },
    { id: 'oregano_seco', cantidad: 0.01, unidad: 'kg' }, // 1 cucharada
    { id: 'comino', cantidad: 0.0025, unidad: 'kg' }, // 1/2 cucharadita
    { id: 'sal', cantidad: 0.015, unidad: 'kg' },
    // --- Para envolver y acompañar ---
    { id: 'hoja_platano', cantidad: 3, unidad: 'pieza' }, // grandes, pasadas por fuego
    { id: 'cebolla_morada', cantidad: 2, unidad: 'pieza' }, // para curtir
    { id: 'chile_habanero', cantidad: 1, unidad: 'pieza' },
    { id: 'limon', cantidad: 3, unidad: 'pieza' },
    { id: 'tortilla_maiz', cantidad: 18, unidad: 'pieza' },
  ],
  aprendizajes: [
    'marinado de un corte grande de carne',
    'uso de la hoja de plátano como envoltura',
    'cocción lenta en horno',
    'elaboración de cebolla morada curtida',
    'equilibrio de sabores terrosos y ácidos',
    'cocina yucateca de fiesta',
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
        'En una licuadora, agrega la pasta de achiote, el jugo de naranja agria, el vinagre, los ajos, la cebolla, la pimienta gorda, el orégano, el comino y la sal. Licúa hasta obtener una mezcla homogénea y sin grumos. Si está muy espesa, agrega un poco más de jugo de naranja.',
      tiempo: '10 minutos',
      consejo:
        'El jugo de naranja agria es fundamental para equilibrar el sabor terroso del achiote. Si no lo encuentras, usa una mezcla de jugo de naranja dulce con vinagre blanco.',
      porQue:
        'La marinada es la que da sabor y color al chamorro. La naranja agria aporta acidez y ayuda a que la carne se ablande durante la cocción.',
      mensajeChef:
        'La marinada es el alma del chamorro pibil: achiote, cítrico y especias en perfecta armonía.',
      señalCorrecta:
        'Marinada de color rojo oscuro, espesa, con aroma a especias y cítrico.',
      errorEvitar:
        'Usar poca naranja agria (la marinada queda pastosa) o no licuar bien (quedan grumos).',
    },
    {
      numero: 2,
      titulo: 'Marina el chamorro',
      descripcion:
        'Coloca los chamorros en un refractario o bolsa de plástico grande. Vierte la marinada sobre ellos, asegurándote de cubrir toda la superficie. Tapa y refrigera durante al menos 2 horas (idealmente toda la noche), volteando ocasionalmente.',
      tiempo: '2 horas (o toda la noche)',
      consejo:
        'Entre más tiempo, mejor. Si lo dejas toda la noche, los sabores penetran profundamente y la carne queda más tierna.',
      porQue:
        'El marinado penetra las fibras de la carne, aportando sabor y jugosidad. La acidez de la naranja agria actúa como ablandador natural.',
      mensajeChef:
        'La carne se marina con tiempo, no con prisa. La paciencia es un ingrediente invisible.',
      señalCorrecta:
        'Chamorros completamente cubiertos de marinada roja, con aroma intenso a especias.',
      errorEvitar:
        'Marinar por menos de 1 hora (el sabor no penetra) o dejar la carne fuera del refrigerador.',
    },
    {
      numero: 3,
      titulo: 'Prepara las hojas de plátano y el refractario',
      descripcion:
        'Pasa las hojas de plátano por la llama de la estufa o sobre un comal caliente durante unos segundos, hasta que se ablanden y se vuelvan flexibles. Forra un refractario apto para horno con las hojas, asegurándote de que sobresalgan por los bordes.',
      tiempo: '10 minutos',
      consejo:
        'Pasar la hoja por el fuego la hace flexible y evita que se rompa al envolver. Deja que sobresalgan lo suficiente para poder cubrir la carne después.',
      porQue:
        'La hoja de plátano es la envoltura tradicional. Aporta un aroma vegetal y ligeramente ahumado, y atrapa los vapores durante la cocción.',
      mensajeChef:
        'Las hojas de plátano son el papel de regalo del chamorro pibil.',
      señalCorrecta:
        'Refractario forrado, sin huecos, con hojas flexibles que sobresalen por los bordes.',
      errorEvitar:
        'Usar hojas secas o rígidas (se rompen) o no dejar suficiente hoja para cubrir después.',
    },
    {
      numero: 4,
      titulo: 'Arma y cuece el chamorro pibil',
      descripcion:
        'Coloca los chamorros marinados sobre las hojas de plátano en el refractario. Vierte la marinada restante por encima. Cubre completamente con más hojas de plátano, doblando los bordes hacia dentro para sellar. Tapa el refractario con papel aluminio y hornea a 200°C durante aproximadamente 2 horas, o hasta que la carne esté muy tierna y se desprenda del hueso.',
      tiempo: '2 horas',
      consejo:
        'El papel aluminio ayuda a sellar los vapores y a que la carne se cocine de manera uniforme. Si la superficie se dora demasiado, reduce la temperatura a 180°C.',
      porQue:
        'La cocción lenta y envolvente permite que el chamorro se cocine en sus propios jugos y absorba los sabores del marinado y de la hoja de plátano.',
      mensajeChef:
        'El horno lento y la hoja de plátano hacen el trabajo. Tú solo espera.',
      señalCorrecta:
        'Carne muy tierna, que se desprende del hueso fácilmente, con la superficie ligeramente dorada.',
      errorEvitar:
        'Hornear a temperatura muy alta (se dora por fuera y queda crudo por dentro) o no cocer el tiempo suficiente.',
    },
    {
      numero: 5,
      titulo: 'Prepara la cebolla curtida',
      descripcion:
        'Mientras el chamorro se cuece, filetea la cebolla morada en julianas finas. Colócala en un tazón y cúbrela con el jugo de limón, el chile habanero en rodajas y una pizca de sal. Deja reposar al menos 30 minutos.',
      tiempo: '30 minutos',
      consejo:
        'La cebolla morada curtida es el contrapunto perfecto para la carne: ácida, fresca y crujiente.',
      porQue:
        'El curtido suaviza el sabor fuerte de la cebolla y aporta acidez y frescura al plato.',
      mensajeChef:
        'La cebolla curtida es el toque de frescura que despierta el paladar.',
      señalCorrecta:
        'Cebolla morada suave, ligeramente transparente, con aroma cítrico.',
      errorEvitar:
        'Cortar la cebolla demasiado gruesa o no dejarla reposar suficiente tiempo.',
    },
    {
      numero: 6,
      titulo: 'Sirve',
      descripcion:
        'Retira el refractario del horno y deja reposar 10 minutos. Desdobla las hojas de plátano con cuidado. Sirve el chamorro con la cebolla curtida, tortillas de maíz calientes y, si se desea, salsa de chile habanero. La carne debe desprenderse del hueso fácilmente.',
      tiempo: '5 minutos',
      consejo:
        'El chamorro pibil se disfruta mucho en tacos: desmenuza la carne con un poco de su jugo y sírvela en tortillas calientes con cebolla curtida.',
      porQue:
        'Las guarniciones frescas y ácidas (cebolla curtida, salsa de habanero) contrastan con la riqueza de la carne marinada.',
      mensajeChef:
        'El chamorro pibil se sirve con generosidad, como se sirve una fiesta.',
      señalCorrecta:
        'Carne tierna, jugosa, con la superficie dorada y aromática, acompañada de cebolla curtida y tortillas calientes.',
      errorEvitar:
        'Servir el plato frío o sin las guarniciones frescas que equilibran el sabor.',
    },
  ],
  historiaChef:
    'El chamorro pibil es una variante de la cochinita pibil, adaptada a un corte de cerdo más grande y jugoso: el chamorro o pierna. La técnica del pibil es de origen prehispánico: los mayas cocinaban carnes de caza (venado, faisán, jabalí) en un horno de tierra llamado pib. Con la llegada de los españoles, se introdujo el cerdo y se incorporaron ingredientes como la naranja agria y las especias del Viejo Mundo. El chamorro, por su tamaño y contenido de hueso, es ideal para esta cocción lenta, ya que queda extremadamente tierno y jugoso. Hoy, el chamorro pibil es un plato de fiesta en Yucatán, servido en celebraciones familiares y restaurantes, y es una excelente alternativa a la cochinita para quienes buscan una porción más grande y vistosa.',
  trucoChef:
    'La clave está en dos cosas: una buena marinada (con naranja agria de verdad) y una cocción lenta y prolongada. El chamorro debe cocerse hasta que la carne se desprenda del hueso fácilmente. Si no tienes hoja de plátano, puedes usar papel aluminio, aunque el sabor no será el mismo. Para un toque más auténtico, añade una hoja de aguacate o hierbasanta al envolver la carne.',
  tip: 'El chamorro pibil sabe mejor al día siguiente, cuando los sabores se han asentado. Puedes prepararlo con un día de anticipación y recalentarlo suavemente en el horno antes de servir. Acompaña con arroz blanco, frijoles negros y cebolla morada curtida.',
  sustituciones: [
    { falta: 'chamorro_cerdo', reemplazo: 'filete de cerdo, costilla de cerdo o una mezcla de cortes' },
    { falta: 'achiote', reemplazo: 'achiote molido diluido en un poco de aceite' },
    { falta: 'naranja_agria', reemplazo: 'mezcla de jugo de naranja dulce con vinagre blanco o jugo de limón' },
    { falta: 'hoja_platano', reemplazo: 'papel aluminio (menos aromático, pero funcional)' },
  ],
  chefInicio:
    'Hoy vas a preparar un chamorro pibil yucateco: un corte de cerdo marinado en achiote y naranja agria, y cocido lentamente envuelto en hojas de plátano. Es un plato de fiesta, con un sabor profundo y ahumado que te va a encantar.',
  chefFinal:
    'Listo. Tienes un chamorro pibil con carne tierna, jugosa y aromática. Un pedazo de la península de Yucatán en tu mesa. ¡A disfrutar!',
  erroresComunes: [
    'No marinar el chamorro el tiempo suficiente (el sabor no penetra)',
    'Hornear a temperatura muy alta (se dora por fuera y queda crudo por dentro)',
    'No pasar las hojas de plátano por el fuego (se rompen al envolver)',
    'Cocer el chamorro en exceso (se seca y pierde jugosidad)',
  ],
  señalesExito: {
    vista: 'Chamorro entero, bañado en marinada roja, rodeado de jugos aromáticos y con las hojas de plátano ligeramente tostadas.',
    olor: 'Aroma a achiote, naranja agria, especias y un ligero toque ahumado de la hoja de plátano.',
    textura: 'Carne muy tierna, que se desprende del hueso fácilmente, jugosa y sabrosa.',
  },
  rescates: [
    {
      problema: 'El chamorro quedó seco',
      solucion: 'Se coció demasiado. La próxima vez, reduce el tiempo de horno y revisa a la hora y media. Si ya está seco, sirve la carne desmenuzada en tacos con un poco de su jugo o una salsa fresca para aportar humedad.',
    },
    {
      problema: 'El chamorro quedó crudo por dentro',
      solucion: 'Se horneó a temperatura muy alta o por poco tiempo. Cubre con papel aluminio y hornea a 160°C por 30 minutos más, o hasta que un palillo insertado en la parte más gruesa salga limpio.',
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
    'chamorro-pibil',
    'pibil',
    'achiote',
    'hoja-platano',
    'cerdo',
    'maya',
    'plato-fiesta',
  ],
  popularidad: 94,
};