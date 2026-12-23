import type { Receta } from '@/types/receta';

export const RELLENO_NEGRO_YUCATECO: Receta = {
  id: 'relleno-negro-yucateco',
  titulo: 'Relleno negro yucateco (chilmole)',
  imagen: require('../../../assets/images/recetas/relleno-negro-yucateco.webp'),
  descripcion:
    'Un guiso de fiesta de la península de Yucatán: piezas de pavo o pollo y "but" (albóndigas de carne con huevo duro) cocidas lentamente en una salsa espesa y oscura hecha a base de recado negro (chilmole), una pasta de chiles carbonizados y especias. Su sabor es profundo, ahumado y ligeramente amargo, y es el plato central del Janal Pixán (Día de Muertos) y de las celebraciones patronales. Un reto de paciencia que enseña a quemar chiles, equilibrar amargor y cocinar un guiso de herencia maya.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'elaboración de recado negro y cocción lenta de un guiso ahumado',
  nivelChef: 5,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 10,
  tiempoMinutos: 300, // 5 horas (incluye reposo del recado)
  dificultad: 'chef',
  ingredientes: [
    // --- Para el recado negro (si se hace desde cero) ---
    { id: 'chile_pais', cantidad: 0.05, unidad: 'kg' }, // ~50 chiles secos
    { id: 'pimienta_gorda', cantidad: 0.005, unidad: 'kg' }, // 4 piezas
    { id: 'pimienta_negra', cantidad: 0.005, unidad: 'kg' }, // 4 piezas
    { id: 'clavo', cantidad: 4, unidad: 'pieza' },
    { id: 'comino', cantidad: 0.01, unidad: 'kg' }, // 1 cucharada
    { id: 'ajo_asado', cantidad: 3, unidad: 'pieza' },
    { id: 'cebolla_asada', cantidad: 0.5, unidad: 'pieza' },
    { id: 'tortilla_maiz', cantidad: 2, unidad: 'pieza' }, // para quemar
    { id: 'agua', cantidad: 1, unidad: 'litro' }, // para remojar
    { id: 'sal', cantidad: 0.01, unidad: 'kg' },
    // --- Para el guiso ---
    { id: 'pavo', cantidad: 1, unidad: 'pieza' }, // o pollo entero
    { id: 'carne_molida_cerdo', cantidad: 0.4, unidad: 'kg' }, // para el "but"
    { id: 'huevo', cantidad: 6, unidad: 'pieza' }, // 4 para but, 2 para servir
    { id: 'jitomate', cantidad: 0.2, unidad: 'kg' }, // asado y picado
    { id: 'cebolla_blanca', cantidad: 0.5, unidad: 'pieza' }, // asada y picada
    { id: 'chile_xcatic', cantidad: 1, unidad: 'pieza' }, // sin venas ni semillas
    { id: 'pimiento_morron', cantidad: 1, unidad: 'pieza' },
    { id: 'epazote', cantidad: 0.05, unidad: 'kg' },
    { id: 'masa_maiz', cantidad: 0.1, unidad: 'kg' }, // para espesar
    { id: 'manteca_cerdo', cantidad: 0.05, unidad: 'kg' }, // para sofreír
    { id: 'harina_trigo', cantidad: 0.025, unidad: 'kg' }, // opcional, para espesar
    { id: 'sal', cantidad: 0.01, unidad: 'kg' },
  ],
  aprendizajes: [
    'elaboración de recado negro (chilmole)',
    'quemado controlado de chiles',
    'cocción lenta de un guiso de herencia maya',
    'preparación de "but" (albóndigas con huevo duro)',
    'equilibrio del amargor y el ahumado',
    'cocina de fiesta yucateca',
  ],
  tecnicas: [
    'tostado',
    'quemado',
    'remojo',
    'molienda',
    'coccion-lenta',
    'espesado',
    'albondigas',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara el recado negro (chilmole)',
      descripcion:
        'Calienta un comal o sartén y coloca los chiles país. Con ayuda de un cerillo, préndeles fuego hasta que se incineren por completo, cuidando que no se conviertan en ceniza total. Retira y sumérgelos en agua con sal. Deja reposar 24 horas (mínimo una noche) para disminuir el amargor. Al día siguiente, escurre y muele con las pimientas, clavo, comino, ajo asado, cebolla asada y las tortillas quemadas hasta formar una pasta suave y homogénea.',
      tiempo: '30 min + 24 h de reposo',
      consejo:
        'El quemado es el paso más crítico. Busca un color negro intenso, no gris ceniza. Si los chiles se hacen ceniza total, el sabor será excesivamente amargo. El reposo en agua es obligatorio para suavizar el amargor.',
      porQue:
        'El chile carbonizado y la tortilla quemada son los que dan el color negro y el sabor ahumado profundo, característicos del plato.',
      mensajeChef:
        'El recado negro se hace con fuego y paciencia. No hay atajos.',
      señalCorrecta:
        'Chiles completamente negros pero aún con cuerpo, no cenizos. Pasta oscura, homogénea, con aroma ahumado intenso.',
      errorEvitar:
        'Quemar los chiles hasta convertirlos en ceniza (amargor extremo) u omitir el reposo en agua.',
    },
    {
      numero: 2,
      titulo: 'Cocina y dora el pavo (o pollo)',
      descripcion:
        'Cocina el pavo en agua abundante con sal, pimienta gorda y pimienta negra hasta que esté tierno. Retira las piezas y reserva el caldo de cocción. Unta las piezas escurridas con un poco de recado negro y ásalas a las brasas o en un comal caliente hasta dorar ligeramente. Regresa las piezas doradas al caldo de cocción.',
      tiempo: '1 hora',
      consejo:
        'Dorar las piezas con recado negro antes de regresarlas al caldo intensifica el sabor ahumado y sella la superficie.',
      porQue:
        'El dorado con recado negro crea una costra de sabor que se integra al caldo durante la cocción lenta.',
      mensajeChef:
        'El pavo se dora para que el ahumado penetre hasta el centro.',
      señalCorrecta:
        'Piezas de pavo tiernas, ligeramente doradas por fuera, jugosas por dentro.',
      errorEvitar:
        'Sobre-cocer el pavo hasta que se deshaga, o no dorarlo antes de regresarlo al caldo.',
    },
    {
      numero: 3,
      titulo: 'Prepara el "but" (albóndigas con huevo duro)',
      descripcion:
        'Cocina 4 huevos, pélalos y separa las claras de las yemas. Pica las claras finamente. Mezcla la carne de cerdo molida con las claras picadas, sal, jitomate asado y picado, cebolla asada y picada, chile xcatic finamente picado y un poco de recado negro diluido en agua. Forma bolitas y coloca una yema de huevo entera en el centro de cada una, cerrando bien.',
      tiempo: '30 minutos',
      consejo:
        'El "but" es la albóndiga tradicional. La yema entera en el centro es un detalle de textura y sorpresa al cortar. Sella bien la carne alrededor de la yema para que no se escape.',
      porQue:
        'El "but" aporta textura y proteína al guiso, y la yema entera es una seña de identidad del plato.',
      mensajeChef:
        'El but es una sorpresa dentro de otra sorpresa.',
      señalCorrecta:
        'Albóndigas firmes, bien cerradas, con la yema contenida en el centro.',
      errorEvitar:
        'Dejar la yema expuesta o hacer las albóndigas demasiado grandes (no se cocen por dentro).',
    },
    {
      numero: 4,
      titulo: 'Prepara el sofrito y espesa la salsa',
      descripcion:
        'En una olla grande, calienta la manteca de cerdo y sofríe el jitomate y la cebolla picados. Diluye el resto del recado negro en el caldo de cocción del pavo y pásalo por un colador. Agrégalo a la olla. Incorpora la harina de trigo (o masa de maíz diluida) poco a poco, moviendo constantemente, para espesar ligeramente la salsa.',
      tiempo: '20 minutos',
      consejo:
        'Colar el recado diluido elimina grumos y partes duras, dando una salsa más sedosa. La harina o masa es el espesante tradicional; agrégala en hilo para evitar grumos.',
      porQue:
        'El sofrito y el espesante dan cuerpo a la salsa, que debe cubrir la carne sin ser un caldo aguado.',
      mensajeChef:
        'Una salsa negra bien espesada es el alma del relleno.',
      señalCorrecta:
        'Salsa oscura, ligeramente espesa, sin grumos, con aroma a recado y sofrito.',
      errorEvitar:
        'Agregar el espesante de golpe (se forman grumos) o no colar el recado (textura irregular).',
    },
    {
      numero: 5,
      titulo: 'Cocina el guiso lentamente',
      descripcion:
        'Incorpora las piezas de pavo doradas, las albóndigas de "but", el epazote y sal al gusto. Tapa y cocina a fuego medio-bajo durante aproximadamente 2 horas, moviendo ocasionalmente, hasta que la salsa espese y los sabores se integren profundamente.',
      tiempo: '2 horas',
      consejo:
        'La cocción lenta es esencial: el ahumado y el amargor del recado necesitan tiempo para equilibrarse y volverse profundos, no agresivos.',
      porQue:
        'La cocción prolongada permite que la carne absorba los sabores de la salsa y que el amargor del chile quemado se suavice.',
      mensajeChef:
        'El relleno negro no se apura. Se cocina como se espera una fiesta.',
      señalCorrecta:
        'Salsa espesa y oscura, carne muy tierna, sabores integrados, sin amargor desagradable.',
      errorEvitar:
        'Cocinar a fuego alto (se seca y se quema) o probar y ajustar antes de tiempo (el sabor cambia al reducir).',
    },
    {
      numero: 6,
      titulo: 'Termina con huevo y sirve',
      descripcion:
        'Antes de servir, agrega los huevos duros restantes (enteros o partidos por la mitad) y deja que se calienten en la salsa. Sirve el relleno negro en platos hondos, con la carne, las albóndigas y los huevos, bañado generosamente con la salsa. Acompaña con tortillas de maíz recién hechas y, si se desea, salsa de habanero.',
      tiempo: '10 minutos',
      consejo:
        'Los huevos duros al final son un clásico. Se sirven enteros o partidos, y se calientan en la salsa sin cocerse demasiado.',
      porQue:
        'El huevo duro es una guarnición tradicional que añade textura y completa la proteína del plato.',
      mensajeChef:
        'El relleno negro se sirve con generosidad, como se sirve una tradición.',
      señalCorrecta:
        'Plato con salsa negra y espesa, piezas de carne tiernas, albóndigas con yema, huevos duros y aroma ahumado.',
      errorEvitar:
        'Servir el plato frío o con la salsa demasiado líquida.',
    },
  ],
  historiaChef:
    'El relleno negro, también conocido como chilmole, es uno de los platillos más antiguos y emblemáticos de Yucatán. Su origen se remonta a la época prehispánica, cuando los mayas ya preparaban una pasta de chiles rojos secos molidos y quemados que diluían para cubrir la carne de las presas que cazaban. Con la llegada de los españoles, se incorporaron el cerdo, las especias del Viejo Mundo y la técnica de las albóndigas. El plato está profundamente ligado al Janal Pixán (Día de Muertos), pues se prepara tradicionalmente en noviembre como ofrenda a los difuntos. Según la tradición oral, se ofrecía en los funerales para que la familia del fallecido "le extrajera los pecados" y pudiera descansar en paz. También es el plato central de las fiestas patronales y, en la vida cotidiana, se acostumbra comerlo los martes en los mercados y fondas de Mérida. Su color negro, que proviene del chile carbonizado, es tan característico que ha inspirado incluso versiones de tacos al pastor en esa tonalidad.',
  trucoChef:
    'Si no quieres quemar los chiles en casa (el humo es intenso), puedes comprar recado negro ya preparado en mercados de Mérida o tiendas especializadas. Busca una pasta oscura, húmeda y con aroma ahumado. La receta tradicional exige hacerlo desde cero, pero el recado comercial es una alternativa digna. Para un sabor más profundo, tuesta las especias enteras (pimienta gorda, clavo, comino) antes de molerlas.',
  tip: 'El relleno negro sabe mejor al día siguiente, cuando los sabores se han asentado. Puedes prepararlo con un día de anticipación y recalentarlo suavemente. Acompaña con tortillas de maíz, salsa de habanero y, si quieres lucirte, un poco de cebolla morada encurtida.',
  sustituciones: [
    { falta: 'chile_pais', reemplazo: 'chile ancho o guajillo (el sabor será menos ahumado y más dulce, pero funcional)' },
    { falta: 'pavo', reemplazo: 'pollo entero, gallina o pato' },
    { falta: 'recado_negro', reemplazo: 'recado negro comercial de buena calidad (busca pasta oscura y aromática)' },
    { falta: 'masa_maiz', reemplazo: 'harina de trigo (disuelta en agua fría) para espesar' },
  ],
  chefInicio:
    'Hoy vas a preparar un plato de herencia maya: el relleno negro. Vamos a quemar chiles para hacer el recado, a cocinar un pavo lentamente y a formar las albóndigas de "but" con huevo duro. Es un platillo de paciencia y fuego, pero el resultado es un guiso de una profundidad increíble.',
  chefFinal:
    'Listo. Tienes un relleno negro yucateco con salsa oscura y espesa, carne tierna y albóndigas con yema. Un plato de fiesta que huele a tradición y a ahumado. ¡A disfrutar!',
  erroresComunes: [
    'Quemar los chiles hasta convertirlos en ceniza total (amargor excesivo)',
    'Omitir el reposo de los chiles en agua (el amargor no se suaviza)',
    'No colar el recado diluido (textura irregular en la salsa)',
    'Agregar el espesante de golpe (se forman grumos)',
    'Cocer el guiso a fuego alto (se seca y se quema)',
  ],
  señalesExito: {
    vista: 'Salsa negra, espesa y brillante que cubre la carne; albóndigas con yema visible al cortar; huevos duros enteros o partidos.',
    olor: 'Aroma profundo y ahumado, con notas de especias (pimienta gorda, clavo, comino) y un ligero toque de epazote.',
    textura: 'Carne muy tierna que se deshebra fácilmente; albóndigas jugosas; salsa sedosa que cubre la cuchara.',
  },
  rescates: [
    {
      problema: 'El relleno quedó demasiado amargo',
      solucion: 'El amargor excesivo viene de chiles demasiado quemados. Agrega un poco más de caldo y cocina 30 minutos más. Si persiste, incorpora una cucharadita de azúcar o un trozo de chocolate amargo para redondear el sabor.',
    },
    {
      problema: 'La salsa quedó muy líquida',
      solucion: 'Disuelve una cucharada de masa de maíz o harina en agua fría y agrégala en hilo, moviendo constantemente. Cocina 10 minutos más hasta que espese.',
    },
    {
      problema: 'Las albóndigas se deshicieron en la salsa',
      solucion: 'Se formaron demasiado grandes o no se sellaron bien. Para la próxima, hazlas más pequeñas y fríelas ligeramente antes de agregarlas al guiso. Si ya se deshicieron, el sabor será el mismo; sirve como una salsa espesa con carne.',
    },
  ],
  tags: [
    'mexicana',
    'yucatan',
    'peninsula',
    'relleno-negro',
    'chilmole',
    'recado-negro',
    'janal-pixan',
    'plato-fiesta',
    'maya',
  ],
  popularidad: 96,
};