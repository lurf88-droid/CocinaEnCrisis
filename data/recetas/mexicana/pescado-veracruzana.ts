import type { Receta } from '@/types/receta';

export const PESCADO_VERACRUZANA: Receta = {
  id: 'pescado-veracruzana',
  titulo: 'Pescado a la veracruzana',
  imagen: require('../../../assets/images/recetas/pescado-veracruzana.webp'),
  descripcion:
    'Pescado blanco cocido en una salsa de jitomate con cebolla, ajo y chiles. Un clásico de la costa veracruzana que enseña a cocinar proteína en salsa sin romperla y a equilibrar acidez, sal y aromáticos.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'cocción de pescado en salsa de jitomate',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 4,
  tiempoMinutos: 40,
  dificultad: 'media',
  ingredientes: [
    { id: 'pescado_blanco', cantidad: 0.8, unidad: 'kg' },
    { id: 'jitomate', cantidad: 0.6, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 0.2, unidad: 'kg' },
    { id: 'ajo', cantidad: 3, unidad: 'pieza' },
    { id: 'chile_jalapeno', cantidad: 2, unidad: 'pieza' },
    { id: 'aceite_vegetal', cantidad: 0.04, unidad: 'litro' },
    { id: 'limon', cantidad: 2, unidad: 'pieza' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
  ],
  aprendizajes: [
    'cocción de proteína',
    'sofrito',
    'salsa roja',
    'equilibrio de sabores',
    'cocina de costa',
  ],
  tecnicas: ['coccion-proteina', 'sofrito', 'salsa-roja', 'equilibrio-sabores'],
  pasos: [
    {
      numero: 1,
      titulo: 'Limpia y sazona el pescado',
      descripcion:
        'Limpia los filetes, seca bien con papel y sazona con sal y unas gotas de limón. Reserva en frío.',
      tiempo: '5 minutos',
      consejo: 'Secar bien el pescado ayuda a que conserve firmeza al cocinarse en salsa.',
      porQue: 'La sal penetra ligeramente y el limón limpia el aroma a mar.',
      mensajeChef: 'Al pescado se le respeta primero secándolo bien.',
      señalCorrecta: 'Filetes firmes, secos por fuera, sin espinas.',
      errorEvitar: 'Dejar el pescado húmedo o con exceso de limón antes de cocer.',
    },
    {
      numero: 2,
      titulo: 'Haz el sofrito veracruzano',
      descripcion:
        'Calienta aceite y sofríe cebolla fileteada y ajo laminado hasta que estén suaves. Agrega los chiles en tiras.',
      tiempo: '5 minutos',
      consejo: 'Fuego medio: la cebolla debe transparentarse, no quemarse.',
      porQue: 'El sofrito construye la base aromática de la salsa.',
      mensajeChef: 'El sabor de la costa empieza en la sartén.',
      señalCorrecta: 'Cebolla transparente, ajo aromático, chiles suaves.',
      errorEvitar: 'Fuego alto que dore la cebolla antes de cocerla.',
    },
    {
      numero: 3,
      titulo: 'Cocina el jitomate',
      descripcion:
        'Agrega el jitomate picado o licuado y cocina hasta que cambie de color, espese y pierda el sabor crudo.',
      tiempo: '8 minutos',
      consejo: 'Si el jitomate sabe ácido, le falta cocción.',
      porQue: 'La cocción concentra el dulzor natural del jitomate.',
      mensajeChef: 'La salsa necesita tiempo para dejar de saber a crudo.',
      señalCorrecta: 'Salsa espesa, color rojo oscuro, aceite ligeramente separado.',
      errorEvitar: 'Agregar el pescado con la salsa cruda.',
    },
    {
      numero: 4,
      titulo: 'Cocina el pescado en la salsa',
      descripcion:
        'Coloca los filetes dentro de la salsa, tapa y cocina a fuego bajo 8-10 minutos, bañando con la salsa sin mover demasiado.',
      tiempo: '10 minutos',
      consejo: 'No revuelvas: baña con cuchara para no romper el pescado.',
      porQue: 'La cocción tapada distribuye el calor y mantiene jugoso el pescado.',
      mensajeChef: 'El pescado se cuece con vapor y paciencia.',
      señalCorrecta: 'El pescado se ve opaco y firme pero jugoso por dentro.',
      errorEvitar: 'Fuego alto o mover constantemente (se deshace).',
    },
    {
      numero: 5,
      titulo: 'Ajusta y sirve',
      descripcion:
        'Prueba y ajusta sal. Sirve con arroz rojo, rodajas de limón y un poco de cilantro fresco.',
      tiempo: '3 minutos',
      consejo: 'El cilantro fresco al final da un toque de frescura que contrasta con la salsa.',
      porQue: 'La acidez del limón y el aroma del cilantro completan el balance del plato.',
      mensajeChef: 'El toque final viene del mar.',
      señalCorrecta: 'Salsa con cuerpo, pescado entero, aroma a limón y cilantro.',
      errorEvitar: 'Salar de más sin probar antes.',
    },
  ],
  historiaChef:
    'El pescado a la veracruzana es uno de los platillos más representativos de la costa del Golfo. Mezcla la tradición pesquera veracruzana con ingredientes mediterráneos traídos por España, integrados en una salsa de jitomate y chiles.',
  trucoChef:
    'Usa pescado firme (robalo, huachinango, mero o tilapia entera). Si es muy delicado, se deshace en la salsa.',
  tip: 'Puedes añadir una hoja de laurel y orégano al sofrito para profundizar el aroma. Si tienes aceitunas y alcaparras, agrégalas al final: son el toque clásico veracruzano.',
  sustituciones: [
    { falta: 'pescado_blanco', reemplazo: 'huachinango, robalo, tilapia o mero' },
    { falta: 'chile_jalapeno', reemplazo: 'chile serrano o güero en tiras' },
  ],
  chefInicio:
    'Hoy vas a cocinar pescado en salsa sin que se deshaga, y a equilibrar sal, acidez y aromáticos al estilo veracruzano.',
  chefFinal:
    'Listo. Tienes un pescado a la veracruzana con salsa cocida y pescado jugoso. Un clásico de la costa en tu mesa.',
  erroresComunes: [
    'Mover demasiado el pescado en la salsa',
    'No cocer el jitomate antes de agregar el pescado',
    'Salar de más sin probar',
    'Usar fuego alto y secar el pescado',
  ],
  señalesExito: {
    vista: 'Filetes enteros bañados en salsa roja con chiles y cebolla.',
    olor: 'Aroma a jitomate cocido, ajo, laurel y mar.',
    textura: 'Pescado firme y jugoso, salsa espesa que cubre la cuchara.',
  },
  rescates: [
    {
      problema: 'El pescado se deshizo',
      solucion: 'Sirve como guiso de pescado; la próxima usa piezas más gruesas y no revuelvas.',
    },
    {
      problema: 'La salsa quedó muy ácida',
      solucion: 'Cocina 3 minutos más sin tapa o agrega una pizca de azúcar.',
    },
  ],
  tags: ['mexicana', 'veracruz', 'costa', 'pescado', 'salsa', 'regional'],
  popularidad: 93,
};