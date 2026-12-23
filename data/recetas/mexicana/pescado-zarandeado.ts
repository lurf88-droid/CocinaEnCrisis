import type { Receta } from '@/types/receta';

export const PESCADO_ZARANDEADO: Receta = {
  id: 'pescado-zarandeado',
  titulo: 'Pescado zarandeado nayarita',
  imagen: require('../../../assets/images/recetas/pescado-zarandeado.webp'),
  descripcion:
    'Pescado entero marinado en achiote, chile y cítricos, asado lentamente a las brasas. Un clásico de la costa de Nayarit que enseña marinado profundo y cocción de pescado a fuego controlado.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'marinado con achiote y asado a fuego medio',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 50,
  dificultad: 'media',
  ingredientes: [
    { id: 'pescado_blanco', cantidad: 1.2, unidad: 'kg' },
    { id: 'achiote', cantidad: 0.04, unidad: 'kg' },
    { id: 'chile_ancho', cantidad: 2, unidad: 'pieza' },
    { id: 'limon', cantidad: 4, unidad: 'pieza' },
    { id: 'ajo', cantidad: 4, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 0.15, unidad: 'kg' },
    { id: 'jitomate', cantidad: 0.2, unidad: 'kg' },
    { id: 'aceite_vegetal', cantidad: 0.04, unidad: 'litro' },
    { id: 'sal', cantidad: 0.01, unidad: 'kg' },
  ],
  aprendizajes: [
    'cocción de proteína',
    'marinado',
    'adobo de chiles secos',
    'rehidratar chiles secos',
    'cocina de costa',
  ],
  tecnicas: ['coccion-proteina', 'rehidratar-chiles', 'equilibrio-sabores'],
  pasos: [
    {
      numero: 1,
      titulo: 'Rehidrata los chiles anchos',
      descripcion:
        'Remoja los chiles anchos en agua caliente 15 minutos hasta que estén suaves. Escurre y retira semillas y venas.',
      tiempo: '15 minutos',
      consejo: 'El agua debe estar caliente, no hirviendo. Si hierve, los chiles se amargarán.',
      porQue: 'La rehidratación suaviza la piel y permite moler los chiles en una pasta tersa.',
      mensajeChef: 'El chile seco necesita paciencia.',
      señalCorrecta: 'Chiles suaves, flexibles, sin partes duras.',
      errorEvitar: 'Agua fría (no rehidrata) o hirviendo (amarga).',
    },
    {
      numero: 2,
      titulo: 'Prepara el marinado',
      descripcion:
        'Licúa chiles rehidratados, achiote, ajo, jugo de limón, jitomate, cebolla, sal y un poco de aceite. Debe quedar una pasta espesa.',
      tiempo: '5 minutos',
      consejo: 'Prueba el marinado: debe estar salado y con acidez clara.',
      porQue: 'El achiote da color y sabor, el limón penetra la carne, los chiles dan profundidad.',
      mensajeChef: 'El marinado es el sabor del pescado.',
      señalCorrecta: 'Pasta roja espesa, aromática, tersa.',
      errorEvitar: 'Marinado muy líquido (no se adhiere) o sin probar.',
    },
    {
      numero: 3,
      titulo: 'Abre el pescado en mariposa',
      descripcion:
        'Abre el pescado en mariposa (por el lomo sin separar del todo), limpia bien y sazona con sal. Unta el marinado por dentro y por fuera.',
      tiempo: '8 minutos',
      consejo: 'Abrir en mariposa permite cocción pareja y más superficie para el marinado.',
      porQue: 'La forma extendida asegura que el pescado se cueza de forma uniforme.',
      mensajeChef: 'El pescado se abre para recibir el sabor.',
      señalCorrecta: 'Pescado abierto, cubierto de marinado, sin partes crudas visibles.',
      errorEvitar: 'No abrirlo bien (se cuece desigual) o dejar zonas sin marinar.',
    },
    {
      numero: 4,
      titulo: 'Marina 20-30 minutos',
      descripcion:
        'Deja el pescado marinando 20-30 minutos en refrigeración, cubierto.',
      tiempo: '30 minutos',
      consejo: 'Más tiempo no es mejor: el limón puede cocer de más la carne.',
      porQue: 'El marinado penetra los primeros 30 minutos; después empieza a "cocer" el pescado.',
      mensajeChef: 'El tiempo justo también es técnica.',
      señalCorrecta: 'Pescado bien cubierto de color rojo, aromático.',
      errorEvitar: 'Marinar horas o toda la noche (se seca y se cuece en limón).',
    },
    {
      numero: 5,
      titulo: 'Asa a fuego medio',
      descripcion:
        'Asa el pescado en brasas o sartén amplia a fuego medio 8-10 minutos por lado, con la piel hacia abajo primero. Baña con el marinado a mitad de cocción.',
      tiempo: '20 minutos',
      consejo: 'Fuego medio, no alto: la piel se dora y la carne se cuece sin secarse.',
      porQue: 'El calor medio permite cocción uniforme y caramelización del marinado.',
      mensajeChef: 'El fuego controlado es el secreto de la costa.',
      señalCorrecta: 'Piel dorada y crujiente, carne jugosa, aroma a achiote.',
      errorEvitar: 'Fuego muy alto (se quema por fuera y queda crudo por dentro).',
    },
    {
      numero: 6,
      titulo: 'Sirve con tortillas y salsa',
      descripcion:
        'Sirve el pescado con tortillas de maíz calientes, salsa de habanero o serrano, cebolla morada curtida y limón.',
      tiempo: '2 minutos',
      consejo: 'El pescado zarandeado se come con las manos: tacos de pescado.',
      porQue: 'La acidez del limón y el picor de la salsa balancean la grasa del pescado.',
      mensajeChef: 'Listo. Un pedazo de la costa en tu mesa.',
      señalCorrecta: 'Pescado jugoso, piel crujiente, aroma profundo.',
      errorEvitar: 'Servir sin tortillas calientes o sin salsa.',
    },
  ],
  historiaChef:
    'El pescado zarandeado es el platillo más emblemático de Nayarit. Su nombre viene de "zarandear", que significa mover de un lado a otro, porque tradicionalmente se asa sobre una parrilla que se mueve sobre las brasas. Nació en la costa nayarita y hoy es un clásico de la cocina de playa.',
  trucoChef:
    'Abrir el pescado en mariposa y asarlo con la piel hacia abajo primero asegura una piel crujiente y una carne jugosa.',
  tip: 'Cualquier pescado firme funciona: huachinango, robalo, pargo, mero. Evita pescados muy delicados.',
  sustituciones: [
    { falta: 'pescado_blanco', reemplazo: 'huachinango, robalo, pargo o mero enteros' },
    { falta: 'achiote', reemplazo: 'pasta de achiote (1 cucharada) o chile ancho + paprika' },
    { falta: 'chile_ancho', reemplazo: 'chile guajillo o pasilla' },
  ],
  chefInicio:
    'Hoy vas a preparar un pescado zarandeado nayarita: marinado en achiote, chile y limón, asado a fuego medio hasta que quede jugoso y dorado.',
  chefFinal:
    'Listo. Tienes un zarandeado con piel crujiente, carne jugosa y aroma profundo de achiote. Un pedazo de la costa nayarita en tu cocina.',
  erroresComunes: [
    'Marinar demasiado tiempo (se cuece en limón)',
    'Asar a fuego alto (se quema por fuera y queda crudo)',
    'No abrir en mariposa (cocción desigual)',
    'Chiles mal rehidratados (marinado con partes duras)',
  ],
  señalesExito: {
    vista: 'Pescado rojo intenso, piel dorada y crujiente, carne jugosa al partir.',
    olor: 'Aroma a achiote, chile ancho y limón.',
    textura: 'Piel crujiente, carne jugosa, fácil de deshebrar.',
  },
  rescates: [
    {
      problema: 'El pescado quedó seco',
      solucion: 'Baña con jugo de limón y un poco de aceite; sirve con salsa fresca.',
    },
    {
      problema: 'Se quemó la piel',
      solucion: 'Retira la piel quemada y sirve la carne con el marinado restante.',
    },
  ],
  tags: ['mexicana', 'nayarit', 'costa', 'pescado', 'achiot', 'regional', 'asado'],
  popularidad: 92,
};