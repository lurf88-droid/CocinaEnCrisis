// data/recetas/mundial/italia/risotto-azafran.ts
import type { Receta } from '@/types/receta';

export const RISOTTO_AZAFRAN: Receta = {
  id: 'risotto-azafran',
  titulo: 'Risotto de azafrán',
  imagen: require('../../../../assets/images/recetas/risotto-azafran.webp'),
  descripcion:
    'Un risotto elegante y cremoso de la cocina italiana del norte: arroz arborio tostado en mantequilla, desglasado con vino blanco y cocido lentamente con caldo de pollo infusionado con hebras de azafrán. Terminado con la mantecatura (mantequilla fría y parmesano), el risotto queda cremoso, brillante y con el perfume inconfundible del azafrán. Una receta que te enseña a leer el punto del arroz y a emulsionar la grasa al final.',
  cocina: 'italiana',
  tecnicaPrincipal: 'tostado del arroz, cocción por absorción y mantecatura',
  nivelChef: 4,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 45,
  dificultad: 'media',
  esPremium: true,
  regionMundo: 'italiana',
  ingredientes: [
    { id: 'arroz_arborio', cantidad: 0.3, unidad: 'kg' },
    { id: 'caldo_pollo', cantidad: 1.2, unidad: 'litro' },
    { id: 'azafran', cantidad: 0.0005, unidad: 'kg' },
    { id: 'vino_blanco', cantidad: 0.1, unidad: 'litro' },
    { id: 'cebolla_blanca', cantidad: 0.5, unidad: 'pieza' },
    { id: 'mantequilla', cantidad: 0.06, unidad: 'kg' },
    { id: 'queso_parmesano', cantidad: 0.08, unidad: 'kg' },
    { id: 'aceite_oliva', cantidad: 0.02, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
    { id: 'pimienta_negra', cantidad: 0.002, unidad: 'kg' },
  ],
  aprendizajes: [
    'infusionar azafrán en caldo caliente',
    'sofreír la cebolla sin dorar',
    'tostar el arroz antes de hidratarlo',
    'desglasar con vino blanco',
    'cocer el risotto añadiendo caldo poco a poco',
    'leer el punto del arroz por absorción',
    'hacer la mantecatura con mantequilla fría y parmesano',
  ],
  tecnicas: [
    'infusion',
    'sofrito',
    'tostado-arroz',
    'desglasado',
    'absorcion',
    'mantecatura',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Infusiona el azafrán en el caldo',
      descripcion:
        'Calienta el caldo de pollo en una olla y mantenlo a fuego bajo, sin que hierva. En un tazón pequeño, agrega las hebras de azafrán y 3 cucharadas del caldo caliente. Deja reposar 10 minutos. Las hebras soltarán su color dorado y aroma. Vuelve a verter la infusión al caldo.',
      tiempo: '10 minutos',
      consejo:
        'No tires las hebras: van al caldo con la infusión. El azafrán sigue soltando sabor mientras se cuece el risotto.',
      porQue:
        'El azafrán necesita calor y tiempo para liberar sus compuestos aromáticos y colorantes. La infusión previa garantiza que el sabor se distribuya por todo el risotto.',
      mensajeChef:
        'El azafrán se infusions en caldo, no se espolvorea. La hebra es oro: dale tiempo.',
      señalCorrecta:
        'Caldo dorado, con hebras de azafrán visibles, aroma floral inconfundible.',
      errorEvitar:
        'Echar el azafrán directo al arroz: no se distribuye bien y se pierde parte del aroma.',
      nivelImportancia: 'clave',
    },
    {
      numero: 2,
      titulo: 'Sofríe la cebolla',
      descripcion:
        'En una olla ancha y de fondo grueso, calienta la mitad de la mantequilla con el aceite de oliva a fuego medio. Agrega la cebolla finamente picada y sofríe durante 5 minutos, removiendo, hasta que esté transparente y suave, pero sin dorar.',
      tiempo: '5 minutos',
      consejo:
        'La cebolla debe quedar transparente, no dorada. Si se dora, la amargura arruina el risotto.',
      porQue:
        'La cebolla aporta dulzor y base aromática al risotto. Si se dora, los azúcares se queman y aportan amargor. El objetivo es una cebolla suave y translúcida.',
      mensajeChef:
        'La cebolla del risotto se sofríe, no se dora. Transparente y suave.',
      señalCorrecta:
        'Cebolla transparente, suave, sin color dorado.',
      errorEvitar:
        'Fuego demasiado alto o poco tiempo: la cebolla se dora y amarga.',
      nivelImportancia: 'clave',
    },
    {
      numero: 3,
      titulo: 'Tuesta el arroz',
      descripcion:
        'Agrega el arroz arborio y tuéstalo durante 2 minutos a fuego medio, removiendo constantemente con una cuchara de madera. El arroz debe quedar brillante, ligeramente translúcido en los bordes y con un aroma tostado. No debe dorarse.',
      tiempo: '2 minutos',
      consejo:
        'El tostado sella el almidón del arroz por fuera. Si no tuestas, el risotto queda pegajoso y sin grano. Si te pasas, el arroz se quema.',
      porQue:
        'El tostado del arroz es lo que da al risotto su textura cremosa pero con grano entero. Sella el almidón en la superficie para que se libere lentamente durante la cocción.',
      mensajeChef:
        'El arroz del risotto se tuesta, no se dora. Sella el grano y libera el almidón.',
      señalCorrecta:
        'Arroz brillante, translúcido en los bordes, con aroma a nuez tostada.',
      errorEvitar:
        'No tostar (risotto pegajoso) o tostar demasiado (arroz quemado y amargo).',
      nivelImportancia: 'critico',
    },
    {
      numero: 4,
      titulo: 'Desglasa con el vino blanco',
      descripcion:
        'Vierte el vino blanco sobre el arroz y remueve hasta que se evapore por completo, aproximadamente 1–2 minutos. El alcohol debe evaporarse, pero el sabor del vino debe quedar. El arroz absorberá parte del vino.',
      tiempo: '2 minutos',
      consejo:
        'Sube ligeramente el fuego para que el vino se evapore rápido. El arroz debe quedar húmedo pero no con líquido visible.',
      porQue:
        'El vino blanco desglasa el fondo de la olla y aporta acidez y aroma al risotto. Al evaporarse el alcohol, queda el sabor frutal del vino.',
      mensajeChef:
        'El vino se evapora, el sabor se queda. Deja que se reduzca antes de añadir caldo.',
      señalCorrecta:
        'Arroz húmedo, sin líquido visible, con aroma a vino cocido.',
      errorEvitar:
        'No esperar a que se evapore el vino: el alcohol crudo arruina el sabor.',
      nivelImportancia: 'clave',
    },
    {
      numero: 5,
      titulo: 'Cuece el risotto añadiendo caldo',
      descripcion:
        'Baja el fuego a medio-bajo. Empieza a añadir el caldo caliente con azafrán, un cucharón a la vez, removiendo constantemente. Espera a que el arroz absorba el caldo antes de añadir el siguiente cucharón. Sigue así durante 18–20 minutos. El arroz debe quedar cremoso, con los granos al dente (firmes al centro).',
      tiempo: '18–20 minutos',
      consejo:
        'El caldo debe estar siempre caliente. Si añades caldo frío, el arroz se corta y suelta el almidón de golpe. Remueve constantemente: es lo que libera el almidón y crea la cremosidad.',
      porQue:
        'El risotto se cuece por absorción: el arroz libera almidón lentamente, creando una textura cremosa sin necesidad de crema. La remoción constante es clave.',
      mensajeChef:
        'El risotto se cuece con caldo caliente y remoción constante. Es un baile, no una carrera.',
      señalCorrecta:
        'Arroz cremoso, granos al dente, con un ligero líquido en el fondo de la olla (el risotto debe "ondear" al mover la olla).',
      errorEvitar:
        'Añadir todo el caldo de golpe (se convierte en arroz caldoso) o no remover (se pega y no emulsiona).',
      nivelImportancia: 'critico',
    },
    {
      numero: 6,
      titulo: 'Haz la mantecatura',
      descripcion:
        'Apaga el fuego. Agrega la mantequilla fría restante en trozos y el queso parmesano rallado. Remueve enérgicamente durante 1 minuto hasta que la mantequilla y el parmesano se integren, el risotto quede cremoso, brillante y con la textura de una ola. Ajusta de sal y pimienta.',
      tiempo: '1 minuto',
      consejo:
        'La mantecatura se hace con el fuego apagado. La mantequilla debe estar fría: al integrarse con el calor residual, emulsiona y crea la cremosidad. Si la mantequilla está caliente, se separa.',
      porQue:
        'La mantecatura es la técnica que da al risotto su textura final: la mantequilla fría y el parmesano se emulsionan con el almidón y el líquido residual, creando una salsa cremosa que envuelve cada grano.',
      mensajeChef:
        'El risotto se termina con mantequilla fría y parmesano, fuera del fuego. La mantecatura es el momento de la verdad.',
      señalCorrecta:
        'Risotto cremoso, brillante, que ondula al mover la olla. Textura de ola.',
      errorEvitar:
        'Agregar la mantequilla con fuego encendido (se separa) o no remover enérgicamente (no emulsiona).',
      nivelImportancia: 'critico',
    },
    {
      numero: 7,
      titulo: 'Sirve de inmediato',
      descripcion:
        'Sirve el risotto en platos calientes, en porciones generosas. El risotto debe servirse inmediatamente: sigue cocinándose y espesando con el calor residual. Si lo dejas reposar, se vuelve pastoso. Corona con un poco más de parmesano rallado y pimienta negra recién molida.',
      tiempo: '2 minutos',
      consejo:
        'El risotto debe llegar a la mesa ondulando, no como una pasta sólida. Si lo dejas en la olla, se pasa en 2 minutos.',
      porQue:
        'El risotto es un plato que se sirve al momento. La textura cremosa dura solo unos minutos; después, el arroz sigue absorbiendo líquido y se endurece.',
      mensajeChef:
        'El risotto se sirve y se come. Es un plato impaciente.',
      señalCorrecta:
        'Plato con risotto cremoso, que ondula ligeramente al mover el plato, con aroma a azafrán y parmesano.',
      errorEvitar:
        'Dejar reposar el risotto antes de servir (se espesa) o servirlo frío.',
      nivelImportancia: 'normal',
    },
  ],
  historiaChef:
    'El risotto es una de las técnicas más emblemáticas de la cocina italiana del norte, especialmente de Lombardía y el Piamonte. Nació en el siglo XVI, cuando el arroz llegó al norte de Italia desde Asia. El risotto alla milanese, con azafrán, es el más famoso de todos: la leyenda cuenta que un vidriero que trabajaba en la construcción del Duomo de Milán añadió azafrán a su arroz de forma accidental y descubrió el color y aroma únicos que lo hicieron famoso. Sea cierto o no, el risotto de azafrán se convirtió en el plato más representativo de Milán y en una de las técnicas más enseñadas de la cocina italiana.',
  trucoChef:
    'Tres secretos para un risotto perfecto: (1) tostar el arroz antes de hidratarlo, para sellar el almidón; (2) añadir caldo caliente poco a poco y remover constantemente, para liberar el almidón y crear cremosidad; (3) la mantecatura con mantequilla fría y parmesano, fuera del fuego, es lo que da la textura final. Si la mantequilla está caliente o el fuego está encendido, se separa. El punto del risotto es "all\'onda": debe ondear al mover la olla.',
  tip: 'El risotto se puede preparar hasta la mitad de la cocción y terminarlo al momento de servir. Si lo haces con anticipación, detén la cocción con un poco menos de caldo, extiéndelo en una bandeja para que se enfríe rápido y termínalo al servir con el caldo restante y la mantecatura. Así tienes un risotto perfecto para invitados sin estar en la cocina hasta el último minuto.',
  ahorro:
    'El azafrán es caro, pero rinde muchísimo: 0.5 g alcanza para 4 porciones de risotto. El arroz arborio y el parmesano son la base de muchas recetas italianas, así que rinden. El caldo de pollo casero es más económico y sabroso que el de cubo.',
  errorComun:
    'Añadir el caldo todo de golpe. El risotto se cuece por absorción, cucharón a cucharón, removiendo constantemente. Si añades todo el caldo de una vez, el arroz se cuece como un arroz caldoso y pierde la cremosidad característica. La remoción constante es lo que libera el almidón.',
  sustituciones: [
    { falta: 'azafran', reemplazo: 'una pizca de cúrcuma (da color, pero no el mismo aroma)' },
    { falta: 'arroz_arborio', reemplazo: 'arroz bomba o arroz blanco de grano corto' },
    { falta: 'vino_blanco', reemplazo: 'caldo de pollo + unas gotas de vinagre' },
    { falta: 'queso_parmesano', reemplazo: 'queso manchego curado o grana padano rallado' },
  ],
  chefInicio:
    'Hoy vamos a cocinar un risotto de azafrán: arroz arborio tostado, desglasado con vino blanco y cocido lentamente con caldo de pollo infusionado con azafrán. Lo terminamos con mantequilla fría y parmesano, la mantecatura, que le da su textura cremosa y brillante. Es una receta elegante, de la Italia del norte, y te va a enseñar a leer el punto del arroz y a emulsionar la grasa al final.',
  chefFinal:
    'Listo. Tienes un risotto de azafrán cremoso, brillante, con el aroma floral del azafrán y el sabor profundo del parmesano. Un plato de Milán en tu mesa. ¡A disfrutar!',
  erroresComunes: [
    'No tostar el arroz antes de hidratarlo (risotto pegajoso)',
    'Sofreír la cebolla hasta dorar (amargor)',
    'Añadir todo el caldo de golpe (arroz caldoso)',
    'No remover constantemente (no emulsiona)',
    'Hacer la mantecatura con fuego encendido (se separa)',
  ],
  señalesExito: {
    vista: 'Risotto cremoso y brillante, color dorado por el azafrán, con granos al dente visibles y un ligero ondear al mover el plato.',
    olor: 'Aroma floral del azafrán, mantequilla derretida, parmesano curado y caldo de pollo.',
    textura: 'Cremoso y sedoso, con granos al dente que ceden ligeramente al morder. Debe ondear al mover la olla.',
  },
  rescates: [
    {
      problema: 'El risotto quedó seco o poco cremoso',
      solucion: 'Faltó caldo o no se removió lo suficiente. Agrega un poco más de caldo caliente y remueve enérgicamente. Si ya está servido, agrega una cucharada de caldo caliente y mezcla.',
    },
    {
      problema: 'El risotto quedó aguado o como sopa',
      solucion: 'Se añadió demasiado caldo o no se esperó a que se absorbiera. La próxima vez, añade el caldo cucharón a cucharón y espera a que se absorba antes de añadir más. Si ya está aguado, sube el fuego y remueve hasta que espese.',
    },
    {
      problema: 'La mantequilla y el parmesano se separaron (quedó grasoso)',
      solucion: 'La mantequilla estaba caliente o el fuego estaba encendido. La mantecatura se hace fuera del fuego con mantequilla fría. Si ya se separó, agrega un poco de caldo caliente y remueve enérgicamente para reemulsionar.',
    },
  ],
  tags: [
    'italiana',
    'mediterranea',
    'risotto',
    'azafran',
    'arroz-arborio',
    'mantecatura',
    'parmesano',
    'premium',
  ],
  popularidad: 95,
};