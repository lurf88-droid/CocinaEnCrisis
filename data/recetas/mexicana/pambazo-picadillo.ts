import type { Receta } from '@/types/receta';

export const PAMBAZO_PICADILLO: Receta = {
  id: 'pambazo-picadillo',

  titulo: 'Pambazo de picadillo casero',

  imagen: require('../../../assets/images/recetas/pambazo-picadillo.webp'),

  descripcion:
    'Pambazo relleno de picadillo mexicano de res con papa y zanahoria, bañado en salsa de chile guajillo y frito hasta dorar. Un platillo completo, económico y lleno de tradición. Aprenderás a cocinar un picadillo balanceado, a controlar el punto de las verduras y a dominar la técnica del baño de pan que hace único al pambazo.',

  // 🌎 IDENTIDAD CULINARIA
  cocina: 'mexicana',

  tecnicaPrincipal: 'cocción de picadillo y baño en salsa de guajillo',

  nivelChef: 2,

  categoria: 'comida',
  rolCulinario: 'plato_principal',

  // 👥 DATOS
  porciones: 4,

  tiempoMinutos: 45,

  dificultad: 'media',

 ingredientes: [
  { id: 'pan_bolillo', cantidad: 4, unidad: 'pieza' },
  { id: 'carne_molida_res', cantidad: 0.4, unidad: 'kg' },
  { id: 'papa', cantidad: 0.2, unidad: 'kg' },
  { id: 'zanahoria', cantidad: 0.15, unidad: 'kg' },
  { id: 'jitomate', cantidad: 0.3, unidad: 'kg' },
  { id: 'cebolla_blanca', cantidad: 0.2, unidad: 'kg' },   // 0.15 + 0.05
  { id: 'ajo', cantidad: 4, unidad: 'pieza' },              // 2 + 2
  { id: 'chile_guajillo', cantidad: 0.06, unidad: 'kg' },
  { id: 'aceite_vegetal', cantidad: 0.25, unidad: 'litro' },
  { id: 'lechuga', cantidad: 0.1, unidad: 'kg' },
  { id: 'crema', cantidad: 0.1, unidad: 'litro' },
  { id: 'queso_fresco', cantidad: 0.15, unidad: 'kg' },
  { id: 'sal', cantidad: 0.008, unidad: 'kg' },
  { id: 'pimienta_negra', cantidad: 0.003, unidad: 'kg' },
],

  aprendizajes: [
    'corte en cubos parejos de verduras',
    'cocción de picadillo tradicional mexicano',
    'sazonado correcto de carne molida',
    'preparación de salsa roja de guajillo',
    'armado y baño del pambazo',
  ],
tecnicas: ['cortes-basicos', 'guiso-tradicional', 'salsa-roja', 'rehidratar-chiles', 'bano-salsa'],
  pasos: [
    {
      numero: 1,
      titulo: 'Corta la papa y zanahoria en cubos',
      descripcion:
        'Pela la papa y la zanahoria. Córtalas en cubos de aproximadamente 1 cm. Busca que todos los cubos tengan un tamaño similar para que se cocinen al mismo tiempo.',
      tiempo: '8 minutos',
      consejo:
        'Corta las verduras del mismo tamaño. Si son desiguales, unas se deshacen y otras quedan crudas.',
      porQue:
        'El corte uniforme garantiza cocción pareja y una textura agradable en cada bocado.',
      mensajeChef:
        'El cuchillo es la primera herramienta del sabor. Un buen corte es la mitad del éxito.',
      señalCorrecta:
        'Los cubos son aproximadamente iguales y tienen entre 1 y 1.5 cm por lado.',
      errorEvitar:
        'Cortar en cubos muy grandes: no se cocinan al mismo tiempo que la carne.',
    },

    {
      numero: 2,
      titulo: 'Cocina las verduras hasta suavizar',
      descripcion:
        'Hierve la papa y zanahoria en agua con un poco de sal durante 8-10 minutos, hasta que estén suaves pero firmes. Escurre y reserva.',
      tiempo: '10 minutos',
      consejo:
        'No las cocines de más. Deben mantener la forma al mezclarse con el picadillo.',
      porQue:
        'Cocerlas por separado asegura que el picadillo no se seque esperando que las verduras se cocinen.',
      mensajeChef:
        'Cada ingrediente tiene su tiempo. Respetarlo es respetar el platillo.',
      señalCorrecta:
        'Al pinchar con un tenedor, la papa entra sin resistencia pero no se deshace.',
      errorEvitar:
        'Cocer las verduras directamente en el picadillo: absorben el líquido y el guiso queda seco.',
    },

    {
      numero: 3,
      titulo: 'Prepara el sofrito del picadillo',
      descripcion:
        'En una sartén con aceite, sofríe cebolla y ajo picados finamente hasta que estén transparentes. Agrega el jitomate picado y cocina hasta que cambie de color y suelte su jugo.',
      tiempo: '8 minutos',
      consejo:
        'Cocina el jitomate hasta que deje de oler a crudo. Esto toma entre 5 y 7 minutos.',
      porQue:
        'El sofrito bien cocido es la base de sabor del picadillo. Sin él, el guiso queda plano.',
      mensajeChef:
        'El sofrito es el alma silenciosa de la cocina mexicana.',
      señalCorrecta:
        'La mezcla tiene color rojo oscuro, huele dulce y el aceite se separa ligeramente.',
      errorEvitar:
        'Agregar la carne antes de que el jitomate haya cocido lo suficiente.',
    },

    {
      numero: 4,
      titulo: 'Cocina la carne molida',
      descripcion:
        'Agrega la carne molida al sofrito. Rompe los grumos con una cuchara de madera. Cocina hasta que la carne cambie completamente de color y suelte sus jugos. Sazona con sal y pimienta.',
      tiempo: '10 minutos',
      consejo:
        'No revuelvas constantemente. Deja que la carne se dore en algunos puntos para más sabor.',
      porQue:
        'La doración superficial (reacción de Maillard) intensifica el sabor de la carne.',
      mensajeChef:
        'Una carne bien dorada sabe a cocina de casa.',
      señalCorrecta:
        'La carne está cocida por completo, sin partes rosadas, y ligeramente dorada.',
      errorEvitar:
        'Cocinar a fuego muy alto: la carne se seca antes de cocerse por dentro.',
    },

    {
      numero: 5,
      titulo: 'Integra las verduras al picadillo',
      descripcion:
        'Agrega la papa y zanahoria cocidas al picadillo. Mezcla con cuidado, rectifica sal y cocina 2-3 minutos más para integrar sabores.',
      tiempo: '3 minutos',
      consejo:
        'Si el picadillo está seco, agrega un par de cucharadas de caldo de pollo o de tomate.',
      porQue:
        'La integración final permite que las verduras absorban los sabores del guiso.',
      mensajeChef:
        'Integrar es el paso que convierte ingredientes en platillo.',
      señalCorrecta:
        'El picadillo está húmedo pero no aguado, con verduras integradas y sabores balanceados.',
      errorEvitar:
        'Revolver vigorosamente: la papa se deshace y el picadillo se vuelve puré.',
    },

    {
      numero: 6,
      titulo: 'Prepara la salsa de guajillo',
      descripcion:
        'Limpia los chiles guajillo (quita rabo y semillas). Remójalos en agua caliente durante 15 minutos. Licúa con ajo, un trozo de cebolla y un poco del agua de remojo. Cuela la mezcla.',
      tiempo: '15 minutos',
      consejo:
        'Cuela la salsa. Los restos de piel del chile arruinan la textura del baño.',
      porQue:
        'Una salsa tersa se adhiere uniformemente al pan, creando la capa roja característica del pambazo.',
      mensajeChef:
        'La consistencia correcta es lo que separa un baño elegante de un baño tosco.',
      señalCorrecta:
        'La salsa es roja intensa, tersa y de consistencia ligeramente espesa.',
      errorEvitar:
        'Usar poca agua de remojo: la salsa queda demasiado espesa.',
    },

    {
      numero: 7,
      titulo: 'Abre, rellena y baña el pambazo',
      descripcion:
        'Corta cada bolillo por la mitad sin llegar al fondo. Rellena generosamente con el picadillo. Sumerge cada pambazo en la salsa de guajillo 2-3 segundos por lado. Escurre el exceso.',
      tiempo: '5 minutos',
      consejo:
        'Rellena con moderación. Si sobrecargas el pan, se rompe al bañarlo.',
      porQue:
        'La velocidad del baño controla la absorción de salsa. Muy poco = pan seco. Mucho = pan deshecho.',
      mensajeChef:
        'El baño es un momento crítico. Todo el platillo se decide en esos segundos.',
      señalCorrecta:
        'El pan está completamente rojo pero mantiene firmeza y estructura.',
      errorEvitar:
        'Dejar el pan más de 5 segundos por lado en la salsa: se deshace.',
    },

    {
      numero: 8,
      titulo: 'Fríe hasta dorar y sirve',
      descripcion:
        'Calienta abundante aceite a 175 °C. Fríe cada pambazo 2-3 minutos por lado hasta que esté crujiente. Escurre sobre papel absorbente. Abre ligeramente y agrega lechuga, crema y queso fresco. Sirve inmediatamente.',
      tiempo: '8 minutos',
      consejo:
        'El aceite debe estar caliente antes de meter el primer pambazo. Si está tibio, el pan se llena de aceite.',
      porQue:
        'La fritura a temperatura correcta sella la salsa sobre el pan y crea la corteza crujiente.',
      mensajeChef:
        'Freír bien es un arte. La temperatura correcta lo cambia todo.',
      señalCorrecta:
        'El pambazo está crujiente por fuera, rojo oscuro uniforme, y al partir se ve el relleno caliente.',
      errorEvitar:
        'Freír a fuego bajo: el pan absorbe aceite y queda grasoso.',
    },
  ],

  historiaChef:
    'El pambazo de picadillo es una de las variantes más tradicionales del pambazo mexicano. Aunque el pambazo de tinga es el más famoso, el de picadillo tiene una larga tradición en las fondas y mercados del centro de México. El picadillo (carne molida con papa y zanahoria) es una preparación casera que se ha usado durante generaciones como relleno versátil para tacos, chiles rellenos, empanadas y, por supuesto, pambazos.',

  trucoChef:
    'Añade una cucharada de la salsa de guajillo al picadillo al final de la cocción. Le da color, profundidad y conecta todos los sabores del platillo.',

  tip:
    'El picadillo sabe mejor al día siguiente. Si puedes, prepáralo la noche anterior y refrigéralo. Al recalentarlo, los sabores están más integrados y el pambazo queda aún mejor.',

  sustituciones: [
    {
      falta: 'pan_bolillo',
      reemplazo: 'pan de pambazo tradicional o teleras grandes',
    },
    {
      falta: 'carne_molida_res',
      reemplazo: 'carne molida de cerdo o mezcla de res y cerdo (más jugosa)',
    },
    {
      falta: 'chile_guajillo',
      reemplazo: 'chile ancho o chile pasilla (dan color similar)',
    },
    {
      falta: 'papa',
      reemplazo: 'camote o yuca en cubos (textura diferente pero funciona)',
    },
  ],

  chefInicio:
    'Hoy vas a aprender a preparar un pambazo de picadillo completo: desde el corte de las verduras hasta el baño perfecto del pan. Es una receta que enseña técnicas fundamentales que aplicarás a muchos otros platillos mexicanos.',

  chefFinal:
    'Excelente trabajo. Ahora sabes que un buen picadillo no es solo mezclar ingredientes: es controlar tiempos, temperaturas y texturas. Y que el baño del pambazo es una técnica en sí misma que dominarás con práctica.',

  erroresComunes: [
    'Cortar las verduras en tamaños desiguales (cocción dispareja).',
    'Cocer las verduras junto con la carne (el guiso queda seco).',
    'No dorar lo suficiente la carne (sabor plano).',
    'Rellenar demasiado el pan (se rompe al bañarlo).',
    'Dejar el pan demasiado tiempo en la salsa de guajillo (se deshace).',
    'Freír a temperatura baja (pan grasoso).',
  ],

  señalesExito: {
    vista:
      'El pambazo debe estar completamente rojo oscuro por fuera, crujiente, y al partir se ve el relleno con cubos de papa y zanahoria visibles y guarniciones frescas.',
    olor:
      'Aroma de chile guajillo tostado, picadillo cocido con especias y un toque de pan frito.',
    textura:
      'Corteza crujiente que cede al morder, pan suave por dentro, relleno húmedo pero no aguado.',
  },

  rescates: [
    {
      problema: 'El picadillo quedó seco',
      solucion:
        'Agrega un par de cucharadas de caldo de pollo o de tomate y cocina 2 minutos a fuego bajo. Rectifica sal.',
    },
    {
      problema: 'La papa se deshizo en el picadillo',
      solucion:
        'Se cocinó demasiado o se revolvió con fuerza. Retira los trozos grandes, deja los pequeños integrados como espesante natural. No es un error grave.',
    },
    {
      problema: 'El pambazo se rompió al bañarlo',
      solucion:
        'Exceso de tiempo en la salsa o sobrecarga de relleno. Retira el pan inmediatamente, sella con un poco de la misma salsa en los bordes y fríe con cuidado.',
    },
    {
      problema: 'El pan quedó grasoso',
      solucion:
        'El aceite estaba tibio. Sube la temperatura a 175-180 °C y fríe los siguientes 2-3 minutos por lado.',
    },
  ],

  tags: [
    'mexicana',
    'pambazo',
    'picadillo',
    'comida-callejera',
    'pan',
    'guajillo',
    'carne-molida',
    'tradicional',
    'nivel-basico-intermedio',
  ],

  popularidad: 88,
};