// data/recetas/mundial/japon/ramen-tonkotsu.ts
import type { Receta } from '@/types/receta';

export const RAMEN_TONKOTSU: Receta = {
  id: 'ramen-tonkotsu',
  titulo: 'Ramen Tonkotsu casero',
  imagen: require('../../../../assets/images/recetas/ramen-tonkotsu.webp'),
  descripcion:
    'El ramen más icónico de Japón: un caldo cremoso y profundo de huesos de cerdo cocidos a fuego lento durante horas, servido con fideos ramen, chashu de panceta glaseada, huevo marinado (ajitama), cebollín, brotes de soja y alga nori. Una receta de fin de semana que te enseña a hacer un caldo tonkotsu de verdad, a marinar huevos y a montar un tazón como en Fukuoka.',
  cocina: 'japonesa',
  tecnicaPrincipal: 'caldo de huesos prolongado, marinado y montaje de ramen',
  nivelChef: 5,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 360,
  dificultad: 'avanzada',
  esPremium: true,
  regionMundo: 'asiatica',
  ingredientes: [
    { id: 'hueso_cerdo', cantidad: 1.5, unidad: 'kg' },
    { id: 'panceta_cerdo', cantidad: 0.6, unidad: 'kg' },
    { id: 'fideos_ramen', cantidad: 0.4, unidad: 'kg' },
    { id: 'huevo', cantidad: 4, unidad: 'pieza' },
    { id: 'salsa_soja', cantidad: 0.15, unidad: 'litro' },
    { id: 'mirin', cantidad: 0.06, unidad: 'litro' },
    { id: 'pasta_miso', cantidad: 0.04, unidad: 'kg' },
    { id: 'alga_kombu', cantidad: 0.02, unidad: 'kg' },
    { id: 'alga_nori', cantidad: 4, unidad: 'pieza' },
    { id: 'jengibre', cantidad: 0.08, unidad: 'kg' },
    { id: 'ajo', cantidad: 6, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' },
    { id: 'cebollin', cantidad: 4, unidad: 'pieza' },
    { id: 'brotes_soja', cantidad: 0.1, unidad: 'kg' },
    { id: 'aceite_ajonjoli', cantidad: 0.02, unidad: 'litro' },
    { id: 'sesamo', cantidad: 0.02, unidad: 'kg' },
    { id: 'azucar_morena', cantidad: 0.03, unidad: 'kg' },
    { id: 'sal', cantidad: 0.01, unidad: 'kg' },
  ],
  aprendizajes: [
    'blanquear huesos para un caldo limpio',
    'cocer un caldo tonkotsu cremoso a fuego fuerte',
    'marinar huevos para ajitama',
    'hacer chashu de panceta glaseada',
    'preparar tare de miso y soja',
    'montar un tazón de ramen en orden',
    'cocer fideos ramen al dente',
  ],
  tecnicas: [
    'caldo-huesos',
    'blanqueado',
    'coccion-lenta',
    'marinado',
    'glaseado',
    'montaje-ramen',
  ],
  pasos: [
    {
      numero: 1,
      titulo: 'Blanquea los huesos de cerdo',
      descripcion:
        'Coloca los huesos en una olla grande, cúbrelos con agua fría y llévalos a hervor. Cuando suba la espuma, escurre el agua y enjuaga los huesos con agua tibia. Lava la olla, devuelve los huesos y cúbrelos de nuevo con agua fría. Este blanqueado elimina impurezas y sangre, para que el caldo quede limpio y blanco.',
      tiempo: '15 minutos',
      consejo:
        'No te saltes este paso: sin blanquear, el caldo queda grisáceo y con olor fuerte.',
      porQue:
        'El blanqueado elimina las impurezas que enturbian el caldo. Un tonkotsu bien hecho es blanco, cremoso y limpio.',
      mensajeChef:
        'El caldo tonkotsu empieza con huesos limpios. El primer hervor es solo para lavar.',
      señalCorrecta:
        'Huesos limpios, sin sangre ni espuma, y agua fresca para empezar el caldo.',
      errorEvitar:
        'No blanquear y cocer los huesos sucios: el caldo queda gris y con olor fuerte.',
      nivelImportancia: 'critico',
    },
    {
      numero: 2,
      titulo: 'Cuece el caldo tonkotsu',
      descripcion:
        'Agrega a la olla los huesos, el jengibre en rodajas, los ajos enteros, la cebolla partida en cuartos y el alga kombu. Lleva a hervor fuerte y deja cocer a fuego medio-alto durante 5 a 6 horas, removiendo cada tanto y rellenando con agua caliente para mantener el nivel. El caldo debe burbujear fuerte, no hervir suave: el hervor fuerte emulsiona la grasa y la colágena, y lo vuelve blanco y cremoso.',
      tiempo: '5–6 horas',
      consejo:
        'El hervor fuerte es la clave del tonkotsu: agita la olla cada 30 minutos y añade agua caliente para que los huesos siempre estén cubiertos.',
      porQue:
        'A diferencia del ramen shoyu o miso, que se cuecen a fuego suave, el tonkotsu necesita hervor fuerte para emulsionar la grasa y la colágena en el caldo. Así se vuelve blanco y cremoso.',
      mensajeChef:
        'El tonkotsu no se cuece: se agita. El hervor fuerte es lo que lo vuelve cremoso.',
      señalCorrecta:
        'Caldo blanco opaco, cremoso, con aroma profundo a cerdo y hueso.',
      errorEvitar:
        'Cocer a fuego bajo: el caldo queda transparente y delgado, sin cuerpo.',
      nivelImportancia: 'critico',
    },
    {
      numero: 3,
      titulo: 'Prepara los huevos ajitama',
      descripcion:
        'Cuece los huevos en agua hirviendo durante 6 minutos y medio. Pásalos a un bol con agua con hielo para detener la cocción y pélalos con cuidado. En un recipiente pequeño mezcla 3 partes de salsa de soja, 1 de mirin, 1 de agua y una pizca de azúcar morena. Sumerge los huevos y refrigera al menos 2 horas (idealmente toda la noche).',
      tiempo: '15 min + marinado',
      consejo:
        'Si los huevos se rompen al pelarlos, no pasa nada: igual se marinan. Pero trata de que la clara quede entera.',
      porQue:
        'El huevo marinado en soja y mirin es el ajitama clásico del ramen: clara firme y teñida, yema aún cremosa.',
      mensajeChef:
        'El ajitama se marina con tiempo. La yema debe quedar cremosa, no cocida.',
      señalCorrecta:
        'Huevos pelados con clara firme, marinados al menos 2 horas, color marrón claro.',
      errorEvitar:
        'Cocer de más (yema seca) o marinarlos poco tiempo (no absorben sabor).',
      nivelImportancia: 'clave',
    },
    {
      numero: 4,
      titulo: 'Haz el chashu de panceta',
      descripcion:
        'Enrolla la panceta de cerdo en forma de rollo y átala con hilo de cocina cada 3 cm. Dora el rollo en un sartén caliente por todos lados. Pásalo a una olla pequeña con salsa de soja, mirin, azúcar morena, jengibre en rodajas, ajo y agua suficiente para cubrir. Cuece a fuego bajo durante 1.5 a 2 horas, volteando a mitad. Deja enfriar en el líquido, luego corta en rodajas de 1 cm.',
      tiempo: '1.5–2 horas',
      consejo:
        'Deja enfriar el chashu en su jugo: se vuelve más jugoso y se corta mejor frío.',
      porQue:
        'La panceta glaseada en soja y mirin es el topping clásico del ramen tonkotsu. El dorado previo le da color y sabor.',
      mensajeChef:
        'El chashu se dora, se cuece lento y se enfría en su jugo. La paciencia es el ingrediente.',
      señalCorrecta:
        'Panceta dorada por fuera, tierna por dentro, brillante por el glaseado.',
      errorEvitar:
        'Cocer a fuego alto (se deshace) o no dorar antes (queda pálida y sin sabor).',
      nivelImportancia: 'clave',
    },
    {
      numero: 5,
      titulo: 'Prepara el tare de miso y soja',
      descripcion:
        'En un tazón mezcla la pasta de miso, 4 cucharadas de salsa de soja, 2 cucharadas de mirin y 2 cucharadas del caldo tonkotsu caliente. Revuelve hasta obtener una pasta suave y homogénea. Prueba: debe saber salado-umami con un toque dulce. Ajusta con más caldo si está muy espesa.',
      tiempo: '5 minutos',
      consejo:
        'El tare es el concentrado de sabor que va en el fondo de cada tazón. Se prepara aparte y se disuelve con el caldo caliente al montar.',
      porQue:
        'El tare define el sabor del ramen. En el tonkotsu, la mezcla de miso y soja añade profundidad y umami al caldo de huesos.',
      mensajeChef:
        'El tare es el alma del ramen. Se prueba antes de montar.',
      señalCorrecta:
        'Pasta suave, homogénea, color marrón claro, con aroma a miso y soja.',
      errorEvitar:
        'Agregar el miso directo al caldo: se pierde el control del sabor y se corta.',
      nivelImportancia: 'clave',
    },
    {
      numero: 6,
      titulo: 'Cuece los fideos y prepara los toppings',
      descripcion:
        'En una olla grande pon agua a hervir. Cuece los fideos ramen según el paquete (usualmente 2–3 minutos) hasta que estén al dente. Escúrrelos bien. Mientras tanto, blanquea los brotes de soja 30 segundos en el agua de los fideos y escúrrelos. Corta el cebollín en tiras finas.',
      tiempo: '5 minutos',
      consejo:
        'Cuece los fideos justo antes de montar. Si se enfrían, se pegan. Y no los enjuagues con agua fría: el ramen se sirve caliente.',
      porQue:
        'Los fideos ramen deben quedar firmes al centro y absorberse en el caldo caliente al servir. Si se pasan, se vuelven gomosos.',
      mensajeChef:
        'El fideo ramen se cuece al momento. No espera a nadie.',
      señalCorrecta:
        'Fideos firmes al centro, escurridos, sin pegarse.',
      errorEvitar:
        'Cocerlos de más (se pasan) o dejarlos esperando (se pegan).',
      nivelImportancia: 'clave',
    },
    {
      numero: 7,
      titulo: 'Monta el tazón de ramen',
      descripcion:
        'Calienta los tazones con agua caliente y sécalos. Coloca 2 cucharadas de tare en el fondo de cada tazón. Vierte 300–350 ml de caldo tonkotsu hirviendo y revuelve suavemente. Agrega los fideos escurridos, luego coloca 2 rodajas de chashu, medio huevo ajitama, brotes de soja, cebollín, una hoja de alga nori, un hilo de aceite de ajonjolí y sésamo tostado.',
      tiempo: '3 minutos',
      consejo:
        'El orden importa: tare en el fondo, caldo caliente encima para disolverlo, luego fideos, luego toppings. Todo se acomoda solo.',
      porQue:
        'El montaje correcto hace que cada ingrediente se integre al caldo en el momento justo. El tare se disuelve con el caldo; los toppings se colocan encima para conservar textura.',
      mensajeChef:
        'El ramen se monta como se pinta un cuadro: cada elemento en su lugar.',
      señalCorrecta:
        'Tazón con caldo cremoso, fideos asomando, toppings coloridos y nori parado en el borde.',
      errorEvitar:
        'Poner todo revuelto o servir el caldo tibio: el ramen debe llegar humeando a la mesa.',
      nivelImportancia: 'critico',
    },
    {
      numero: 8,
      titulo: 'Sirve de inmediato',
      descripcion:
        'Lleva los tazones a la mesa de inmediato y come con palillos y cuchara. El ramen no espera: los fideos siguen absorbiendo caldo, así que se disfruta recién montado.',
      tiempo: '1 minuto',
      consejo:
        'Si vas a servir a varios, monta de a un tazón a la vez: el ramen se enfría rápido.',
      porQue:
        'El ramen es un plato que se come al momento. La temperatura y la textura de los fideos son parte de la experiencia.',
      mensajeChef:
        'El ramen se sirve y se come. No hay tiempo para fotos.',
      señalCorrecta:
        'Tazón humeante, caldo cremoso, fideos al dente, toppings frescos.',
      errorEvitar:
        'Dejar reposar el tazón antes de servir: los fideos se pasan.',
      nivelImportancia: 'normal',
    },
  ],
  historiaChef:
    'El ramen tonkotsu nació en Fukuoka, en el sur de Japón, a mediados del siglo XX. La leyenda cuenta que un cocinero llamado Tokio Miyamoto, en el mercado de Hakata, dejó huesos de cerdo cociendo a fuego fuerte por accidente y descubrió que el caldo se volvía blanco y cremoso. Así nació el tonkotsu (cerdo + hueso), el estilo de ramen más rico y contundente de Japón. Hoy es el ramen de Hakata por excelencia, servido con fideos finos y firmes, chashu y huevo marinado.',
  trucoChef:
    'El secreto del tonkotsu está en el hervor fuerte y constante: no se cuece a fuego bajo como un caldo europeo, se agita y se mantiene burbujeando durante horas para emulsionar la grasa y la colágena. Si tu caldo no está blanco, es porque el fuego estuvo demasiado bajo. Y el tare se prepara aparte, siempre.',
  tip: 'El chashu y los huevos ajitama saben mejor al día siguiente. Puedes prepararlos con un día de anticipación y guardarlos en el refrigerador. El caldo también: se conserva 3 días en frío o se congela. Así el día del ramen solo cueces fideos y montas.',
  ahorro:
    'Los huesos de cerdo son baratos y rinden mucho caldo. El chashu se puede hacer con panceta de cerdo, que también es económica. Los ingredientes caros (miso, mirin, alga kombu) rinden para varias recetas.',
  errorComun:
    'Cocer el caldo a fuego bajo. El tonkotsu necesita hervor fuerte para emulsionar la grasa y volverse blanco. Si lo cueces suave, queda transparente y sin cuerpo.',
  sustituciones: [
    { falta: 'hueso_cerdo', reemplazo: 'huesos de res + una pata de pollo (caldo distinto, pero funciona)' },
    { falta: 'panceta_cerdo', reemplazo: 'tocino en trozo o costilla de cerdo' },
    { falta: 'alga_kombu', reemplazo: 'alga nori (menos umami, pero da el toque marino)' },
    { falta: 'mirin', reemplazo: 'vino blanco + azúcar morena' },
    { falta: 'pasta_miso', reemplazo: 'salsa de soja + una pizca de azúcar morena' },
  ],
  chefInicio:
    'Hoy vamos a cocinar un ramen tonkotsu casero: un caldo cremoso de huesos de cerdo cocidos a fuego fuerte durante horas, con fideos ramen, chashu de panceta, huevo marinado y toppings frescos. Es una receta de fin de semana, pero te va a enseñar dos cosas clave: cómo hacer un caldo tonkotsu de verdad y cómo montar un tazón como en Fukuoka.',
  chefFinal:
    'Listo. Tienes un ramen tonkotsu con caldo cremoso, fideos al dente, chashu glaseado y huevo marinado. Un pedazo de Fukuoka en tu cocina. ¡A disfrutar!',
  erroresComunes: [
    'No blanquear los huesos (el caldo queda gris)',
    'Cocer el caldo a fuego bajo (no emulsiona la grasa)',
    'Cocer los huevos de más (yema seca)',
    'Cocer los fideos y dejarlos esperando (se pegan)',
    'Servir el ramen tibio (debe llegar humeando)',
  ],
  señalesExito: {
    vista: 'Tazón con caldo blanco cremoso, fideos asomando, chashu glaseado, huevo marinado partido a la mitad, cebollín, brotes y una hoja de nori parada.',
    olor: 'Aroma profundo a cerdo y hueso, con toques de miso, soja, jengibre y ajonjolí.',
    textura: 'Caldo cremoso y sedoso, fideos firmes al centro, chashu tierno y huevo con yema cremosa.',
  },
  rescates: [
    {
      problema: 'El caldo no quedó blanco o cremoso',
      solucion: 'El fuego estuvo demasiado bajo o faltó tiempo. Sube el fuego y mantén un hervor fuerte durante 1–2 horas más, agitando y añadiendo agua caliente. La grasa y la colágena deben emulsionarse.',
    },
    {
      problema: 'El caldo quedó grasoso o pesado',
      solucion: 'Déjalo enfriar en el refrigerador y retira la capa de grasa solidificada de la superficie antes de recalentar. También puedes agregar un poco más de tare o caldo de pollo para equilibrar.',
    },
    {
      problema: 'Los fideos se pegaron o se pasaron',
      solucion: 'Se cocinaron de más o esperaron demasiado. La próxima vez, cuécelos justo antes de montar y escúrrelos bien. Si ya están pasados, sírvelos igual: el caldo caliente los suaviza un poco más, pero el sabor se mantiene.',
    },
  ],
  tags: [
    'japonesa',
    'asiatica',
    'ramen',
    'tonkotsu',
    'caldo-huesos',
    'cerdo',
    'chashu',
    'ajitama',
    'premium',
  ],
  popularidad: 98,
};