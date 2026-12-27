// data/recetas/mexicana/tamal-de-dulce.ts
import type { Receta } from '@/types/receta';

export const TAMAL_DE_DULCE: Receta = {
  id: 'tamal-de-dulce',
  titulo: 'Tamal de dulce rosa',
  imagen: require('../../../assets/images/recetas/tamal-de-dulce.webp'),
  descripcion:
    'Tamal dulce tradicional mexicano: masa de maíz teñida de rosa con colorante vegetal, endulzada con azúcar, perfumada con canela y rellena de pasas, envuelta en hoja de maíz y cocida al vapor. Un clásico de ferias y mercados que enseña a teñir masa, a batirla y a cocer al vapor.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'masa dulce teñida y cocción al vapor',
  nivelChef: 2,
  categoria: 'postre',
  rolCulinario: 'postre',
  porciones: 12,
  tiempoMinutos: 90,
  dificultad: 'media',
  ingredientes: [
    { id: 'masa_maiz', cantidad: 0.5, unidad: 'kg' },
    { id: 'manteca_cerdo', cantidad: 0.15, unidad: 'kg' },
    { id: 'azucar', cantidad: 0.15, unidad: 'kg' },
    { id: 'colorante_rosa', cantidad: 1, unidad: 'pieza' },
    { id: 'canela', cantidad: 1, unidad: 'pieza' },
    { id: 'pasas', cantidad: 0.05, unidad: 'kg' },
    { id: 'hoja_maiz', cantidad: 24, unidad: 'pieza' },
    { id: 'agua', cantidad: 0.5, unidad: 'litro' },
    { id: 'sal', cantidad: 0.005, unidad: 'kg' },
  ],
  aprendizajes: [
    'teñido de masa con colorante vegetal',
    'batido de masa dulce',
    'cocción al vapor',
    'tamal dulce tradicional mexicano',
  ],
  tecnicas: ['masa-maiz', 'tamales', 'coccion-vapor'],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara la masa dulce',
      descripcion:
        'Bate la masa de maíz con la manteca, el azúcar, la sal y el agua. Agrega el colorante rosa poco a poco hasta obtener un tono rosa uniforme. Amasa hasta que quede suave y maleable.',
      tiempo: '15 minutos',
      consejo:
        'Agrega el colorante en gotas, no de golpe. El tono debe ser rosa pálido, no rosa chicle.',
      porQue:
        'El colorante da el color característico del tamal de dulce tradicional.',
      mensajeChef:
        'La masa se tiñe de rosa con cuidado: el color debe ser sutil, no artificial.',
      señalCorrecta:
        'Masa rosa uniforme, suave, maleable.',
      errorEvitar:
        'Exceso de colorante (rosa chicle) o poco (no se nota).',
    },
    {
      numero: 2,
      titulo: 'Agrega la canela y las pasas',
      descripcion:
        'Incorpora la canela molida y las pasas. Mezcla suavemente.',
      tiempo: '5 minutos',
      consejo:
        'La canela da aroma y las pasas dan textura.',
      porQue:
        'Son los ingredientes tradicionales del tamal de dulce.',
      mensajeChef:
        'La canela y las pasas se distribuyen en la masa: cada tamal debe tener algunas.',
      señalCorrecta:
        'Masa rosa con pasas distribuidas.',
      errorEvitar:
        'No mezclar bien (las pasas se concentran en un lado).',
    },
    {
      numero: 3,
      titulo: 'Envuelve los tamales',
      descripcion:
        'Extiende una cucharada de masa en una hoja de maíz, envuelve y dobla los extremos.',
      tiempo: '20 minutos',
      consejo:
        'No pongas demasiada masa: el tamal se rompe.',
      porQue:
        'La hoja de maíz da aroma y sostiene el tamal.',
      mensajeChef:
        'El tamal se envuelve con cuidado: la hoja es su vestido.',
      señalCorrecta:
        'Tamales bien envueltos, sin masa visible.',
      errorEvitar:
        'Masa demasiado (se rompe).',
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
        'El vapor cocina la masa y derrite el azúcar.',
      mensajeChef:
        'El tamal se cocina al vapor: no hay atajos.',
      señalCorrecta:
        'Tamales firmes, hoja que se separa fácil, masa cocida.',
      errorEvitar:
        'Poco tiempo de cocción (masa cruda) o poca agua (se seca).',
    },
  ],
  historiaChef:
    'El tamal de dulce es un tamal tradicional mexicano de ferias y mercados. Los tamales son de origen prehispánico: los aztecas ya preparaban tamales dulces con miel y frutas. Con la llegada de los españoles se incorporaron el azúcar, la canela y el colorante rosa vegetal, que le da su color característico.',
  trucoChef:
    'La masa debe batirse hasta que flote en un vaso de agua: eso significa que tiene suficiente aire. Si no flota, sigue batiendo. El colorante rosa debe agregarse en gotas para controlar el tono.',
  tip:
    'Si no tienes colorante rosa, puedes usar jugo de betabel (remolacha) para un color natural. Acompaña con atole o chocolate caliente.',
  sustituciones: [
    { falta: 'colorante_rosa', reemplazo: 'jugo de betabel o colorante vegetal rojo diluido' },
    { falta: 'manteca_cerdo', reemplazo: 'mantequilla o aceite vegetal' },
    { falta: 'pasas', reemplazo: 'orejones de durazno o ciruela pasa' },
  ],
  chefInicio:
    'Hoy vas a preparar tamales de dulce rosa: masa de maíz teñida con colorante vegetal, endulzada con azúcar, perfumada con canela y rellena de pasas.',
  chefFinal:
    'Listo. Tienes tamales de dulce rosa con masa suave, pasas y aroma a canela. ¡A disfrutarlos con atole!',
  erroresComunes: [
    'Exceso de colorante (rosa chicle)',
    'Masa demasiado seca o húmeda',
    'No batir suficiente la masa',
    'Poco tiempo de cocción',
  ],
  señalesExito: {
    vista: 'Tamales rosa pálido, firmes, hoja de maíz bien cerrada, masa cocida.',
    olor: 'Aroma a maíz, canela y pasas.',
    textura: 'Masa suave, pasas hidratadas.',
  },
  rescates: [
    {
      problema: 'La masa quedó muy rosa',
      solucion:
        'Exceso de colorante. Agrega más masa sin colorante y mezcla hasta equilibrar.',
    },
    {
      problema: 'La masa quedó cruda',
      solucion:
        'Falta tiempo de cocción. Vuelve a cocer al vapor 20 minutos más.',
    },
  ],
  tags: ['mexicana', 'tamal', 'dulce', 'rosa', 'postre', 'vapor'],
  popularidad: 89,
};