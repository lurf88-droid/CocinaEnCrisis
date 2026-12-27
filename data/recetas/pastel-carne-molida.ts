import type { Receta } from '@/types/receta';

export const PASTEL_CARNE_MOLIDA: Receta = {
  id: 'pastel-carne-molida',
  titulo: 'Pastel de carne molida',
  imagen: require('../../assets/images/recetas/pastel-carne-molida.webp'),
  descripcion:
    'Un pastel de carne molida jugoso y sabroso, hecho con una mezcla de carne de res y cerdo, cebolla, ajo, hierbas y un toque de salsa inglesa, cubierto con un glaseado de catsup y mostaza. Es un platillo casero, económico y rendidor, ideal para la comida familiar. Enseña a mezclar sin amasar en exceso, a dar forma al pastel y a hornearlo hasta que quede tierno por dentro y dorado por fuera.',
  cocina: 'internacional',
  tecnicaPrincipal: 'mezclado de carne molida y horneado con glaseado',
  nivelChef: 2,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 6,
  tiempoMinutos: 90, // 15 min activos + 65 min de horno + 10 min de reposo
  dificultad: 'media',
  ingredientes: [
    // --- Base de carne ---
    { id: 'carne_molida_res', cantidad: 0.5, unidad: 'kg' },
    { id: 'carne_molida_cerdo', cantidad: 0.5, unidad: 'kg' },
    // --- Ligantes y sabor ---
    { id: 'huevo', cantidad: 2, unidad: 'pieza' },
    { id: 'pan_molido', cantidad: 0.08, unidad: 'kg' }, // aprox. 1 taza
    { id: 'leche', cantidad: 0.12, unidad: 'litro' }, // 1/2 taza
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' }, // picada fina
    { id: 'ajo', cantidad: 3, unidad: 'pieza' }, // picados finos
    { id: 'perejil', cantidad: 0.01, unidad: 'kg' }, // 1/4 taza picado
    { id: 'sal', cantidad: 0.012, unidad: 'kg' },
    { id: 'pimienta_negra', cantidad: 0.003, unidad: 'kg' }, // 1 cucharadita
    { id: 'oregano_seco', cantidad: 0.005, unidad: 'kg' }, // 1 cucharadita
    { id: 'salsa_inglesa', cantidad: 0.015, unidad: 'litro' }, // 1 cucharada
    { id: 'mostaza', cantidad: 0.01, unidad: 'kg' }, // 1 cucharada
    // --- Glaseado ---
   { id: 'ketchup', cantidad: 0.14, unidad: 'kg' },
    { id: 'azucar_morena', cantidad: 0.03, unidad: 'kg' }, // 2 cucharadas
    { id: 'mostaza', cantidad: 0.005, unidad: 'kg' }, // 1 cucharadita extra para el glaseado
    // --- Opcionales para acompañar ---
    { id: 'papa', cantidad: 4, unidad: 'pieza' }, // para puré
    { id: 'zanahoria', cantidad: 2, unidad: 'pieza' }, // para acompañar
  ],
  aprendizajes: [
    'mezclado de carne molida sin amasar en exceso',
    'uso del pan molido como ligante',
    'formado de un pastel uniforme',
    'glaseado de catsup y mostaza',
    'horneado de carne molida sin que quede seca',
    'reposo antes de rebanar para que no se desmorone',
  ],
  tecnicas: [
    'mezclado',
    'formado',
    'horneado',
    'glaseado',
    'reposo',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara los ligantes',
      descripcion:
        'En un tazón pequeño, remoja el pan molido en la leche durante 5 minutos, hasta que se hidrate y forme una pasta. Escurre el exceso de leche si queda demasiado líquido. Aparte, sofríe la cebolla y el ajo picados en un sartén con un poco de aceite durante 3 a 4 minutos, solo hasta que estén suaves y aromáticos. Deja enfriar.',
      tiempo: '10 minutos',
      consejo:
        'El pan remojado en leche es el secreto para que el pastel quede jugoso. La cebolla y el ajo sofreídos aportan sabor y evitan que queden crudos por dentro.',
      porQue:
        'El pan molido remojado actúa como esponja: retiene humedad y jugos durante el horneado. La cebolla y el ajo sofreídos liberan sus azúcares y aromas antes de entrar al horno.',
      mensajeChef:
        'Un buen pastel de carne empieza con ligantes bien hidratados. La jugosidad se prepara antes de hornear.',
      señalCorrecta:
        'Pan molido húmedo y pastoso, cebolla y ajo suaves y transparentes.',
      errorEvitar:
        'Usar pan molido seco (absorbe los jugos de la carne y la seca) o no sofreír la cebolla (queda cruda dentro).',
    },
    {
      numero: 2,
      titulo: 'Mezcla la carne',
      descripcion:
        'En un tazón grande, coloca la carne molida de res y de cerdo. Agrega el pan remojado, los huevos, la cebolla y el ajo sofreídos, el perejil, la sal, la pimienta, el orégano, la salsa inglesa y la mostaza. Mezcla con las manos limpias o con una espátula hasta integrar todo, sin amasar en exceso.',
      tiempo: '5 minutos',
      consejo:
        'Mezcla solo hasta que los ingredientes se integren. Amasar demasiado desarrolla el gluten de la carne y hace que el pastel quede compacto y seco.',
      porQue:
        'La mezcla de res y cerdo aporta sabor y jugosidad: la res da estructura y el cerdo grasa. Los huevos ligan y el pan retiene humedad.',
      mensajeChef:
        'Mezcla con suavidad. La carne no es masa de pan: entre menos la trabajes, más tierna queda.',
      señalCorrecta:
        'Mezcla homogénea, húmeda, que se sostiene pero no se pega en exceso a las manos.',
      errorEvitar:
        'Amasar en exceso (queda compacto) o no integrar bien los ingredientes (quedan zonas sin sabor).',
    },
    {
      numero: 3,
      titulo: 'Forma el pastel',
      descripcion:
        'Coloca la mezcla en un molde para panqué engrasado o sobre una charola con papel aluminio. Dale forma de rectángulo alargado, presionando ligeramente para que quede compacto y uniforme. Si usas molde, déjalo hasta el borde; si es libre, dale unos 5 cm de altura.',
      tiempo: '5 minutos',
      consejo:
        'Si lo haces libre, deja los bordes ligeramente redondeados: se hornean más parejo y no se queman las esquinas.',
      porQue:
        'Una forma uniforme asegura que el pastel se hornee de manera pareja. El molde ayuda a contener los jugos y a que quede más jugoso.',
      mensajeChef:
        'La forma importa: un pastel parejo se hornea parejo.',
      señalCorrecta:
        'Pastel compacto, uniforme, sin grietas ni huecos en la superficie.',
      errorEvitar:
        'Dejar el pastel demasiado alto (se seca por fuera y queda crudo por dentro) o demasiado plano (se seca).',
    },
    {
      numero: 4,
      titulo: 'Prepara el glaseado',
      descripcion:
        'En un tazón pequeño, mezcla la catsup, el azúcar morena y la mostaza hasta obtener una salsa espesa y homogénea. Reserva.',
      tiempo: '2 minutos',
      consejo:
        'El azúcar morena le da al glaseado un tono caramelizado y un sabor más profundo. Si no tienes, usa azúcar blanca.',
      porQue:
        'El glaseado se carameliza en el horno y forma una capa brillante y sabrosa que contrasta con la carne.',
      mensajeChef:
        'El glaseado es la firma del pastel de carne: dulce, ácido y brillante.',
      señalCorrecta:
        'Salsa espesa, de color rojo oscuro, con aroma a catsup y mostaza.',
      errorEvitar:
        'Hacer el glaseado demasiado líquido (se escurre) o no mezclar bien (quedan grumos de azúcar).',
    },
    {
      numero: 5,
      titulo: 'Hornea y glasea',
      descripcion:
        'Hornea el pastel a 180°C durante 40 minutos. Retira del horno y cubre la superficie con la mitad del glaseado. Vuelve a hornear 15 minutos más. Retira de nuevo, aplica el resto del glaseado y hornea 10 minutos más, o hasta que la temperatura interna alcance 70°C y la superficie esté brillante y caramelizada.',
      tiempo: '65 minutos',
      consejo:
        'Si el glaseado se dora demasiado rápido, cubre el pastel con papel aluminio suelto. Si el pastel suelta mucho jugo, retíralo con una cuchara para que el glaseado no se diluya.',
      porQue:
        'El glaseado se aplica en dos tiempos para que la primera capa se adhiera y la segunda quede brillante. El horneado gradual evita que la superficie se queme antes de que el interior se cocine.',
      mensajeChef:
        'El glaseado se aplica en capas, como se pinta un cuadro: primero la base, luego el brillo.',
      señalCorrecta:
        'Superficie brillante y caramelizada, jugos claros, temperatura interna de 70°C.',
      errorEvitar:
        'Aplicar todo el glaseado al inicio (se quema) o no alcanzar la temperatura interna (queda crudo por dentro).',
    },
    {
      numero: 6,
      titulo: 'Reposa y sirve',
      descripcion:
        'Retira el pastel del horno y déjalo reposar 10 minutos antes de rebanar. Esto permite que los jugos se redistribuyan y que el pastel se asiente. Corta en rebanadas gruesas y sirve con puré de papa, zanahorias al vapor o ensalada verde.',
      tiempo: '10 minutos',
      consejo:
        'No rebanes el pastel caliente: se desmorona. El reposo es tan importante como el horneado.',
      porQue:
        'Durante el reposo, los jugos se redistribuyen y la estructura se asienta. Si se corta caliente, los jugos se escapan y el pastel se seca.',
      mensajeChef:
        'El pastel de carne se disfruta con calma: primero reposa, luego se corta.',
      señalCorrecta:
        'Rebanadas firmes, jugosas, que mantienen su forma al cortarlas.',
      errorEvitar:
        'Cortar el pastel recién salido del horno (se desmorona) o no dejar reposar suficiente tiempo.',
    },
  ],
  historiaChef:
    'El pastel de carne es un platillo de origen europeo que llegó a América con los colonizadores y se adaptó a los ingredientes locales. En México se popularizó como "pastel de carne molida" y se volvió un clásico de la comida casera: económico, rendidor y fácil de preparar. Cada familia tiene su versión: con tocino, con queso, con verduras, con salsa de tomate. Esta receta es una versión base, jugosa y sabrosa, que sirve como punto de partida para experimentar.',
  trucoChef:
    'La clave está en dos cosas: no amasar en exceso la carne y no hornearla de más. Usa un termómetro de carne si tienes: debe llegar a 70°C en el centro. Si no tienes, inserta un palillo en el centro: debe salir limpio y los jugos deben ser claros. Para un pastel aún más jugoso, añade una capa de tocino encima o un trozo de queso en el centro.',
  tip: 'El pastel de carne sabe mejor al día siguiente. Puedes prepararlo con anticipación, refrigerarlo y recalentarlo en el horno a 160°C durante 15 minutos. Las sobras son perfectas para sandwiches o tacos.',
  sustituciones: [
    { falta: 'carne_molida_res', reemplazo: 'carne molida de pavo o pollo (queda más magra, añade un poco más de aceite)' },
    { falta: 'carne_molida_cerdo', reemplazo: 'carne molida de res (queda más firme, añade un poco más de leche al pan)' },
    { falta: 'pan_molido', reemplazo: 'avena molida, galleta molida o migas de pan' },
    { falta: 'leche', reemplazo: 'agua, caldo de carne o leche evaporada' },
    { falta: 'catsup', reemplazo: 'puré de tomate con una cucharadita de azúcar y una pizca de vinagre' },
    { falta: 'salsa_inglesa', reemplazo: 'salsa de soya con una pizca de azúcar' },
  ],
  chefInicio:
    'Hoy vas a preparar un pastel de carne molida: jugoso, sabroso y con un glaseado de catsup y mostaza que lo hace irresistible. Es un platillo casero, rendidor y perfecto para la comida familiar.',
  chefFinal:
    'Listo. Tienes un pastel de carne jugoso, con una capa brillante de glaseado y un aroma que llena la cocina. Córtalo en rebanadas gruesas y sírvelo con puré o ensalada. ¡A disfrutar!',
  erroresComunes: [
    'Amasar demasiado la carne (queda compacto y seco)',
    'No remojar el pan molido (absorbe los jugos y seca el pastel)',
    'Hornear de más (queda seco) o de menos (queda crudo por dentro)',
    'Aplicar todo el glaseado al inicio (se quema)',
    'Cortar el pastel caliente (se desmorona)',
    'No sofreír la cebolla y el ajo (quedan crudos dentro)',
  ],
  señalesExito: {
    vista: 'Pastel dorado, con una capa brillante y caramelizada de glaseado, sin grietas en la superficie.',
    olor: 'Aroma a carne asada, cebolla, especias y un toque dulce del glaseado.',
    textura: 'Jugoso por dentro, firme pero tierno, que se corta en rebanadas limpias.',
  },
  rescates: [
    {
      problema: 'El pastel quedó seco',
      solucion: 'Se horneó de más o la mezcla tenía poca grasa. La próxima vez, reduce el tiempo de horno y usa una mezcla de res y cerdo. Si ya está seco, sirve las rebanadas con una salsa de tomate, gravy o un poco de caldo caliente por encima.',
    },
    {
      problema: 'El pastel se desmoronó al cortarlo',
      solucion: 'Se cortó demasiado caliente o la mezcla tenía poco ligante. Deja reposar 10 minutos antes de cortar. Si ya se desmoronó, sirve la carne desmenuzada en tacos o sobre arroz.',
    },
    {
      problema: 'El glaseado se quemó',
      solucion: 'Se aplicó demasiado pronto o el horno estaba muy caliente. Cubre el pastel con papel aluminio suelto y continúa horneando. Para la próxima, aplica el glaseado en dos tiempos y revisa a los 15 minutos.',
    },
    {
      problema: 'El pastel quedó crudo por dentro',
      solucion: 'Se horneó a temperatura muy alta o por poco tiempo. Cubre con papel aluminio y hornea a 160°C por 15 a 20 minutos más, o hasta que un termómetro marque 70°C en el centro.',
    },
  ],
  tags: [
    'carne-molida',
    'pastel-de-carne',
    'meatloaf',
    'comida-casera',
    'horneado',
    'economico',
    'familiar',
    'res',
    'cerdo',
    'glaseado',
  ],
  popularidad: 88,
};