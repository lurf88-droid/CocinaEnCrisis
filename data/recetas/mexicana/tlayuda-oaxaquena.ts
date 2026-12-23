import type { Receta } from '@/types/receta';

export const TLAYUDA_OAXAQUENA: Receta = {
  id: 'tlayuda-oaxaquena',
  titulo: 'Tlayuda oaxaqueña',
  imagen: require('../../../assets/images/recetas/tlayuda-oaxaquena.webp'),
  descripcion:
    'Tortilla grande de maíz asada a las brasas, untada con asiento o frijoles, quesillo, tasajo y verduras. Un ícono de Oaxaca que enseña a trabajar masa de maíz, asar tortillas grandes y ensamblar capas de sabor.',
  cocina: 'mexicana',
  tecnicaPrincipal: 'amasado y asado de tortilla grande de maíz',
  nivelChef: 2,
  categoria: 'comida',
  rolCulinario: 'plato_principal',
  porciones: 2,
  tiempoMinutos: 30,
  dificultad: 'media',
  ingredientes: [
    { id: 'masa_maiz', cantidad: 0.3, unidad: 'kg' },
    { id: 'frijol_negro', cantidad: 0.15, unidad: 'kg' },
    { id: 'quesillo', cantidad: 0.2, unidad: 'kg' },
    { id: 'tasajo', cantidad: 0.2, unidad: 'kg' },
    { id: 'col', cantidad: 0.1, unidad: 'kg' },
    { id: 'aguacate', cantidad: 1, unidad: 'pieza' },
    { id: 'salsa_verde', cantidad: 0.1, unidad: 'kg' },
    { id: 'sal', cantidad: 0.003, unidad: 'kg' },
  ],
  aprendizajes: [
    'masa de maíz',
    'asado de tortilla grande',
    'ensamblaje de platillos',
    'equilibrio de sabores',
    'cocina oaxaqueña',
  ],
  tecnicas: ['masa-maiz', 'equilibrio-sabores', 'guiso-tradicional'],
  pasos: [
    {
      numero: 1,
      titulo: 'Prepara la masa',
      descripcion:
        'Amasa la masa de maíz con agua y una pizca de sal hasta que esté suave y no se pegue en las manos.',
      tiempo: '5 minutos',
      consejo: 'Si se agrieta al presionarla, falta agua; si se pega, falta masa.',
      porQue: 'La masa hidratada se extiende sin romperse y se cuece parejo.',
      mensajeChef: 'La tlayuda empieza en las manos.',
      señalCorrecta: 'Masa lisa, manejable, que mantiene la forma.',
      errorEvitar: 'Masa seca (se quiebra) o muy aguada (se pega).',
    },
    {
      numero: 2,
      titulo: 'Extiende la tortilla grande',
      descripcion:
        'Coloca la masa entre dos plásticos o sobre hoja de plátano y extiéndela en círculo grande y delgado.',
      tiempo: '5 minutos',
      consejo: 'Debe ser más grande y delgada que una tortilla normal, pero sin agujeros.',
      porQue: 'El grosor delgado permite que se ase rápido y quede crujiente.',
      mensajeChef: 'Una buena tlayuda se ve grande y firme.',
      señalCorrecta: 'Disco grande, uniforme, sin romperse.',
      errorEvitar: 'Extenderla demasiado gruesa o rasgarla.',
    },
    {
      numero: 3,
      titulo: 'Ásala en comal o brasas',
      descripcion:
        'Pasa la tlayuda a un comal caliente o brasas. Ásala por ambos lados hasta que quede firme y ligeramente dorada.',
      tiempo: '6 minutos',
      consejo: 'No la dejes secar de más: debe quedar firme pero doblable.',
      porQue: 'El asado sella la masa y desarrolla aroma tostado.',
      mensajeChef: 'El comal hace la mitad del trabajo.',
      señalCorrecta: 'Tortilla firme, con manchas de asado, sin quemarse.',
      errorEvitar: 'Comal tibio (se seca) o muy caliente (se quema).',
    },
    {
      numero: 4,
      titulo: 'Unta frijoles y coloca el relleno',
      descripcion:
        'Unta frijoles negros refritos sobre la tortilla. Coloca quesillo deshebrado, tasajo asado en tiras y col fileteada.',
      tiempo: '6 minutos',
      consejo: 'No sobrecargues: la tlayuda debe poder doblarse sin romperse.',
      porQue: 'Las capas se equilibran: frijol da base, quesillo cremosidad, tasajo sabor y col frescura.',
      mensajeChef: 'El ensamblaje también es técnica.',
      señalCorrecta: 'Capa uniforme de frijol, relleno distribuido, tortilla firme.',
      errorEvitar: 'Exceso de relleno que rompa la tortilla.',
    },
    {
      numero: 5,
      titulo: 'Termina al comal y sirve',
      descripcion:
        'Regresa la tlayuda al comal 2-3 minutos para derretir el queso. Dobla a la mitad y sirve con aguacate y salsa verde.',
      tiempo: '3 minutos',
      consejo: 'Dóblala con cuidado y sirve inmediatamente para que conserve textura.',
      porQue: 'El calor final integra quesillo y frijoles sin secar la tortilla.',
      mensajeChef: 'Se come caliente, como toda buena tlayuda.',
      señalCorrecta: 'Quesillo derretido, tortilla crujiente por fuera, relleno caliente.',
      errorEvitar: 'Dejarla enfriar antes de servir.',
    },
  ],
  historiaChef:
    'La tlayuda es un platillo emblemático de Oaxaca: una tortilla de maíz grande y delgada asada a las brasas, untada con asiento y cubierta con frijoles, quesillo y carnes. Es una mezcla de tradición prehispánica y cocina regional que hoy se encuentra en mercados y calles oaxaqueñas.',
  trucoChef:
    'Si tienes asiento de cerdo, úsalo en lugar o además del frijol: es el sello tradicional de Oaxaca.',
  tip: 'Puedes usar tasajo, cecina, chorizo o solo quesillo y verduras para versión vegetariana.',
  sustituciones: [
    { falta: 'quesillo', reemplazo: 'queso oaxaca o quesillo de hebra' },
    { falta: 'tasajo', reemplazo: 'cecina, chorizo o champiñones asados' },
    { falta: 'masa_maiz', reemplazo: 'tortillas de maíz grandes ya hechas (menos auténtico pero funcional)' },
  ],
  chefInicio:
    'Hoy vas a preparar una tlayuda oaxaqueña desde la masa: extenderla grande, asarla y ensamblarla con frijol, quesillo y tasajo.',
  chefFinal:
    'Listo. Tienes una tlayuda firme, con quesillo derretido y sabores equilibrados. Un pedazo de Oaxaca en tu cocina.',
  erroresComunes: [
    'Masa muy seca o muy aguada',
    'Extender la tortilla demasiado gruesa',
    'Sobrecargar el relleno y romper la base',
    'Quemar la tortilla antes de rellenar',
  ],
  señalesExito: {
    vista: 'Tlayuda grande dorada, quesillo derretido, col y aguacate fresco.',
    olor: 'Aroma a maíz asado, frijol y quesillo caliente.',
    textura: 'Base firme y crujiente, relleno caliente y cremoso.',
  },
  rescates: [
    {
      problema: 'La tortilla se rompió al doblar',
      solucion: 'Sirve abierta (tipo pizza) con los mismos ingredientes.',
    },
    {
      problema: 'Quedó muy dura',
      solucion: 'Rocía unas gotas de agua y pasa 1 minuto por comal tapado para suavizar.',
    },
  ],
  tags: ['mexicana', 'oaxaca', 'masa', 'maiz', 'tlayuda', 'regional', 'callejera'],
  popularidad: 94,
};