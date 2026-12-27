// data/recetas/mexicana/menudo-rojo.ts
import type { Receta } from '@/types/receta';

export const MENUDO_ROJO: Receta = {
  id: 'menudo-rojo',
  titulo: 'Menudo rojo',
  imagen: require('../../../assets/images/recetas/menudo-rojo.webp'),
  descripcion:
    'Caldo de panza y patas de res cocidas lentamente con maíz pozolero, chiles guajillo y ancho, ajo, cebolla y hierbas. Un platillo emblemático de México que enseña a cocer panza, a preparar un caldo rojo y a servir con guarniciones frescas.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'cocción lenta de panza y caldo rojo',
  nivelChef: 3,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 8,
  tiempoMinutos: 180,
  dificultad: 'avanzada',
  ingredientes: [
    { id: 'pancita_res', cantidad: 1.5, unidad: 'kg' },
    { id: 'maiz_pozolero', cantidad: 0.5, unidad: 'kg' },
    { id: 'chile_guajillo', cantidad: 6, unidad: 'pieza' },
    { id: 'chile_ancho', cantidad: 4, unidad: 'pieza' },
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' },
    { id: 'ajo', cantidad: 6, unidad: 'pieza' },
    { id: 'laurel', cantidad: 4, unidad: 'pieza' },
    { id: 'oregano_seco', cantidad: 0.005, unidad: 'kg' },
    { id: 'sal', cantidad: 0.03, unidad: 'kg' },
    { id: 'cebolla_morada', cantidad: 1, unidad: 'pieza' },
    { id: 'cilantro', cantidad: 0.05, unidad: 'kg' },
    { id: 'limon', cantidad: 4, unidad: 'pieza' },
    { id: 'chile_piquin', cantidad: 0.05, unidad: 'kg' },
    { id: 'tostada_maiz', cantidad: 12, unidad: 'pieza' },
  ],
  aprendizajes: [
    'cocción de panza de res',
    'preparación de caldo rojo',
    'cocción de maíz pozolero',
    'servicio con guarniciones frescas',
    'cocina tradicional mexicana',
  ],
  tecnicas: ['salsa-roja', 'coccion-larga', 'rehidratar-chiles'],
  pasos: [
    {
      numero: 1,
      titulo: 'Cuece la panza',
      descripcion:
        'Lava bien la panza. Cuécela en agua con cebolla, ajo, laurel y sal durante 2 horas, hasta que esté tierna. Retira y corta en trozos.',
      tiempo: '2 horas',
      consejo:
        'La panza debe quedar muy tierna: es la parte más importante del menudo.',
      porQue:
        'La cocción lenta hace que la panza quede tierna y jugosa.',
      mensajeChef:
        'La panza se cuece con paciencia: es la base del menudo.',
      señalCorrecta:
        'Panza tierna, que se deshace fácil.',
      errorEvitar:
        'Poco tiempo de cocción (queda dura).',
    },
    {
      numero: 2,
      titulo: 'Cuece el maíz pozolero',
      descripcion:
        'Lava el maíz pozolero y cuécelo en agua 1 hora, hasta que se abra como flor.',
      tiempo: '1 hora',
      consejo:
        'El maíz debe abrirse para dar cuerpo al caldo.',
      porQue:
        'El almidón del maíz espesa el caldo.',
      mensajeChef:
        'El maíz pozolero se cuece hasta que florece.',
      señalCorrecta:
        'Maíz abierto como flor.',
      errorEvitar:
        'Poco tiempo de cocción (maíz duro).',
    },
    {
      numero: 3,
      titulo: 'Prepara la salsa roja',
      descripcion:
        'Tuesta y rehidrata los chiles. Licua con ajo, cebolla, orégano y un poco del caldo de la panza. Cuela.',
      tiempo: '20 minutos',
      consejo:
        'La salsa debe ser espesa y con color rojo profundo.',
      porQue:
        'La salsa roja es la firma del menudo rojo.',
      mensajeChef:
        'Los chiles se tuestan, no se queman.',
      señalCorrecta:
        'Salsa roja espesa, brillante.',
      errorEvitar:
        'Tostar en exceso (amargor).',
    },
    {
      numero: 4,
      titulo: 'Cocina el menudo',
      descripcion:
        'Agrega la salsa al caldo con la panza y el maíz. Cocina a fuego medio 30 minutos, revolviendo.',
      tiempo: '30 minutos',
      consejo:
        'El menudo debe hervir suave, no fuerte.',
      porQue:
        'La cocción lenta integra los sabores.',
      mensajeChef:
        'El menudo se cuece a fuego bajo: el caldo lo agradece.',
      señalCorrecta:
        'Caldo rojo, espeso, con panza y maíz.',
      errorEvitar:
        'Hervor violento (caldo turbio).',
    },
    {
      numero: 5,
      titulo: 'Sirve con guarniciones',
      descripcion:
        'Sirve el menudo caliente con cebolla, cilantro, limón, chile piquín y tostadas.',
      tiempo: '5 minutos',
      consejo:
        'Las guarniciones se agregan al gusto.',
      porQue:
        'El contraste de sabores y texturas es parte del plato.',
      mensajeChef:
        'El menudo se sirve con guarniciones: cada quien arma su plato.',
      señalCorrecta:
        'Caldo rojo, panza y maíz visibles, guarniciones alrededor.',
      errorEvitar:
        'Servir sin guarniciones (pierdes la mitad del platillo).',
    },
  ],
  historiaChef:
    'El menudo es un platillo tradicional mexicano, especialmente consumido en desayunos dominicales. Su origen es prehispánico: los aztecas ya preparaban un caldo de panza de res con maíz y chiles. Con la llegada de los españoles se incorporaron las especias y el limón.',
  trucoChef:
    'La panza debe cocerse hasta que esté muy tierna: es la parte más importante. El maíz pozolero debe abrirse para dar cuerpo al caldo. La salsa roja debe ser espesa para dar color y sabor.',
  tip:
    'El menudo sabe mejor al día siguiente. Puedes prepararlo con anticipación y recalentar el caldo. Acompaña con tostadas y crema.',
  sustituciones: [
    { falta: 'pancita_res', reemplazo: 'estómago de cerdo o de cordero' },
    { falta: 'maiz_pozolero', reemplazo: 'maíz cacahuazintle' },
    { falta: 'chile_piquin', reemplazo: 'chile de árbol molido' },
  ],
  chefInicio:
    'Hoy vas a preparar un menudo rojo: caldo de panza de res con maíz pozolero, chiles y especias. Un plato tradicional mexicano que huele a chile y a panza cocida.',
  chefFinal:
    'Listo. Tienes un menudo rojo con caldo espeso, panza tierna y maíz florecido. ¡A disfrutarlo con todas las guarniciones!',
  erroresComunes: [
    'Poco tiempo de cocción de la panza',
    'Maíz pozolero mal cocido',
    'Tostar demasiado los chiles',
    'Servir sin guarniciones',
  ],
  señalesExito: {
    vista: 'Caldo rojo, espeso, con panza y maíz.',
    olor: 'Aroma a chile tostado, laurel y especias.',
    textura: 'Panza tierna, caldo con cuerpo.',
  },
  rescates: [
    {
      problema: 'La panza quedó dura',
      solucion:
        'Falta tiempo de cocción. Sigue cociendo a fuego bajo hasta que esté tierna.',
    },
    {
      problema: 'El caldo quedó aguado',
      solucion:
        'Falta cocción o maíz. Agrega un poco más de maíz pozolero y cocina a fuego bajo.',
    },
  ],
  tags: ['mexicana', 'menudo', 'pancita', 'caldo', 'domingo'],
  popularidad: 87,
};