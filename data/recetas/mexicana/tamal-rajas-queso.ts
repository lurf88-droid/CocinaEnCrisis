// data/recetas/mexicana/tamal-rajas-queso.ts
import type { Receta } from '@/types/receta';

export const TAMAL_RAJAS_QUESO: Receta = {
  id: 'tamal-rajas-queso',
  titulo: 'Tamal de rajas con queso',
  imagen: require('../../../assets/images/recetas/tamal-rajas-queso.webp'),
  descripcion:
    'Masa de maíz batida con manteca, rellena de rajas de chile poblano con queso, envuelta en hoja de maíz y cocida al vapor. Un tamal clásico mexicano que enseña a batir masa, a preparar un relleno de queso y rajas, y a cocer al vapor.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'batido de masa y cocción al vapor',
  nivelChef: 2,
  categoria: 'desayuno',
  rolCulinario: 'plato_principal',
  porciones: 12,
  tiempoMinutos: 120,
  dificultad: 'media',
  ingredientes: [
    { id: 'masa_maiz', cantidad: 0.5, unidad: 'kg' },
    { id: 'manteca_cerdo', cantidad: 0.2, unidad: 'kg' },
    { id: 'chile_poblano', cantidad: 4, unidad: 'pieza' },
    { id: 'queso_fresco', cantidad: 0.3, unidad: 'kg' },
    { id: 'cebolla_blanca', cantidad: 1, unidad: 'pieza' },
    { id: 'ajo', cantidad: 2, unidad: 'pieza' },
    { id: 'sal', cantidad: 0.015, unidad: 'kg' },
    { id: 'hoja_maiz', cantidad: 24, unidad: 'pieza' },
    { id: 'agua', cantidad: 0.5, unidad: 'litro' },
  ],
  aprendizajes: [
    'batido de masa de maíz',
    'preparación de relleno de rajas con queso',
    'envuelto en hoja de maíz',
    'cocción al vapor',
    'cocina tradicional mexicana',
  ],
  tecnicas: ['masa-maiz', 'tamales', 'coccion-vapor'],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara la masa',
      descripcion:
        'Bate la masa de maíz con la manteca derretida y la sal. Agrega agua poco a poco hasta que la masa esté suave y maleable.',
      tiempo: '15 minutos',
      consejo:
        'La masa debe tener la textura de plastilina suave: ni seca ni pegajosa.',
      porQue:
        'La manteca da suavidad y la sal da sabor.',
      mensajeChef:
        'La masa se bate con paciencia: es la base del tamal.',
      señalCorrecta:
        'Masa suave, que se moldea sin pegarse a los dedos.',
      errorEvitar:
        'Masa demasiado seca (se agrieta) o demasiado húmeda (se pega).',
    },
    {
      numero: 2,
      titulo: 'Prepara el relleno',
      descripcion:
        'Asa los chiles poblanos, pélalos, retira las venas y semillas, y córtalos en rajas. Mezcla con el queso deshebrado y la cebolla picada.',
      tiempo: '20 minutos',
      consejo:
        'El chile poblano debe quedar bien asado para poder pelarlo fácilmente.',
      porQue:
        'El asado da sabor ahumado y suaviza la piel del chile.',
      mensajeChef:
        'El chile poblano se asa hasta que la piel se desprende sola.',
      señalCorrecta:
        'Rajas de chile poblano suaves, queso deshebrado, cebolla picada.',
      errorEvitar:
        'No pelar bien los chiles (queda textura desagradable).',
    },
    {
      numero: 3,
      titulo: 'Arma los tamales',
      descripcion:
        'Extiende una cucharada de masa en una hoja de maíz, coloca una cucharada del relleno en el centro, envuelve y dobla los extremos.',
      tiempo: '20 minutos',
      consejo:
        'No pongas demasiado relleno: el tamal se rompe.',
      porQue:
        'La hoja de maíz da aroma y sostiene el tamal.',
      mensajeChef:
        'El tamal se envuelve con cuidado: la hoja es su vestido.',
      señalCorrecta:
        'Tamales bien envueltos, sin relleno visible.',
      errorEvitar:
        'Relleno demasiado líquido o demasiado (se rompe).',
    },
    {
      numero: 4,
      titulo: 'Cocina al vapor',
      descripcion:
        'Coloca los tamales en una vaporera y cocina 1 hora. Revisa que no se seque el agua.',
      tiempo: '1 hora',
      consejo:
        'Si la hoja se separa fácilmente de la masa, el tamal está listo.',
      porQue:
        'El vapor cocina la masa y derrite el queso.',
      mensajeChef:
        'El tamal se cocina al vapor: no hay atajos.',
      señalCorrecta:
        'Tamales firmes, hoja que se separa fácil, masa cocida.',
      errorEvitar:
        'Poco tiempo de cocción (masa cruda) o poca agua (se seca).',
    },
  ],
  historiaChef:
    'El tamal es uno de los platillos más antiguos de México, con más de 5,000 años de historia. La técnica de envolver masa en hojas y cocerla al vapor es prehispánica. El relleno de rajas con queso es una adaptación mestiza: el chile poblano es originario de México, el queso llegó con los españoles.',
  trucoChef:
    'La masa debe batirse hasta que flote en un vaso de agua: eso significa que tiene suficiente aire. Si no flota, sigue batiendo. La manteca debe estar a temperatura ambiente, no derretida.',
  tip:
    'Si no tienes hoja de maíz, puedes usar hoja de plátano. El sabor cambia, pero funciona.',
  sustituciones: [
    { falta: 'chile_poblano', reemplazo: 'chile jalapeño o serrano (más picante)' },
    { falta: 'queso_fresco', reemplazo: 'queso panela o queso oaxaca' },
    { falta: 'manteca_cerdo', reemplazo: 'mantequilla o aceite vegetal' },
  ],
  chefInicio:
    'Hoy vas a preparar tamales de rajas con queso: masa de maíz batida, rellena de chile poblano y queso, envuelta en hoja de maíz y cocida al vapor. Un clásico mexicano que huele a maíz y a chile asado.',
  chefFinal:
    'Listo. Tienes tamales de rajas con queso: masa suave, relleno cremoso y aroma a maíz y chile. ¡A disfrutarlos!',
  erroresComunes: [
    'Masa demasiado seca o húmeda',
    'No batir suficiente la masa',
    'Relleno muy líquido',
    'Poco tiempo de cocción',
  ],
  señalesExito: {
    vista: 'Tamales firmes, hoja de maíz bien cerrada, masa cocida.',
    olor: 'Aroma a maíz, chile asado y queso.',
    textura: 'Masa suave, relleno cremoso, hoja que se separa fácil.',
  },
  rescates: [
    {
      problema: 'La masa quedó cruda',
      solucion:
        'Falta tiempo de cocción. Vuelve a cocer al vapor 20 minutos más.',
    },
    {
      problema: 'Los tamales se deshicieron',
      solucion:
        'El relleno estaba muy líquido o la masa muy húmeda. Para la próxima, escurre bien el relleno y ajusta la masa.',
    },
  ],
  tags: ['mexicana', 'tamal', 'rajas', 'queso', 'vapor'],
  popularidad: 91,
};