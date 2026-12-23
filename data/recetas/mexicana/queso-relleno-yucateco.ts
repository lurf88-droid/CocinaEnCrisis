import type { Receta } from '@/types/receta';

export const QUESO_RELLENO_YUCATECO: Receta = {
  id: 'queso-relleno-yucateco',
  titulo: 'Queso relleno yucateco',
  imagen: require('../../../assets/images/recetas/queso-relleno-yucateco.webp'),
  descripcion:
    'Bola de queso Edam ahuecada y rellena de picadillo de cerdo con especias, aceitunas, alcaparras y huevo, cocida al vapor y servida con salsa blanca maya (k\'ool) y salsa de jitomate asado. Un plato de fiesta que resume el mestizaje de Yucatán y enseña a ahuecar quesos, cocer al vapor grandes piezas y equilibrar sabores dulces, salados y especiados.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'relleno y cocción al vapor de queso de bola',
  nivelChef: 4,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 8,
  tiempoMinutos: 150,
dificultad: 'avanzada',
  ingredientes: [
    { id: 'queso_edam', cantidad: 1.8, unidad: 'kg' },
    { id: 'agua', cantidad: 3, unidad: 'litro' },
    { id: 'carne_molida_cerdo', cantidad: 0.75, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' },
    { id: 'ajo', cantidad: 4, unidad: 'pieza' },
    { id: 'manteca_cerdo', cantidad: 0.1, unidad: 'kg' },
    { id: 'jitomate', cantidad: 0.4, unidad: 'kg' },
    { id: 'pimiento_morron', cantidad: 1, unidad: 'pieza' },
    { id: 'chile_xcatic', cantidad: 2, unidad: 'pieza' },
    { id: 'aceitunas_verdes', cantidad: 0.1, unidad: 'kg' },
    { id: 'alcaparras', cantidad: 0.03, unidad: 'kg' },
    { id: 'pasas', cantidad: 0.08, unidad: 'kg' },
    { id: 'almendra', cantidad: 0.08, unidad: 'kg' },
    { id: 'huevo', cantidad: 4, unidad: 'pieza' },
    { id: 'vinagre', cantidad: 0.06, unidad: 'litro' },
    { id: 'canela', cantidad: 1, unidad: 'pieza' },
    { id: 'pimienta_negra', cantidad: 0.005, unidad: 'kg' },
    { id: 'sal', cantidad: 0.01, unidad: 'kg' },
    { id: 'caldo_pollo', cantidad: 1, unidad: 'litro' },
    { id: 'harina_trigo', cantidad: 0.08, unidad: 'kg' },
    { id: 'epazote', cantidad: 1, unidad: 'manojo' },
  { id: 'chile_habanero', cantidad: 0.02, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.04, unidad: 'litro' },
  ],
  aprendizajes: [
    'ahuecado de queso de bola',
    'cocción al vapor de piezas grandes',
    'elaboración de picadillo dulce-salado',
    'salsas yucatecas: k\'ool y chiltomate',
    'equilibrio de sabores en plato de fiesta',
    'cocina yucateca',
  ],
  tecnicas: [
    'ahuecado',
    'coccion-al-vapor',
    'picadillo',
    'salsa-blanca',
    'salsa-roja',
    'especiado',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Limpia y ahueca el queso',
      descripcion:
        'Retira la cera roja del queso de bola. Corta una tapa circular de unos 2 cm en la parte superior. Con cuchara y paciencia, extrae el queso del interior raspando las paredes hasta dejar una cáscara uniforme de 1.5 cm de grosor. Reserva la tapa y el queso extraído.',
      tiempo: '30 minutos',
      consejo:
        'Trabaja con cuidado para no perforar la cáscara. Una cáscara de 1.5 cm sostiene el relleno y se ablanda al cocerse.',
      porQue:
        'La cáscara de queso es el molde comestible del plato: su grosor decide si resiste o colapsa al vapor.',
      mensajeChef:
        'Al queso se le da forma con mano de orfebre, no con prisa.',
      señalCorrecta:
        'Cáscara uniforme, sin agujeros, que mantiene su forma esférica.',
      errorEvitar:
        'Paredes demasiado delgadas (se rompen) o dejar trozos sueltos dentro (no cabe el relleno).',
    },
    {
      numero: 2,
      titulo: 'Hidrata la cáscara de queso',
      descripcion:
        'Coloca la cáscara ahuecada en un recipiente hondo y cúbrela con agua. Déjala remojar 1-2 horas para que absorba humedad y se vuelva flexible.',
      tiempo: '1-2 horas',
      consejo:
        'Si el queso es muy salado, cambia el agua a la mitad del remojo. También ayuda a desalar ligeramente.',
      porQue:
        'El remojo hidrata la proteína del queso y la vuelve elástica, evitando que se agriete al cocer.',
      mensajeChef:
        'Un buen queso relleno empieza por un buen remojo. La paciencia es un ingrediente invisible.',
      señalCorrecta:
        'Cáscara más suave y flexible al tacto, sin perder su forma.',
      errorEvitar:
        'Omitir el remojo: una cáscara seca se agrietará al vapor.',
    },
    {
      numero: 3,
      titulo: 'Cuece y desmenuza la carne',
      descripcion:
        'Cuece la carne molida de cerdo en agua con un trozo de cebolla y un diente de ajo hasta que esté bien cocida. Escurre, reserva el caldo (útil para el k\'ool) y desmenuza con tenedor.',
      tiempo: '20 minutos',
      consejo:
        'No tires el caldo de cocción: es rico en sabor y sirve de base para la salsa k\'ool.',
      porQue:
        'Cocer primero y desmenuzar da una textura más suave que se impregna mejor de los sabores del guiso.',
      mensajeChef:
        'El cerdo se cuece con calma y se desmenuza con cariño.',
      señalCorrecta:
        'Carne cocida, tierna y fácil de desmenuzar.',
      errorEvitar:
        'Cocer a fuego alto y dejar la carne dura o seca.',
    },
    {
      numero: 4,
      titulo: 'Elabora el picadillo',
      descripcion:
        'Calienta la manteca de cerdo y sofríe cebolla y ajo picados hasta transparentar. Agrega chile dulce y chile xcatic en tiras y sofríe 2 minutos. Incorpora la carne desmenuzada, jitomate picado, aceitunas, alcaparras, pasas, almendras, canela, pimienta y vinagre. Cocina a fuego medio hasta integrar sabores y reducir ligeramente el líquido.',
      tiempo: '25 minutos',
      consejo:
        'Prueba y ajusta: el picadillo debe equilibrar dulce (pasas), ácido (vinagre, aceitunas) y especiado (canela, pimienta).',
      porQue:
        'El contraste dulce-salado-ácido-especiado distingue al queso relleno yucateco del picadillo común.',
      mensajeChef:
        'Un picadillo bien balanceado es una sinfonía de sabores.',
      señalCorrecta:
        'Picadillo jugoso pero no aguado, ingredientes integrados, aroma especiado.',
      errorEvitar:
        'Cocer en exceso hasta secar, o no equilibrar dulce y ácido.',
    },
    {
      numero: 5,
      titulo: 'Rellena y tapa el queso',
      descripcion:
        'Cocina los huevos, pélalos y córtalos en rodajas. Rellena la cáscara con picadillo hasta la mitad, coloca una capa de huevo cocido y termina de rellenar. Coloca la tapa de queso y presiona suavemente para cerrar.',
      tiempo: '15 minutos',
      consejo:
        'No presiones demasiado: el relleno debe quedar ligeramente suelto para que el vapor circule.',
      porQue:
        'La capa de huevo al centro añade textura y es seña de identidad del queso relleno tradicional.',
      mensajeChef:
        'El relleno se acomoda, no se apelmaza.',
      señalCorrecta:
        'Queso relleno hasta el tope, tapado, con superficie relativamente plana.',
      errorEvitar:
        'Rellenar en exceso (el queso se rompe) o dejar huecos de aire (el relleno se desmorona al cortar).',
    },
    {
      numero: 6,
      titulo: 'Cuece al vapor',
      descripcion:
        'Envuelve el queso relleno en un paño de manta limpio y humedecido, luego en papel aluminio. Colócalo en vaporera o en olla grande con rejilla y agua hirviendo. Tapa y cocina al vapor 20-40 minutos, hasta que la cáscara esté blanda y elástica.',
      tiempo: '20-40 minutos',
      consejo:
        'El paño de manta evita que el queso se deforme y absorbe el exceso de humedad.',
      porQue:
        'El vapor derrite suavemente la cáscara sin que pierda forma e integra el relleno caliente.',
      mensajeChef:
        'El vapor es el abrazo que transforma el queso en un plato de fiesta.',
      señalCorrecta:
        'Cáscara ligeramente hinchada, blanda al tacto, que cede a la presión.',
      errorEvitar:
        'Cocer demasiado (el queso se derrite) o muy poco (la cáscara queda dura).',
    },
    {
      numero: 7,
      titulo: 'Prepara la salsa k\'ool',
      descripcion:
        'Calienta el caldo de pollo (puedes mezclarlo con el caldo de cocción de la carne). Añade epazote, aceitunas y alcaparras; deja hervir unos minutos. Aparte, diluye la harina de trigo en agua fría y viértela en hilo sobre el caldo caliente, batiendo constantemente. Cocina hasta espesar ligeramente. Ajusta sal.',
      tiempo: '15 minutos',
      consejo:
        'Diluir la harina en agua fría antes de incorporarla es el secreto para un k\'ool sin grumos. Bate sin parar.',
      porQue:
        'El k\'ool es una salsa de origen maya, bechamel ligera que abraza al queso relleno.',
      mensajeChef:
        'El k\'ool es la suavidad que abraza al queso.',
      señalCorrecta:
        'Salsa blanca, sedosa, ligeramente espesa, sin grumos, con aroma a epazote.',
      errorEvitar:
        'Agregar la harina de golpe o no batir lo suficiente: se forman grumos.',
    },
    {
      numero: 8,
      titulo: 'Prepara el chiltomate',
      descripcion:
        'Asa jitomates, cebolla y chile habanero en comal o sartén caliente hasta que la piel se tueste. Licúa con un poco de agua y sal. En sartén con aceite, fríe la salsa unos minutos hasta que cambie de color y espese ligeramente.',
      tiempo: '15 minutos',
      consejo:
        'El habanero aporta aroma y picor sutil. Si quieres picor más suave, quítaselo antes de licuar o úsalo entero solo para aromatizar.',
      porQue:
        'El chiltomate contrasta con la suavidad del queso y la cremosidad del k\'ool: su acidez y frescura equilibran la riqueza.',
      mensajeChef:
        'El jitomate asado es el sol que corona el plato.',
      señalCorrecta:
        'Salsa roja, ligeramente espesa, aroma ahumado y picor suave.',
      errorEvitar:
        'No freír la salsa después de licuarla: se intensifica su sabor y se elimina el sabor crudo.',
    },
    {
      numero: 9,
      titulo: 'Sirve',
      descripcion:
        'Coloca una cama de salsa k\'ool en un plato hondo. Corta una rebanada de queso relleno (como pastel) y colócala sobre el k\'ool. Baña con chiltomate por encima. Sirve con tortillas de maíz calientes.',
      tiempo: '5 minutos',
      consejo:
        'Se suele llevar el queso entero a la mesa y cortarlo en gajos frente a los comensales. Presentación espectacular.',
      porQue:
        'Las dos salsas y el queso relleno crean una experiencia completa: cremoso, ácido, dulce, especiado y salado.',
      mensajeChef:
        'El queso relleno se sirve como se sirve una fiesta: con generosidad.',
      señalCorrecta:
        'Rebanada que muestra cáscara, picadillo y huevo, bañada en dos salsas de colores contrastantes.',
      errorEvitar:
        'Servir el queso frío o sin las salsas, que son parte integral del plato.',
    },
  ],
  historiaChef:
    'El queso relleno es un símbolo del mestizaje en Yucatán. Su origen se remonta al siglo XVII, cuando barcos holandeses traían bolas de queso Edam a Curazao. La tradición oral cuenta que, una vez consumido el queso, se rellenaban las cáscaras vacías con carnes y verduras disponibles. La práctica llegó a Yucatán, donde se adaptó con ingredientes locales: picadillo de cerdo, chile xcatic, especias mayas, y se terminó de cocer en el k\'ool, salsa de origen maya. Hoy es considerado por muchos yucatecos el platillo que mejor representa su gastronomía, incluso por encima de la cochinita pibil, y es el rey de las cenas de fiesta.',
  trucoChef:
    'Usa un queso Edam o Gouda en bola de buena calidad. La cáscara debe tener al menos 1.5 cm de grosor después de ahuecarlo para que resista la cocción. Si no encuentras queso en bola, usa queso de pasta firme en molde profundo, aunque el resultado no será el mismo.',
  tip: 'El picadillo y las salsas se pueden preparar con un día de anticipación: los sabores se integran mejor. El queso ahuecado se puede guardar en refrigerador, bien envuelto, por varias semanas antes de rellenarlo.',
  sustituciones: [
    { falta: 'queso_edam_bola', reemplazo: 'queso Gouda en bola o queso de pasta firme en molde profundo' },
    { falta: 'chile_xcatic', reemplazo: 'chile amarillo o chile dulce en tiras' },
    { falta: 'epazote', reemplazo: 'una rama de hierbabuena o cilantro (cambia el sabor, pero da frescura)' },
    { falta: 'manteca_cerdo', reemplazo: 'aceite vegetal o mantequilla' },
  ],
  chefInicio:
    'Hoy vas a preparar un plato de fiesta yucateco: un queso relleno. Vamos a ahuecar una bola de queso, cocinar un picadillo lleno de matices y envolverlo todo en dos salsas tradicionales. Es un platillo de paciencia, pero el resultado es espectacular.',
  chefFinal:
    'Listo. Tienes un queso relleno yucateco digno de una celebración: cáscara blanda, picadillo jugoso y las salsas k\'ool y chiltomate completando este símbolo del mestizaje yucateco.',
  erroresComunes: [
    'Perforar la cáscara de queso al ahuecarlo',
    'No remojar el queso antes de cocerlo, lo que provoca que se agriete',
    'Rellenar el queso en exceso, haciéndolo reventar al vapor',
    'No batir el k\'ool constantemente al agregar la harina, formando grumos',
    'Cocer el queso demasiado tiempo, derritiendo la cáscara por completo',
  ],
  señalesExito: {
    vista:
      'Queso entero, ligeramente hinchado, cáscara blanda y elástica que se corta en gajos limpios; dos salsas, blanca y roja, contrastan en el plato.',
    olor:
      'Aroma a queso suave, especias (canela, pimienta), epazote y jitomate asado.',
    textura:
      'Cáscara suave y elástica, no dura ni derretida; relleno jugoso y tierno; salsas cremosas y sedosas.',
  },
  rescates: [
    {
      problema: 'La cáscara de queso se rompió al ahuecarla',
      solucion:
        'Remiéndala con queso rallado y agua, presionando para sellar. Si el agujero es grande, cocina el queso relleno en molde para horno: será "queso relleno en cazuela" y sabrá igual de delicioso.',
    },
    {
      problema: 'El k\'ool quedó con grumos',
      solucion:
        'Pásalo por colador fino o licúalo ligeramente. Para la próxima, diluye la harina en agua fría y viértela en hilo sobre el caldo caliente, batiendo sin parar.',
    },
    {
      problema: 'El queso se derritió demasiado y perdió la forma',
      solucion:
        'Se coció en exceso. Sirve como salsa espesa de queso con picadillo (una especie de fondue yucateca). La próxima vez, reduce el tiempo de vapor.',
    },
  ],
  tags: [
    'mexicana',
    'yucatan',
    'peninsula',
    'queso',
    'picadillo',
    'kool',
    'plato-fiesta',
    'mestizaje',
  ],
  popularidad: 95,
};