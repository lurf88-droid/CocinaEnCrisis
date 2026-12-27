// data/academia.ts
import { TECNICAS } from '@/data/tecnicas';
import { esTrackGratis, esLeccionGratisExtra } from '@/constants/premium';
import { CONTENIDO_MIGRADAS, CONTENIDO_MUNDO_EXTRA } from '@/data/contenido-academia';
export type TipoLeccion = 'tecnica' | 'corte' | 'historia' | 'teoria' | 'mundo';
export type TrackId = 'mexico' | 'fundamentos' | 'salsas' | 'mundo' | 'avanzado';
export type EstadoLeccion =
  | 'dominada'
  | 'en-progreso'
  | 'nueva'
  | 'bloqueada'
  | 'premium';

export type BloqueContenido = { titulo: string; texto: string };

export type ContenidoLeccion = {
  introduccion: string;
  bloques: BloqueContenido[];
  cierre: string;
  datoCurioso?: string;
};

export type Leccion = {
  id: string;
  track: TrackId;
  tipo: TipoLeccion;
  nombre: string;
  descripcion: string;
  nivelChef: 1 | 2 | 3 | 4 | 5;
  prerequisitos: string[];
  recetasSugeridas?: string[];
  senalCorrecta?: string;
  erroresComunes?: string[];
  contenido?: ContenidoLeccion;
  tiempoLecturaMin?: number;
};

export type Track = {
  id: TrackId;
  nombre: string;
  descripcion: string;
  icono: string;
  color: string;
  nivelMinimo: number;
};

export const TRACKS: Track[] = [
  {
    id: 'fundamentos',
    nombre: 'Fundamentos',
    descripcion: 'Cortes, fuego, sal, cocciones base',
    icono: '🔪',
    color: '#E89A2F',
    nivelMinimo: 1,
  },
  {
    id: 'mexico',
    nombre: 'Cocina Mexicana',
    descripcion: 'Técnicas, historia y cultura de México',
    icono: '🇲🇽',
    color: '#8FB276',
    nivelMinimo: 1,
  },
  {
    id: 'salsas',
    nombre: 'Salsas Madre',
    descripcion: 'Rojas, verdes, moles, emulsiones',
    icono: '🥫',
    color: '#C17D48',
    nivelMinimo: 2,
  },
  {
    id: 'mundo',
    nombre: 'Cocina del Mundo',
    descripcion: 'Italia, España, Francia y más',
    icono: '🌍',
    color: '#7BA7D9',
    nivelMinimo: 2,
  },
  {
    id: 'avanzado',
    nombre: 'Chef Avanzado',
    descripcion: 'Técnicas de cocina profesional',
    icono: '👨‍🍳',
    color: '#C45A5A',
    nivelMinimo: 3,
  },
];

// ============ GATING (delega a constants/premium) ============

export function esTrackPremium(trackId: TrackId): boolean {
  return !esTrackGratis(trackId);
}

export function esLeccionPremium(leccion: Leccion): boolean {
  if (!esTrackPremium(leccion.track)) return false;
  return !esLeccionGratisExtra(leccion.id);
}

// ============ MAPEO TÉCNICA → TRACK ============

const TRACK_POR_TECNICA: Record<string, TrackId> = {
  'cortes-basicos': 'fundamentos',
  'coccion-huevo': 'fundamentos',
  'coccion-arroz': 'fundamentos',
  'coccion-proteina': 'fundamentos',
  'sofrito': 'fundamentos',
  'deshebrar-pollo': 'fundamentos',
  'fritura': 'fundamentos',
  'reposteria-basica': 'fundamentos',
  'equilibrio-sabores': 'fundamentos',
  'salsa-roja': 'salsas',
  'salsa-verde': 'salsas',
  'reduccion-salsa': 'salsas',
  'rehidratar-chiles': 'salsas',
  'guiso-tradicional': 'mexico',
  'bano-salsa': 'mexico',
  'masa-maiz': 'mexico',
  'tamales': 'mexico',
  'mole': 'mexico',
  'coccion-larga': 'mexico',
  'capear': 'avanzado',
};

const TIPO_POR_TECNICA: Record<string, TipoLeccion> = {
  'cortes-basicos': 'corte',
  'equilibrio-sabores': 'teoria',
};

const LECCIONES_MIGRADAS: Leccion[] = (TECNICAS as any[]).map((t) => {
  const id = String(t.id);
  const contenido = CONTENIDO_MIGRADAS[id];
  return {
    id,
    track: TRACK_POR_TECNICA[t.id] ?? 'fundamentos',
    tipo: TIPO_POR_TECNICA[t.id] ?? 'tecnica',
    nombre: String(t.nombre ?? ''),
    descripcion: String(t.descripcion ?? ''),
    nivelChef: (t.nivelChef ?? 1) as Leccion['nivelChef'],
    prerequisitos: Array.isArray(t.prerequisitos) ? t.prerequisitos : [],
    recetasSugeridas: t.recetasSugeridas,
    senalCorrecta: t.senalCorrecta,
    erroresComunes: t.erroresComunes,
    // ⭐ NUEVO — mergear contenido
    contenido,
    tiempoLecturaMin: contenido ? 5 : undefined,
  };
});

const LECCIONES_NUEVAS: Leccion[] = [
  // ========== GRATIS: HISTORIA MÉXICO ==========
  {
    id: 'nixtamalizacion',
    track: 'mexico',
    tipo: 'historia',
    nombre: 'La nixtamalización',
    descripcion:
      'El proceso que convirtió el maíz en alimento completo y dio origen a la tortilla.',
    nivelChef: 1,
    prerequisitos: [],
    tiempoLecturaMin: 5,
    contenido: {
      introduccion:
        'Hace más de 3,500 años, los pueblos mesoamericanos descubrieron que cocer el maíz en agua con cal lo transformaba por completo.',
      bloques: [
        {
          titulo: 'El proceso',
          texto:
            'Se cuece el maíz en agua con cal durante 30-60 minutos y se deja reposar toda la noche. Después se enjuaga y se muele.',
        },
        {
          titulo: 'Por qué importa',
          texto:
            'El maíz sin nixtamalizar tiene niacina bloqueada. La nixtamalización la libera y mejora la masa, el sabor y la nutrición.',
        },
        {
          titulo: 'Lo que aprendes',
          texto:
            'La nixtamalización es química disfrazada de cocina: una técnica de 3,500 años que sigue viva en cada tortilla.',
        },
      ],
      cierre:
        'Cuando hagas masa para tortillas, recuerda: estás usando una técnica ancestral.',
      datoCurioso:
        '“Nixtamal” viene del náhuatl nextli (ceniza de cal) y tamalli (masa de maíz).',
    },
  },
  {
    id: 'origen-taco',
    track: 'mexico',
    tipo: 'historia',
    nombre: 'El origen del taco',
    descripcion: 'De los mineros de Guanajuato a las taquerías del mundo.',
    nivelChef: 1,
    prerequisitos: [],
    tiempoLecturaMin: 4,
    contenido: {
      introduccion:
        'El taco es probablemente el plato más reconocido de México. Pero su historia no empieza en una taquería.',
      bloques: [
        {
          titulo: 'El origen minero',
          texto:
            'En el siglo XVIII, los mineros envolvían su comida en tortillas. El envoltorio recordaba a los tacos de pólvora usados en las minas.',
        },
        {
          titulo: 'La evolución',
          texto:
            'De comida de trabajadores pasó a ícono nacional. En el siglo XX las taquerías se multiplicaron por todo el país.',
        },
        {
          titulo: 'Variantes regionales',
          texto:
            'Al pastor en Puebla, birria en Jalisco, cochinita en Yucatán, pescado en Baja California.',
        },
      ],
      cierre: 'Cuando muerdas un taco, estás mordiendo siglos de historia.',
      datoCurioso:
        'El taco al pastor viene de inmigrantes libaneses que trajeron el shawarma a Puebla.',
    },
  },
  {
    id: 'mole-historia',
    track: 'mexico',
    tipo: 'historia',
    nombre: 'Historia del mole',
    descripcion: 'El plato que mezcla dos mundos: México prehispánico y España.',
    nivelChef: 2,
    prerequisitos: [],
    tiempoLecturaMin: 5,
    contenido: {
      introduccion:
        'El mole es el plato más complejo de la cocina mexicana: decenas de ingredientes y una historia de mezcla.',
      bloques: [
        {
          titulo: 'Prehispánico',
          texto: 'Los aztecas ya preparaban mulli, un guiso de chiles y especias.',
        },
        {
          titulo: 'La leyenda de Puebla',
          texto:
            'Se cuenta que las monjas del Convento de Santa Rosa crearon el mole poblano para el virrey.',
        },
        {
          titulo: 'La realidad',
          texto:
            'El mole sintetiza ingredientes nativos como chiles, cacao y jitomate con especias traídas de España.',
        },
      ],
      cierre:
        'El mole no es solo una receta: es una historia de conquista, mezcla y resistencia.',
      datoCurioso: '“Mole” viene del náhuatl mulli, que significa salsa o guiso.',
    },
  },

  // ========== GRATIS: TEORÍA FUNDAMENTOS ==========
  {
    id: 'maillard',
    track: 'fundamentos',
    tipo: 'teoria',
    nombre: 'Reacción de Maillard',
    descripcion: 'La química del dorado: sabor, color y aroma.',
    nivelChef: 2,
    prerequisitos: [],
    tiempoLecturaMin: 4,
    contenido: {
      introduccion:
        'Cuando doras carne, pan o papa, ocurre una de las reacciones químicas más importantes de la cocina.',
      bloques: [
        {
          titulo: 'Qué es',
          texto: 'Reacción entre aminoácidos y azúcares reductores por encima de 140 °C.',
        },
        {
          titulo: 'Por qué importa',
          texto:
            'Da sabor, color y aroma a la carne dorada, al pan horneado y al café tostado.',
        },
        {
          titulo: 'Cómo aprovecharla',
          texto:
            'Seca la superficie antes de dorar, usa fuego alto, no sobrecargues la sartén.',
        },
      ],
      cierre: 'El dorado no es solo estética: es química del sabor.',
      datoCurioso:
        'La reacción lleva el nombre de Louis-Camille Maillard, que la describió en 1912.',
    },
  },
  {
    id: 'temperaturas-carne',
    track: 'fundamentos',
    tipo: 'teoria',
    nombre: 'Temperaturas de la carne',
    descripcion: 'Términos y temperaturas internas para carne jugosa y segura.',
    nivelChef: 2,
    prerequisitos: ['coccion-proteina'],
    tiempoLecturaMin: 4,
    contenido: {
      introduccion:
        'Cada carne tiene una temperatura interna ideal. Saberla es la diferencia entre jugosa y seca.',
      bloques: [
        {
          titulo: 'Res',
          texto:
            'Término medio: 55-60 °C. Tres cuartos: 63-68 °C. Bien cocido: 71 °C o más.',
        },
        { titulo: 'Cerdo', texto: '63 °C para jugoso, 71 °C para bien cocido.' },
        {
          titulo: 'Pollo',
          texto:
            '74 °C en la parte más gruesa. No hay término medio seguro para el pollo.',
        },
      ],
      cierre: 'Un termómetro de cocina te ahorra años de carne seca.',
      datoCurioso:
        'El punto tradicional mexicano usa el tacto, pero los chefs profesionales usan termómetro.',
    },
  },

  // ========== PREMIUM: MUNDO ==========
  {
    id: 'risotto-base',
    track: 'mundo',
    tipo: 'mundo',
    nombre: 'Risotto base',
    descripcion:
      'Arroz cremoso italiano por liberación de almidón, no por crema.',
    nivelChef: 3,
    prerequisitos: ['sofrito', 'coccion-arroz'],
    recetasSugeridas: [],
    senalCorrecta:
      'Arroz al dente, salsa cremosa pero no aguada, queso integrado sin hilos.',
    erroresComunes: [
      'Lavar el arroz y perder almidón',
      'Agregar caldo de golpe',
      'Revolver poco y que se pegue',
    ],
    tiempoLecturaMin: 5,
    contenido: {
      introduccion:
        'El risotto no es "arroz con caldo". Es una técnica de liberación controlada de almidón que crea cremosidad sin crema.',
      bloques: [
        {
          titulo: 'El sofrito',
          texto:
            'Cebolla o chalota en mantequilla hasta transparentar. No dorar: el risotto italiano busca dulzor, no Maillard.',
        },
        {
          titulo: 'El tostado del arroz',
          texto:
            'El arroz se tuesta 2 minutos en la grasa antes de agregar líquido. Esto sella los granos por fuera y evita que se rompan.',
        },
        {
          titulo: 'El vino blanco',
          texto:
            'Un chorro de vino blanco seco se evapora parcialmente. Da acidez y profundidad antes del caldo.',
        },
        {
          titulo: 'El mantecado final',
          texto:
            'Fuera del fuego: mantequilla fría + queso parmesano + un poco de caldo. Se llama "mantecatura". Es lo que hace cremoso el risotto.',
        },
      ],
      cierre:
        "El risotto se sirve \"all'onda\": ondulado, fluido. Si se sostiene en el plato como un pastel, está seco.",
      datoCurioso:
        'En Italia, el risotto se sirve en plato hondo y se come con tenedor. Cuchara solo para el "risotto alla milanese" tradicional.',
    },
  },
  {
    id: 'paella-valenciana',
    track: 'mundo',
    tipo: 'mundo',
    nombre: 'Paella valenciana',
    descripcion: 'Arroz seco con socarrat: la capa dorada del fondo.',
    nivelChef: 3,
    prerequisitos: ['sofrito', 'coccion-arroz'],
    recetasSugeridas: [],
    senalCorrecta:
      'Arroz suelto, capa dorada en el fondo, mariscos bien cocidos.',
    erroresComunes: [
      'Revolver el arroz',
      'Fuego bajo y no formar socarrat',
      'Exceso de caldo',
    ],
    tiempoLecturaMin: 6,
    contenido: {
      introduccion:
        'La paella es al arroz lo que la pizza napolitana a la masa: un plato con reglas estrictas y tradición defendida.',
      bloques: [
        {
          titulo: 'La paella original',
          texto:
            'Valencia: pollo, conejo, judía verde, garrofó y azafrán. Nada de mariscos. La paella de mariscos es una variación posterior.',
        },
        {
          titulo: 'El socarrat',
          texto:
            'La capa dorada del fondo. Se logra subiendo el fuego los últimos 2 minutos. Debe oírse un leve chisporroteo.',
        },
        {
          titulo: 'No se revuelve',
          texto:
            'Una vez que el caldo se agrega, el arroz se queda quieto. Revolver activa el almidón y hace el arroz pegajoso. La paella busca granos separados.',
        },
      ],
      cierre:
        'La paella no es un "arroz con cosas". Es una técnica de fuego y paciencia.',
      datoCurioso:
        'Los valencianos usan "socarrat" para medir a un buen cocinero: si no lo logra, no es paella.',
    },
  },
  {
    id: 'quiche-lorraine',
    track: 'mundo',
    tipo: 'mundo',
    nombre: 'Quiche Lorraine',
    descripcion: 'Tarta francesa de masa quebrada, huevo, crema y tocino.',
    nivelChef: 3,
    prerequisitos: ['reposteria-basica'],
    recetasSugeridas: [],
    senalCorrecta: 'Masa dorada, relleno firme al centro, no aguado.',
    erroresComunes: [
      'Horno poco caliente',
      'Exceso de crema en el relleno',
      'No prehornear la masa',
    ],
    tiempoLecturaMin: 5,
    contenido: {
      introduccion:
        'La quiche es la prueba definitiva de que sabes manejar masa y horno. Falla en cualquiera de los dos y se nota.',
      bloques: [
        {
          titulo: 'La masa quebrada',
          texto:
            'Harina + mantequilla fría + agua helada + sal. La mantequilla no debe derretirse antes de hornear. Masa fría = masa hojaldrada.',
        },
        {
          titulo: 'El prehorneado',
          texto:
            'La masa se hornea sola 15 minutos con peso (frijoles secos encima). Esto evita que se humedezca por el relleno.',
        },
        {
          titulo: 'El relleno',
          texto:
            'Huevos + crema + tocino + queso. La proporción: 2 huevos por cada 200 ml de crema. Demasiada crema = quiche aguado.',
        },
      ],
      cierre:
        'Una quiche perfecta se corta en triángulos limpios y se sirve tibia, no caliente. Caliente el relleno "hierve".',
      datoCurioso:
        'La quiche Lorraine original no tenía queso. El queso se agregó después, en la versión "quiche au fromage".',
    },
  },

  // ========== PREMIUM: SALSAS ==========
  {
    id: 'emulsion',
    track: 'salsas',
    tipo: 'tecnica',
    nombre: 'Emulsiones: mayonesa y holandesa',
    descripcion:
      'Une agua y grasa en una salsa estable. La técnica que separa al aficionado del cocinero.',
    nivelChef: 3,
    prerequisitos: ['salsa-roja'],
    recetasSugeridas: [],
    senalCorrecta: 'Salsa brillante, estable, sin separación de aceite.',
    erroresComunes: [
      'Agregar aceite demasiado rápido al principio',
      'Ingredientes a temperatura ambiente (deben estar fríos)',
      'No batir suficiente al inicio',
    ],
    tiempoLecturaMin: 7,
    contenido: {
      introduccion:
        'Una emulsión es agua y grasa viviendo en paz. Dos líquidos que se repelen, unidos por un emulsionante. Domínala y controlas la mitad de las salsas madre.',
      bloques: [
        {
          titulo: 'Qué es',
          texto:
            'Dos líquidos que no se mezclan (agua y aceite) pero que se mantienen unidos gracias a un emulsionante (yema, mostaza, lecitina).',
        },
        {
          titulo: 'La mayonesa',
          texto:
            'Yema + aceite + ácido. La yema tiene lecitina, el emulsionante natural. Secreto: empezar con gotas de aceite, no un chorro. Cuando la emulsión "prende" (se espesa), puedes agregar más rápido.',
        },
        {
          titulo: 'La holandesa',
          texto:
            'Yema + mantequilla clarificada + limón. Se hace al baño María tibio (no caliente). Más delicada que la mayonesa. La base de la salsa más famosa de la cocina francesa.',
        },
        {
          titulo: 'Si se rompe',
          texto:
            'Solución de emergencia: empieza una nueva emulsión con una cucharada de agua y yema fresca, y ve incorporando la salsa rota de a poco.',
        },
      ],
      cierre:
        'La emulsión es química pura en tu cocina. Cuando la dominas, puedes hacer cualquier salsa cremosa sin crema.',
      datoCurioso:
        'La mayonesa comercial usa mostaza como emulsionante extra para ser estable a temperatura ambiente.',
    },
  },

  // ========== PREMIUM: MUNDO (técnicas) ==========
  {
    id: 'fondo-pollo',
    track: 'mundo',
    tipo: 'tecnica',
    nombre: 'Fondos madre: pollo, res y verduras',
    descripcion:
      'La base invisible de la cocina francesa. Un buen fondo mejora cualquier salsa, sopa o guiso.',
    nivelChef: 3,
    prerequisitos: ['sofrito', 'coccion-proteina'],
    recetasSugeridas: [],
    senalCorrecta:
      'Fondo dorado, aromático, sin grasa flotante, gelatina al enfriar.',
    erroresComunes: [
      'Hervir en lugar de simmer',
      'No dorar los huesos',
      'No espumar las impurezas',
    ],
    tiempoLecturaMin: 7,
    contenido: {
      introduccion:
        'Un fondo es a la cocina lo que los cimientos a una casa. No se ve, pero todo depende de él.',
      bloques: [
        {
          titulo: 'Los tres componentes',
          texto:
            'Huesos (sabor y cuerpo) + mirepoix (aroma: cebolla, zanahoria, apio) + agua (vehículo). Simple pero profundo.',
        },
        {
          titulo: 'Dorar primero',
          texto:
            'Los huesos se doran en horno o sartén antes de hervir. Esto desarrolla Maillard y da el color característico al fondo.',
        },
        {
          titulo: 'Simmer, no boil',
          texto:
            'Un hervor violento emulsiona la grasa y enturbia el fondo. Un simmer suave (burbujas apenas) mantiene claridad y sabor.',
        },
        {
          titulo: 'La reducción',
          texto:
            'Un fondo reducido a la mitad concentra sabores. La gelatina se vuelve cuerpo. Esta es la base de las salsas madre.',
        },
      ],
      cierre:
        'Con un buen fondo de pollo congelado en cubos, tienes media cocina resuelta. Cualquier guiso se vuelve "restaurante".',
      datoCurioso:
        'Los chefs franceses llaman "fond" (fondo) a estas preparaciones porque son la base invisible de todo.',
    },
  },
  {
    id: 'pasta-fresca',
    track: 'mundo',
    tipo: 'mundo',
    nombre: 'Pasta fresca casera',
    descripcion:
      'Harina, huevo, sal. Tres ingredientes que se convierten en algo muy distinto a la pasta seca.',
    nivelChef: 2,
    prerequisitos: ['reposteria-basica'],
    recetasSugeridas: [],
    senalCorrecta:
      'Masa suave, no pegajosa. Al cocer: flota y está al dente en 2-3 minutos.',
    erroresComunes: [
      'Masa demasiado húmeda',
      'No descansar la masa',
      'Cortar demasiado grueso',
    ],
    tiempoLecturaMin: 6,
    contenido: {
      introduccion:
        'La pasta fresca no es "mejor" que la seca. Es diferente. Y saber hacerla es un superpoder que dura toda la vida.',
      bloques: [
        {
          titulo: 'La masa',
          texto:
            '100 g de harina + 1 huevo + pizca de sal. Amasar 10 minutos hasta que esté suave y elástica. Si se pega, harina; si se rompe, agua.',
        },
        {
          titulo: 'El descanso',
          texto:
            '30 minutos tapada. El gluten se relaja, la masa se vuelve manejable. Este paso no se salta.',
        },
        {
          titulo: 'El corte',
          texto:
            'Máquina o rodillo. El grosor ideal: 2 mm para tagliatelle, 1 mm para ravioli. Si la ves a contraluz, se debe leer el periódico debajo.',
        },
        {
          titulo: 'La cocción',
          texto:
            '2-3 minutos en agua con sal. La pasta fresca no espera: se cocina al momento de servir.',
        },
      ],
      cierre:
        'Una pasta fresca con mantequilla y parmesano es más memorable que cualquier plato complicado. Menos ingredientes, más técnica.',
      datoCurioso:
        'En Italia, cada región tiene su pasta fresca. La forma cambia cada 100 km. La "pasta al huevo" es del norte; la pasta seca de sémola es del sur.',
    },
  },
  {
    id: 'masa-madre',
    track: 'mundo',
    tipo: 'teoria',
    nombre: 'Fermentación: masa madre y más',
    descripcion:
      'La biología invisible que transforma la harina en pan.',
    nivelChef: 3,
    prerequisitos: ['reposteria-basica'],
    tiempoLecturaMin: 8,
    contenido: {
      introduccion:
        'La masa madre es un cultivo vivo de levaduras y bacterias. Un ecosistema que tienes que alimentar como una mascota.',
      bloques: [
        {
          titulo: 'Qué es la masa madre',
          texto:
            'Harina + agua + tiempo. Las levaduras silvestres del ambiente fermentan la harina. Las bacterias lácticas le dan sabor ácido y profundidad.',
        },
        {
          titulo: 'Alimentar el cultivo',
          texto:
            'Cada 24 horas: 1 parte de masa madre + 1 de harina + 1 de agua. El cultivo se mantiene activo y saludable. Si se olvida, se puede "revivir" en 2-3 días.',
        },
        {
          titulo: 'Otros fermentos',
          texto:
            'Lacto-fermentación de verduras (chucrut, kimchi), yogur, kéfir, tepache. Todos son el mismo principio: bacterias benéficas transforman.',
        },
        {
          titulo: 'El tiempo como ingrediente',
          texto:
            'Una masa con masa madre fermenta 8-24 horas. El tiempo desarrolla sabores que la levadura comercial no puede igualar. La prisa no se puede comprar.',
        },
      ],
      cierre:
        'Cuando horneas con masa madre, no solo cocinas: crías un ecosistema. Es la técnica más antigua de la humanidad.',
      datoCurioso:
        'Hay masas madre documentadas con más de 100 años en uso continuo, como la de la panadería Boudin de San Francisco, activa desde 1849.',
    },
  },

  // ========== PREMIUM: MUNDO HISTORIA ==========
  {
    id: 'historia-cocina-francesa',
    track: 'mundo',
    tipo: 'historia',
    nombre: 'La cocina francesa y su legado',
    descripcion:
      'De las mesas medievales a la nouvelle cuisine: cómo Francia definió la alta cocina.',
    nivelChef: 2,
    prerequisitos: [],
    tiempoLecturaMin: 6,
    contenido: {
      introduccion:
        'Casi toda la "alta cocina" moderna desciende de la cocina francesa. Entender su historia es entender la cocina occidental.',
      bloques: [
        {
          titulo: 'La codificación',
          texto:
            'En el siglo XVII, La Varenne escribió el primer libro de cocina francesa moderna. Empezó a codificar técnicas que antes eran orales.',
        },
        {
          titulo: 'Escoffier',
          texto:
            'Auguste Escoffier (1846-1935) sistematizó la cocina profesional: brigadas, estaciones, salsas madre. Su sistema sigue vigente en cocinas profesionales hoy.',
        },
        {
          titulo: 'La nouvelle cuisine',
          texto:
            'En los años 70, chefs como Bocuse y Guérard rechazaron la pesadez de Escoffier: menos mantequilla, más producto, platos visuales.',
        },
        {
          titulo: 'El legado',
          texto:
            'Las salsas madre, las brigadas de cocina, la nomenclatura profesional: todo viene de Francia. Cualquier chef profesional habla francés sin saberlo.',
        },
      ],
      cierre:
        'Cuando lees un menú con "julienne", "brunoise" o "mirepoix", estás hablando francés desde el siglo XVII.',
      datoCurioso:
        'La Guía Michelin nació en 1900 como una guía gratuita para conductores: listaba restaurantes y hoteles donde comer y dormir.',
    },
  },

  // ========== PREMIUM: AVANZADO ==========
  {
    id: 'sous-vide',
    track: 'avanzado',
    tipo: 'tecnica',
    nombre: 'Cocción al vacío (sous-vide)',
    descripcion:
      'Cocción de precisión: temperatura exacta, tiempo largo, resultado perfecto.',
    nivelChef: 4,
    prerequisitos: ['coccion-proteina', 'temperaturas-carne'],
    recetasSugeridas: [],
    senalCorrecta:
      'Carne jugosa hasta el borde, corte parejo, sin zona gris.',
    erroresComunes: [
      'No sellar antes o después',
      'Bolsas con aire',
      'Temperatura incorrecta',
    ],
    tiempoLecturaMin: 7,
    contenido: {
      introduccion:
        'El sous-vide elimina la variable del tiempo. La carne se cocina a la temperatura final exacta durante horas, sin sobrecocerse nunca.',
      bloques: [
        {
          titulo: 'Qué es',
          texto:
            'Sellar la carne en bolsa al vacío y cocerla en agua a temperatura controlada durante horas. La temperatura del agua = temperatura final de la carne.',
        },
        {
          titulo: 'Temperaturas exactas',
          texto:
            'Res término medio: 56 °C. Pollo: 63 °C (pasteurizado a 40 minutos). Cerdo: 62 °C. La carne nunca sobrepasa su punto.',
        },
        {
          titulo: 'El sellado final',
          texto:
            'Después de horas en bolsa, la superficie está pálida. Sellado final en sartén muy caliente por 30 segundos por lado. Esto reemplaza el Maillard.',
        },
        {
          titulo: 'Por qué funciona',
          texto:
            'Al no haber sobrecalentamiento, las proteínas se contraen de manera uniforme. No hay gradiente: la carne está cocida igual en el centro que en el borde.',
        },
      ],
      cierre:
        'El sous-vide no mejora un mal ingrediente. Pero lleva un buen ingrediente a la perfección. Es la técnica del chef profesional.',
      datoCurioso:
        'Técnica desarrollada en Francia en los años 70 por Georges Pralus para el restaurante Troisgros.',
    },
  },
  {
    id: 'coccion-hierro',
    track: 'avanzado',
    tipo: 'tecnica',
    nombre: 'Hierro fundido: el sartén perfecto',
    descripcion:
      'Retiene calor, se vuelve antiadherente con uso, dura generaciones.',
    nivelChef: 3,
    prerequisitos: ['coccion-proteina'],
    recetasSugeridas: [],
    senalCorrecta: 'Sellado parejo, carne dorada, sartén que no se pega.',
    erroresComunes: [
      'Lavar con jabón',
      'No secar bien',
      'Calentar demasiado rápido',
    ],
    tiempoLecturaMin: 6,
    contenido: {
      introduccion:
        'El hierro fundido es el sartén más antiguo y el más usado por chefs. Entenderlo es dominar el fuego.',
      bloques: [
        {
          titulo: 'Por qué funciona',
          texto:
            'El hierro tiene masa térmica: retiene calor y lo distribuye de forma pareja. No pierde temperatura cuando agregas carne.',
        },
        {
          titulo: 'El curado',
          texto:
            'El hierro se "cura" con capas de aceite polimerizado. Esas capas forman una superficie antiadherente natural que mejora con el uso.',
        },
        {
          titulo: 'Cuidados',
          texto:
            'No jabón. Agua caliente + cepillo. Secar en fuego. Una capa fina de aceite al guardar. Si se oxida, se re-cura fácilmente.',
        },
        {
          titulo: 'Cuándo usarlo',
          texto:
            'Sellados, ahumados en sartén, panes, pizzas. No para salsas ácidas (desgastan el curado) ni para hervir.',
        },
      ],
      cierre:
        'Un buen sartén de hierro es una inversión de por vida. El de tu abuela aún sirve. El que compres hoy servirá a tus nietos.',
      datoCurioso:
        'El sartén de hierro fundido más viejo que se conserva tiene más de 100 años y sigue en uso diario.',
    },
  },
  // ========== NUEVAS PREMIUM: SALSAS (3) ==========

{
  id: 'mole-negro',
  track: 'salsas',
  tipo: 'tecnica',
  nombre: 'Mole negro oaxaqueño',
  descripcion: 'El rey de los moles: 30+ ingredientes, 2 días, sabor profundo.',
  nivelChef: 4,
  prerequisitos: ['mole', 'rehidratar-chiles'],
  recetasSugeridas: [],
  senalCorrecta: 'Color casi negro, textura espesa, aroma a chocolate y chile tostado, brillo superficial.',
  erroresComunes: [
    'Quemar los chiles en el comal',
    'Poco tiempo de fritura de la pasta',
    'Agregar chocolate antes de tiempo',
  ],
  tiempoLecturaMin: 8,
  contenido: {
    introduccion:
      'El mole negro es el plato más complejo de la cocina mexicana. No es una receta: es un proyecto de dos días. Y por eso sabe como sabe.',
    bloques: [
      {
        titulo: 'Los 5 pilares',
        texto:
          'Chiles (ancho, mulato, pasilla, chilhuacle negro), especias (canela, clavo, pimienta, jengibre, comino), semillas (ajonjolí, almendra, cacahuate), chocolate amargo y tomate verde. Cada uno se tuesta por separado y se muele en metate o molino.',
      },
      {
        titulo: 'El tueste escalonado',
        texto:
          'Los chiles se tuestan 30 segundos por lado en comal caliente. Las especias 20 segundos. Las semillas hasta que empiezan a "brincar". El chocolate no se tuesta. Cada cosa tiene su tiempo: pasarse 10 segundos significa amargor irreversible.',
      },
      {
        titulo: 'La fritura: 45 minutos',
        texto:
          'La pasta licuada se fríe en manteca de cerdo a fuego medio durante 45 minutos, revolviendo constantemente. Este paso es donde nace el mole: la pasta se vuelve oscura, espesa, aromática. No se puede acelerar.',
      },
      {
        titulo: 'El reposo de un día',
        texto:
          'El mole se hace en un día y se sirve al siguiente. El reposo permite que los sabores se integren. Recalentado al día siguiente, el mole está mejor que el día que se hizo.',
      },
    ],
    cierre:
      'El mole negro no se hace en una tarde. Y ese es exactamente el punto: en un mundo de atajos, el mole pide tiempo y presencia.',
    datoCurioso:
      'En Oaxaca existen 7 moles "clásicos": negro, coloradito, rojo, amarillo, chichilo, manchamanteles y verde. Cada uno tiene su temporada y su plato.',
  },
},

{
  id: 'pipian-verde',
  track: 'salsas',
  tipo: 'tecnica',
  nombre: 'Pipian verde con pepitas',
  descripcion: 'Salsa de semillas de calabaza tostadas: espesa, verde, ancestral.',
  nivelChef: 3,
  prerequisitos: ['mole-historia', 'rehidratar-chiles'],
  recetasSugeridas: [],
  senalCorrecta: 'Color verde brillante, textura espesa, sabor a pepita tostada, no a chile.',
  erroresComunes: [
    'Tostar de más las pepitas (amargan)',
    'Licuar con agua de más (queda aguado)',
    'No colar (queda con cáscara)',
  ],
  tiempoLecturaMin: 6,
  contenido: {
    introduccion:
      'El pipian es la prueba de que la cocina mexicana prehispánica ya era alta cocina. Semillas de calabaza tostadas, chile verde, tomate verde. Nada más. Y nada menos.',
    bloques: [
      {
        titulo: 'Las pepitas',
        texto:
          'Semillas de calabaza tostadas en comal hasta que empiezan a "brincar" (2-3 minutos). Molidas en metate o procesador. La clave: tostarlas justo, no de más. Pasarse = amargor. Quedarse = falta de sabor.',
      },
      {
        titulo: 'El verde',
        texto:
          'Chile poblano asado + tomate verde + cilantro. Se licua todo con las pepitas molidas. La textura debe ser espesa, como atole. Si está líquido, queda "caldo de pipian", no pipian.',
      },
      {
        titulo: 'La fritura',
        texto:
          'La salsa se fríe en manteca o aceite 15 minutos. Se vuelve más oscura, más espesa, más intensa. Es el paso que convierte "salsa de semillas" en "pipian".',
      },
    ],
    cierre:
      'El pipian es la sofisticación de la cocina prehispánica. Sin crema, sin queso, sin tomate rojo. Solo tres ingredientes y una técnica perfecta.',
    datoCurioso:
      'El pipian verde se sirve tradicionalmente con pollo o con tamales de hoja de plátano. En Oaxaca se le llama "pipian de pepita" y se usa también para tamales.',
  },
},

{
  id: 'adobo',
  track: 'salsas',
  tipo: 'tecnica',
  nombre: 'Adobo: marinada universal mexicana',
  descripcion: 'Chiles secos + vinagre + especias. La base de la carne para tacos, tortas y guisos.',
  nivelChef: 2,
  prerequisitos: ['rehidratar-chiles'],
  recetasSugeridas: [],
  senalCorrecta: 'Carne bien cubierta, color rojo oscuro, sabor a chile no a vinagre, textura tierna tras marinar.',
  erroresComunes: [
    'Exceso de vinagre (amarga)',
    'Marinar poco tiempo (no penetra)',
    'No colar (queda con cáscaras)',
  ],
  tiempoLecturaMin: 5,
  contenido: {
    introduccion:
      'El adobo es lo que convierte una carne genérica en "carne de taco". Chiles secos rehidratados, vinagre, especias. Cuatro ingredientes que transforman.',
    bloques: [
      {
        titulo: 'Los chiles',
        texto:
          'Guajillo (dulce, color) + ancho (profundidad, sabor) + chile de árbol (picante). Rehidratados en agua caliente 20 minutos. Licuados con ajo, cebolla, orégano, comino, pimienta.',
      },
      {
        titulo: 'El vinagre',
        texto:
          'Vinagre de manzana, 1/4 taza por cada 500 ml de salsa. El vinagre es lo que hace que el adobo sea adobo (del latín "adobar" = sazonar). Sin vinagre es salsa; con vinagre es adobo.',
      },
      {
        titulo: 'El marinado',
        texto:
          'Carne en adobo mínimo 4 horas, idealmente toda la noche. El adobo penetra y suaviza. Cerdo para tacos al pastor: 8-12 horas. Res para adobada: 4-6 horas. Pollo: 2-4 horas.',
      },
    ],
    cierre:
      'El adobo es el puente entre la salsa y la carne. Domínalo y puedes hacer tacos de lo que sea.',
    datoCurioso:
      'El "adobo" mexicano es distinto al filipino (que es un guiso) y al español (que es vinagre con especias). En México, el adobo es una marinada que se usa para cocinar.',
  },
},

// ========== NUEVAS PREMIUM: MUNDO (7) ==========

{
  id: 'pizza-napolitana',
  track: 'mundo',
  tipo: 'mundo',
  nombre: 'Pizza napolitana',
  descripcion: 'La pizza original: masa hidratada, fermentación larga, horno muy caliente.',
  nivelChef: 4,
  prerequisitos: ['masa-madre'],
  recetasSugeridas: [],
  senalCorrecta: 'Borde inflado ("cornicione"), base crujiente, centro flexible, manchas de leopardo.',
  erroresComunes: [
    'Masa con poca hidratación',
    'Horno no suficientemente caliente',
    'Exceso de ingredientes',
  ],
  tiempoLecturaMin: 8,
  contenido: {
    introduccion:
      'La pizza napolitana es la reina de la cocina italiana. No es "pizza con cosas encima": es masa, fuego y técnica. Y tiene reglas estrictas, defendidas por la AVPN (Associazione Verace Pizza Napoletana).',
    bloques: [
      {
        titulo: 'La masa: 60% hidratación',
        texto:
          'Harina 00 (W 260-320), agua al 60-65%, sal marina, levadura mínima. Fermentación 24-48 horas en frío. La masa debe ser elástica, lisa, fácil de estirar con las manos. Nunca rodillo.',
      },
      {
        titulo: 'El estirado a mano',
        texto:
          'Se estira con las yemas de los dedos, desde el centro hacia afuera, dejando 1-2 cm de borde sin tocar. El borde es lo que se infla y forma el "cornicione". El rodillo aplasta el aire y mata la pizza.',
      },
      {
        titulo: 'El horno: 485°C',
        texto:
          'Horno de leña a 485°C, o piedra para pizza precalentada 1 hora. La pizza se hornea en 60-90 segundos. A esa temperatura, la masa se infla, se dora, y los ingredientes se cocinan sin secarse.',
      },
      {
        titulo: 'Los ingredientes: solo 4',
        texto:
          'Tomate San Marzano (crudo, no cocido), mozzarella fior di latte (o búfala), albahaca fresca, aceite de oliva. Nada más. La pizza napolitana no lleva orégano, ni pollo, ni piña.',
      },
    ],
    cierre:
      'La pizza napolitana es simple pero implacable. Cada paso mal hecho se nota. Y cada paso bien hecho se disfruta.',
    datoCurioso:
      'La AVPN certifica pizzerías en todo el mundo que cumplen las reglas. Solo hay ~800 certificadas globalmente, y la primera fuera de Italia fue en Japón (1995).',
  },
},

{
  id: 'cacio-e-pepe',
  track: 'mundo',
  tipo: 'mundo',
  nombre: 'Cacio e pepe',
  descripcion: 'Pasta romana con solo queso y pimienta: la técnica de la emulsión perfecta.',
  nivelChef: 3,
  prerequisitos: ['pasta-fresca', 'emulsion'],
  recetasSugeridas: [],
  senalCorrecta: 'Salsa cremosa y brillante, sin grumos, pimienta recién molida, pasta al dente.',
  erroresComunes: [
    'Queso a temperatura ambiente (se pega)',
    'Agua demasiado caliente (cuaja el queso)',
    'No usar agua de cocción',
  ],
  tiempoLecturaMin: 5,
  contenido: {
    introduccion:
      'Cacio e pepe es la prueba definitiva de que la cocina italiana es minimalismo extremo. Solo pasta, queso pecorino y pimienta. Y sin embargo, la mayoría la hace mal.',
    bloques: [
      {
        titulo: 'La emulsión: el todo',
        texto:
          'El agua de cocción contiene almidón. Al mezclarla con el queso rallado y la pimienta, se forma una emulsión (agua + grasa + almidón). Esta es la salsa. No hay crema, no hay mantequilla: solo agua, queso y técnica.',
      },
      {
        titulo: 'La temperatura correcta',
        texto:
          'El queso no debe tocar calor directo. Se mezcla en un bol fuera del fuego, con la pasta caliente pero no hirviendo. Si el bol está muy caliente, el queso se pega y forma grumos. Si está muy frío, no emulsiona.',
      },
      {
        titulo: 'La pimienta',
        texto:
          'Pimienta negra recién molida, tostada en seco en la sartén 1 minuto. Esto intensifica su aroma. Se agrega a la pasta con el queso. La cantidad: mucha. Es una pasta de pimienta, no de queso.',
      },
    ],
    cierre:
      'Cacio e pepe no es "pasta con queso". Es una emulsión de queso, agua de cocción y pimienta. Domínala y entiendes la mitad de la cocina italiana.',
    datoCurioso:
      'Cacio en italiano significa queso (del latín "caseus"). Pepe significa pimienta. "Cacio e pepe" = "queso y pimienta". Simple como el nombre.',
  },
},

{
  id: 'ramen-base',
  track: 'mundo',
  tipo: 'mundo',
  nombre: 'Ramen: caldo, tare y fideos',
  descripcion: 'El bowl japonés por excelencia: tres componentes, infinitas variaciones.',
  nivelChef: 4,
  prerequisitos: ['fondo-pollo'],
  recetasSugeridas: [],
  senalCorrecta: 'Caldo claro o cremoso, fideos al dente, huevo marinado, cerdo tierno.',
  erroresComunes: [
    'Hervir el caldo a fuego alto (enturbia)',
    'Poco tiempo de cocción del caldo',
    'Fideos sobrecocidos',
  ],
  tiempoLecturaMin: 8,
  contenido: {
    introduccion:
      'El ramen es a Japón lo que la pizza a Italia. Un bowl que parece simple pero esconde tres técnicas: caldo, tare y fideos. Cada uno tiene su maestría.',
    bloques: [
      {
        titulo: 'El caldo (broth)',
        texto:
          'Tonkotsu (cerdo): huesos de cerdo hervidos 12-18 horas a hervor fuerte (queda cremoso, blanco). Shoyu (pollo y cerdo): 6-8 horas a simmer suave (queda claro, dorado). Miso: caldo de pollo + miso al final. El caldo es el 70% del ramen.',
      },
      {
        titulo: 'El tare (sazonador)',
        texto:
          'El tare es el concentrado de sabor que se pone en el fondo del bowl antes de agregar el caldo. Shoyu tare (salsa de soya + mirin + sake), miso tare (miso + mirin), shio tare (sal + kombu). 2-3 cucharadas por bowl.',
      },
      {
        titulo: 'Los fideos',
        texto:
          'Fideos de ramen: alcalinos (kansui), elásticos, color amarillo. Se cocen 60-90 segundos en agua hirviendo. Se escurren bien y se sirven inmediatamente. Si se pasan, se ablandan y arruinan el bowl.',
      },
      {
        titulo: 'Los toppings',
        texto:
          'Chashu (cerdo enrollado y braseado), huevo marinado (ajitama), cebollín, nori, bambú fermentado (menma), naruto (el pescadito con espiral). Cada topping tiene su técnica pero el caldo manda.',
      },
    ],
    cierre:
      'El ramen es un bowl de tiempo. 18 horas de caldo, 60 segundos de fideos, 30 segundos de montaje. Todo se sirve al momento.',
    datoCurioso:
      'El ramen llegó a Japón desde China a finales del siglo XIX. La palabra "ramen" viene del chino "lamian" (fideos estirados a mano). Hoy es el plato más japonés que existe.',
  },
},

{
  id: 'curry-base',
  track: 'mundo',
  tipo: 'mundo',
  nombre: 'Curry: base de especias tostadas',
  descripcion: 'La técnica india que transforma especias en sabor profundo.',
  nivelChef: 3,
  prerequisitos: ['sofrito'],
  recetasSugeridas: [],
  senalCorrecta: 'Salsa espesa, aroma intenso a especias, color dorado, aceite separado en la superficie.',
  erroresComunes: [
    'Agregar especias al final (no se tuestan)',
    'Fuego muy alto (se queman)',
    'Pocas especias (queda plano)',
  ],
  tiempoLecturaMin: 6,
  contenido: {
    introduccion:
      'El curry no es "una receta". Es una técnica: tostar especias en grasa para liberar sus aceites esenciales. Domina eso y puedes hacer curry de lo que sea.',
    bloques: [
      {
        titulo: 'El tadka (templado de especias)',
        texto:
          'Especias enteras (comino, mostaza, hinojo) se tuestan en ghee o aceite caliente hasta que "brincan" y sueltan aroma (30-60 segundos). Luego se agrega cebolla, ajo, jengibre. Este paso es lo que separa un curry real de uno falso.',
      },
      {
        titulo: 'El garam masala',
        texto:
          'Mezcla de especias molidas (canela, cardamomo, clavo, comino, pimienta, nuez moscada) que se agrega al final, fuera del fuego, para preservar el aroma. Si se agrega al principio, se quema. Es el "perfume" del curry.',
      },
      {
        titulo: 'La base',
        texto:
          'Cebolla dorada + ajo + jengibre + tomate + yogur. Cocciones lentas (30-45 minutos) hasta que el aceite se separa de la salsa (bhuna). Ese es el punto: cuando ves el aceite en la superficie, el curry está listo para agregar la proteína.',
      },
    ],
    cierre:
      'Un curry bien hecho se huele desde la puerta. Las especias tostadas hacen el trabajo, y el cocinero solo tiene que esperar.',
    datoCurioso:
      'La palabra "curry" viene del tamil "kari", que significa "salsa". Los británicos la popularizaron pero los indios casi no la usan: cada región tiene su nombre para cada curry.',
  },
},

{
  id: 'tortilla-espanola',
  track: 'mundo',
  tipo: 'mundo',
  nombre: 'Tortilla española',
  descripcion: 'Huevo, papa, cebolla. La técnica del "punto" perfecto.',
  nivelChef: 2,
  prerequisitos: ['coccion-huevo', 'coccion-proteina'],
  recetasSugeridas: [],
  senalCorrecta: 'Interior jugoso (no seco), exterior dorado, se sostiene al cortar.',
  erroresComunes: [
    'Papa cruda en el centro',
    'Huevo sobrecocido (queda seco)',
    'Poco aceite para confitar',
  ],
  tiempoLecturaMin: 5,
  contenido: {
    introduccion:
      'La tortilla española es simple: papa, huevo, cebolla, aceite. Y sin embargo, cada español tiene una opinión distinta sobre cómo hacerla. La clave es el "punto": el centro debe quedar jugoso.',
    bloques: [
      {
        titulo: 'La papa: confitar, no freír',
        texto:
          'La papa se corta en láminas de 3 mm y se cocina en abundante aceite a 130-140°C durante 15-20 minutos. No se dora: se confita. Debe quedar tierna, no crujiente. Si se dora, la tortilla queda seca.',
      },
      {
        titulo: 'La cebolla',
        texto:
          'Opcional pero icónica. Cebolla en juliana que se cocina junto con la papa en el mismo aceite. Se vuelve dulce, transparente. Su dulzor equilibra el huevo. La tortilla sin cebolla es válida pero distinta.',
      },
      {
        titulo: 'El punto: jugoso',
        texto:
          'Los huevos batidos se mezclan con la papa caliente (que se escurrió del aceite). Se deja reposar 10 minutos para que la papa absorba el huevo. Se cuaja en la sartén a fuego medio, 3-4 minutos por lado. El centro debe quedar ligeramente líquido. Ese es el punto.',
      },
      {
        titulo: 'El volteo',
        texto:
          'La tortilla se voltea con un plato plano. Se desliza la tortilla cocida a medio hacer del sartén al plato (con un movimiento rápido y decidido). Se voltea el plato sobre el sartén. Se cocina 2-3 minutos más. El volteo es el momento de la verdad.',
      },
    ],
    cierre:
      'La tortilla española es minimalismo perfecto. Tres ingredientes y una técnica que se aprende en años.',
    datoCurioso:
      'La tortilla española no lleva cebolla según la receta "oficial" antigua. La versión con cebolla es más popular hoy, pero los puristas la consideran una variante.',
  },
},

{
  id: 'ratatouille',
  track: 'mundo',
  tipo: 'mundo',
  nombre: 'Ratatouille: cada verdura por separado',
  descripcion: 'El guiso provenzal que se hace cocinando cada verdura individualmente.',
  nivelChef: 2,
  prerequisitos: ['sofrito'],
  recetasSugeridas: [],
  senalCorrecta: 'Verduras tiernas pero no deshechas, sabores individuales distinguibles, aceite de oliva generoso.',
  erroresComunes: [
    'Cocinar todo junto (se vuelve puré)',
    'Poco aceite (queda seco)',
    'Fuego alto (se quema)',
  ],
  tiempoLecturaMin: 5,
  contenido: {
    introduccion:
      'El ratatouille no es "verduras guisadas". Es "verduras guisadas cada una por separado y luego juntas". Ese detalle lo cambia todo.',
    bloques: [
      {
        titulo: 'El orden',
        texto:
          'Berenjena (absorbe aceite, tarda), calabacín (suelta agua), pimiento (se dora), tomate (se deshace), cebolla (se dora al final). Cada uno se cocina en una sartén con aceite de oliva, a fuego medio, hasta que está tierno pero firme.',
      },
      {
        titulo: 'El encuentro',
        texto:
          'Todas las verduras cocidas se juntan en una olla, se agrega tomate triturado, hierbas provenzales (tomillo, romero, orégano), y se cocina 15 minutos a fuego bajo. Este es el "ratatouille" final: integrado pero cada verdura se distingue.',
      },
      {
        titulo: 'Tibio vs caliente',
        texto:
          'El ratatouille se sirve tibio o a temperatura ambiente. Nunca caliente. El calor destruye el aroma de las hierbas. Se hace un día antes y se sirve al siguiente: mejor todavía.',
      },
    ],
    cierre:
      'El ratatouille es la lección perfecta de que "cocinar todo junto" no es lo mismo que "cocinar cada cosa y luego unir". La diferencia es el sabor.',
    datoCurioso:
      'La película "Ratatouille" de Pixar (2007) popularizó este plato en el mundo entero. Pero la receta que el chef Remy prepara en la película es más bien una "confit byaldi", versión del chef Michel Guérard.',
  },
},

{
  id: 'tagine-pollo',
  track: 'mundo',
  tipo: 'mundo',
  nombre: 'Tagine de pollo con limón y aceitunas',
  descripcion: 'El guiso marroquí que combina dulce, salado y especias.',
  nivelChef: 3,
  prerequisitos: ['coccion-larga'],
  recetasSugeridas: [],
  senalCorrecta: 'Pollo tierno que se deshace, salsa espesa, aroma a comino y azafrán, limón confitado.',
  erroresComunes: [
    'Poco tiempo de cocción (pollo duro)',
    'Demasiada agua (queda aguado)',
    'No dorar el pollo primero',
  ],
  tiempoLecturaMin: 6,
  contenido: {
    introduccion:
      'El tagine es a Marruecos lo que el guiso a México: cocción lenta, especias, integración. La diferencia está en las especias y en el contraste dulce-salado.',
    bloques: [
      {
        titulo: 'Las especias marroquíes',
        texto:
          'Jengibre, cúrcuma, comino, canela, azafrán, pimentón. Esta mezcla es la base del sabor. Se tuesta en aceite antes de agregar el pollo. El azafrán se disuelve en agua tibia y se agrega al final.',
      },
      {
        titulo: 'El dulce-salado',
        texto:
          'Limón confitado (en salmuera, no fresco), aceitunas verdes o negras, y a veces ciruelas pasas o chabacanos. El tagine es dulce y salado a la vez. Ese contraste es la firma marroquí.',
      },
      {
        titulo: 'La cocción lenta',
        texto:
          'Pollo dorado + cebolla + ajo + especias + caldo. Se cocina a fuego bajo, tapado, 45-60 minutos. El pollo se deshace, la salsa se espesa. Se sirve con cuscús o pan marroquí.',
      },
    ],
    cierre:
      'El tagine es una lección de equilibrio: dulce y salado, especias y carne, lento y profundo. La cocina marroquí en un plato.',
    datoCurioso:
      'El tagine (el plato) se llama igual que la olla de barro cónica donde se cocina. El cono atrapa el vapor y lo devuelve a la comida, manteniendo la humedad.',
  },
},

// ========== NUEVAS PREMIUM: AVANZADO (5) ==========

{
  id: 'croissant',
  track: 'avanzado',
  tipo: 'tecnica',
  nombre: 'Croissant: la laminación',
  descripcion: 'Masa con mantequilla laminada: hojaldre, fermentación, horno. La técnica más difícil de la repostería.',
  nivelChef: 5,
  prerequisitos: ['reposteria-basica', 'masa-madre'],
  recetasSugeridas: [],
  senalCorrecta: 'Capas visibles al cortar, exterior crujiente, interior aireado, aroma a mantequilla.',
  erroresComunes: [
    'Mantequilla demasiado caliente (se mezcla con la masa)',
    'Pocos pliegues (no hay capas)',
    'Horno poco caliente (no sube)',
  ],
  tiempoLecturaMin: 10,
  contenido: {
    introduccion:
      'El croissant es el examen final de la repostería francesa. Masa de hojaldre levada, mantequilla laminada, tres días de trabajo. Cuando sale bien, es una obra de arte. Cuando sale mal, es una galleta grasosa.',
    bloques: [
      {
        titulo: 'La masa: détrempe',
        texto:
          'Harina, agua, leche, azúcar, sal, levadura. Se amasa poco (no se desarrolla gluten). Se refrigera toda la noche. La masa debe estar fría pero maleable cuando se le incorpora la mantequilla.',
      },
      {
        titulo: 'La laminación: 3 pliegues',
        texto:
          'Mantequilla fría (pero no dura) se aplana y se encierra en la masa. Se hacen 3 pliegues simples (letter fold), con 30 minutos de refrigeración entre cada uno. Cada pliegue triplica las capas: 3 pliegues = 27 capas, 6 pliegues = 729 capas. El croissant perfecto tiene entre 27 y 81 capas.',
      },
      {
        titulo: 'El formado',
        texto:
          'La masa se estira a 3 mm, se corta en triángulos isósceles (base 10 cm, altura 25 cm). Se enrolla desde la base hasta la punta. El croissant se forma con la punta hacia abajo. Se deja fermentar 2 horas a 26°C hasta que duplique.',
      },
      {
        titulo: 'El horneado: 200°C',
        texto:
          'Horno a 200°C, 15-20 minutos. El vapor de la mantequilla crea las capas. Si el horno está frío, la mantequilla se derrite antes de que la masa se expanda y el croissant queda chicloso. Si está muy caliente, se dora por fuera y queda crudo por dentro.',
      },
    ],
    cierre:
      'El croissant es la técnica más difícil de la repostería francesa. Y por eso, cuando sale bien, sabe a gloria.',
    datoCurioso:
      'El croissant nació en Austria (kipferl), no en Francia. Llegó a Francia con María Antonieta (leyenda) o con los austríacos (realidad). Los franceses lo perfeccionaron hasta convertirlo en suyo.',
  },
},

{
  id: 'brioche',
  track: 'avanzado',
  tipo: 'tecnica',
  nombre: 'Brioche: masa enriquecida',
  descripcion: 'Masa con mantequilla y huevo: tierna, dorada, ligeramente dulce.',
  nivelChef: 3,
  prerequisitos: ['reposteria-basica'],
  recetasSugeridas: [],
  senalCorrecta: 'Miga tierna, exterior dorado, aroma a mantequilla, se deshace en la boca.',
  erroresComunes: [
    'Mantequilla demasiado caliente (mata la levadura)',
    'Poco amasado (no desarrolla gluten)',
    'Horno poco caliente (no dora)',
  ],
  tiempoLecturaMin: 6,
  contenido: {
    introduccion:
      'La brioche es la masa enriquecida más famosa de Francia. Mantequilla, huevo, azúcar, levadura. El resultado: una masa tierna, ligeramente dulce, que se deshace en la boca.',
    bloques: [
      {
        titulo: 'La proporción',
        texto:
          'Harina 500 g, huevo 6, mantequilla 250 g, azúcar 50 g, levadura 10 g, sal 10 g. La mantequilla es el 50% del peso de la harina. Eso es lo que la hace rica y tierna. Menos mantequilla = bollo; más mantequilla = pasta de hojaldre.',
      },
      {
        titulo: 'El amasado',
        texto:
          'La mantequilla se incorpora en cubos, uno por uno, después de que la masa esté desarrollada (prueba de la membrana). Amasado 15-20 minutos en amasadora. La masa debe ser lisa, elástica, brillante.',
      },
      {
        titulo: 'La fermentación',
        texto:
          '2 horas a temperatura ambiente + 12-24 horas en refrigeración. La fermentación lenta desarrolla sabor. La masa se vuelve firme y manejable. Se forman bolas (brioches à tête) o trenzas.',
      },
      {
        titulo: 'El horneado',
        texto:
          'Horno a 180°C, 20-25 minutos. Se pinta con huevo batido antes de hornear. La superficie se dora, la miga se cocina. La brioche debe sonar "hueca" al golpearla.',
      },
    ],
    cierre:
      'La brioche es la masa perfecta para desayunar, para tostadas, para hamburguesas. Y para entender la repostería francesa.',
    datoCurioso:
      'La brioche à tête tiene una "cabeza" (bola pequeña arriba). Se dice que es la forma tradicional de París. La brioche de Nanterre (sin cabeza) es la versión de los suburbios.',
  },
},

{
  id: 'charcuteria-basica',
  track: 'avanzado',
  tipo: 'tecnica',
  nombre: 'Charcutería: chorizo y cecina caseros',
  descripcion: 'Curado de carne con sal, especias y tiempo. Sin conservadores.',
  nivelChef: 4,
  prerequisitos: ['coccion-proteina'],
  recetasSugeridas: [],
  senalCorrecta: 'Color firme, olor a especias (no a podrido), textura firme, sabor equilibrado.',
  erroresComunes: [
    'Poca sal (no cura)',
    'Humedad (mohos)',
    'Temperatura incorrecta (bacterias)',
  ],
  tiempoLecturaMin: 8,
  contenido: {
    introduccion:
      'La charcutería es la técnica más antigua de conservación: sal, especias, tiempo. Antes de la refrigeración, la carne se conservaba así. Hoy es un arte culinario.',
    bloques: [
      {
        titulo: 'Los principios: sal, cura, tiempo',
        texto:
          'La sal deshidrata la carne y crea un ambiente hostil para bacterias. El "cura" (sal de cura #2: sal + nitrito de sodio) previene el botulismo. El tiempo (semanas o meses) desarrolla sabor. Los 3 son obligatorios.',
      },
      {
        titulo: 'El chorizo mexicano',
        texto:
          'Carne de cerdo molida + vinagre + chiles (guajillo, ancho) + especias (orégano, comino, pimienta) + sal de cura. Se mezcla, se embute en tripa natural, se cuelga en lugar fresco y seco 3-7 días. Listo para cocinar.',
      },
      {
        titulo: 'La cecina',
        texto:
          'Carne de res (o venado) en láminas finas, salada, secada al sol. En México, la cecina de Yecapixtla (Morelos) es famosa. Sal, sol, tiempo. Nada más. Se come así o ligeramente asada.',
      },
      {
        titulo: 'La seguridad',
        texto:
          'Temperatura de curado: 12-15°C, humedad 60-70%. Sin esto, los mohos crecen y la carne se echa a perder. Un lugar fresco y seco (sótano, refrigerador en "crisper") es indispensable. Si no tienes, no hagas charcutería.',
      },
    ],
    cierre:
      'La charcutería es la cocina del tiempo. Sal, especias y semanas de paciencia. Cuando funciona, es magia.',
    datoCurioso:
      'La cecina de Yecapixtla tiene denominación de origen desde 2010. Se hace con carne de res, sal y sol. Nada más.',
  },
},

{
  id: 'fermentacion-lactea',
  track: 'avanzado',
  tipo: 'tecnica',
  nombre: 'Fermentación láctica: kimchi y chucrut',
  descripcion: 'Bacterias benéficas que transforman verduras en alimentos probióticos.',
  nivelChef: 3,
  prerequisitos: ['masa-madre'],
  recetasSugeridas: [],
  senalCorrecta: 'Olor ácido (no podrido), textura crujiente, líquido salado, sin moho.',
  erroresComunes: [
    'Poca sal (bacterias malas)',
    'Verduras fuera del líquido (mohos)',
    'Temperatura alta (se echa a perder)',
  ],
  tiempoLecturaMin: 6,
  contenido: {
    introduccion:
      'La fermentación láctica es la técnica más antigua de conservación: bacterias benéficas transforman los azúcares de las verduras en ácido láctico. El resultado: conservas probióticas, ácidas y deliciosas.',
    bloques: [
      {
        titulo: 'El principio: sal + tiempo + anaerobiosis',
        texto:
          'Sal al 2-3% del peso de la verdura. La sal mata las bacterias malas y permite que las buenas (Lactobacillus) prosperen. Sin oxígeno (verduras sumergidas en su propio líquido), las bacterias malas no pueden crecer. El tiempo (1-4 semanas) desarrolla el sabor.',
      },
      {
        titulo: 'El chucrut (alemán)',
        texto:
          'Col en juliana + sal 2% + un toque de semillas de eneldo. Se masajea para que suelte agua. Se compacta en frasco, se sumerge en su líquido. Fermentación 2-4 semanas a temperatura ambiente. Luego al refri.',
      },
      {
        titulo: 'El kimchi (coreano)',
        texto:
          'Col napa + rábano + zanahoria + cebollín + pasta de chile gochugaru + ajo + jengibre + sal. Se deja fermentar 1-2 días a temperatura ambiente, luego 2 semanas en refri. El kimchi es más rápido y más picante que el chucrut.',
      },
    ],
    cierre:
      'La fermentación láctica es la técnica más antigua de la humanidad. Y la más saludable. Cuando la dominas, tienes probióticos caseros para siempre.',
    datoCurioso:
      'El kimchi es tan importante en Corea que existe un "museo del kimchi" en Seúl. Y la palabra "kimchi" aparece en textos coreanos del siglo XII.',
  },
},

{
  id: 'curado-pescado',
  track: 'avanzado',
  tipo: 'tecnica',
  nombre: 'Curado de pescado: ceviche, gravlax, bacalao',
  descripcion: 'Sal, ácido, tiempo. Tres técnicas para transformar pescado crudo.',
  nivelChef: 3,
  prerequisitos: ['coccion-proteina', 'salsa-verde'],
  recetasSugeridas: [],
  senalCorrecta: 'Pescado firme, color opaco, sabor limpio, sin olor a pescado crudo.',
  erroresComunes: [
    'Pescado no fresco (riesgo)',
    'Exceso de ácido (sobrecocina)',
    'Poco tiempo (queda crudo)',
  ],
  tiempoLecturaMin: 6,
  contenido: {
    introduccion:
      'El curado de pescado es la técnica de transformar pescado crudo con sal, ácido y tiempo. Ceviche, gravlax, bacalao. Tres técnicas, un principio: deshidratar, acidificar, esperar.',
    bloques: [
      {
        titulo: 'El ceviche (México-Perú)',
        texto:
          'Pescado blanco (corvina, mero, huachinango) en cubos + jugo de limón + chile + cebolla + cilantro. El limón "cocina" la proteína (la desnaturaliza). 15-30 minutos. Más tiempo = pescado sobrecocido y textura gomosa.',
      },
      {
        titulo: 'El gravlax (Escandinavia)',
        texto:
          'Salmón crudo curado con sal, azúcar y eneldo, 24-48 horas en refrigeración. El azúcar equilibra la sal. El eneldo da aroma. Se sirve en láminas finas con salsa de mostaza y eneldo.',
      },
      {
        titulo: 'El bacalao (España-Portugal)',
        texto:
          'Bacalao salado y secado, curado por semanas. Se desala en agua 24-48 horas (cambiando el agua). Luego se cocina. El bacalao salado es la técnica de conservación de pescado más antigua de Europa.',
      },
      {
        titulo: 'La seguridad',
        texto:
          'El pescado para ceviche debe ser fresco o congelado a -20°C por 7 días (para matar parásitos). Si no puedes garantizar esto, no hagas ceviche. La seguridad es primero.',
      },
    ],
    cierre:
      'El curado de pescado es la técnica más antigua de conservación marina. Sal, ácido, tiempo. Y un pescado fresco que se respeta.',
    datoCurioso:
      'El ceviche peruano fue declarado Patrimonio Cultural de la Nación en 2004. Y el "Día del Ceviche" se celebra el 28 de junio en Perú.',
  },
},
];

export const LECCIONES: Leccion[] = [...LECCIONES_MIGRADAS, ...LECCIONES_NUEVAS];

// ============ QUERIES ============

export function obtenerLeccion(id: string): Leccion | undefined {
  return LECCIONES.find((l) => l.id === id);
}

export function obtenerTrack(id: TrackId): Track | undefined {
  return TRACKS.find((t) => t.id === id);
}

export function leccionesPorTrack(track: TrackId): Leccion[] {
  return LECCIONES.filter((l) => l.track === track);
}

export function leccionesPorTrackOrdenadas(track: TrackId): Leccion[] {
  return [...leccionesPorTrack(track)].sort((a, b) => a.nivelChef - b.nivelChef);
}

// ============ ESTADO ============

export function calcularEstadoLeccion(
  id: string,
  aprendidas: string[],
  enProgreso: Record<string, number>,
  isPremium: boolean = false,
): EstadoLeccion {
  const leccion = obtenerLeccion(id);
  if (!leccion) return 'bloqueada';

  if (esLeccionPremium(leccion) && !isPremium) return 'premium';

  if (aprendidas.includes(id)) return 'dominada';
  if ((enProgreso[id] ?? 0) > 0) return 'en-progreso';

  const prereqOk = leccion.prerequisitos.every((p) => aprendidas.includes(p));
  return prereqOk ? 'nueva' : 'bloqueada';
}

export function calcularProgresoTrack(
  track: TrackId,
  aprendidas: string[],
): { dominadas: number; total: number; porcentaje: number } {
  const lecciones = leccionesPorTrack(track);
  const dominadas = lecciones.filter((l) => aprendidas.includes(l.id)).length;
  const total = lecciones.length;
  return {
    dominadas,
    total,
    porcentaje: total > 0 ? Math.round((dominadas / total) * 100) : 0,
  };
}

export type ProgresoGlobal = {
  dominadas: number;
  total: number;
  porcentaje: number;
  dominadasFree: number;
  totalFree: number;
  dominadasPremium: number;
  totalPremium: number;
  premiumBloqueadas: number;
};

export function calcularProgresoGlobal(
  aprendidas: string[],
  isPremium: boolean,
): ProgresoGlobal {
  const free = LECCIONES.filter((l) => !esLeccionPremium(l));
  const premium = LECCIONES.filter((l) => esLeccionPremium(l));

  const dominadasFree = free.filter((l) => aprendidas.includes(l.id)).length;
  const dominadasPremium = premium.filter((l) => aprendidas.includes(l.id)).length;

  const totalVisible = isPremium ? LECCIONES.length : free.length;
  const dominadas = dominadasFree + dominadasPremium;

  return {
    dominadas,
    total: totalVisible,
    porcentaje:
      totalVisible > 0 ? Math.round((dominadas / totalVisible) * 100) : 0,
    dominadasFree,
    totalFree: free.length,
    dominadasPremium,
    totalPremium: premium.length,
    premiumBloqueadas: isPremium ? 0 : premium.length,
  };
}

// ============ SIGUIENTE LECCIÓN ============

export function calcularSiguienteLeccion(
  aprendidas: string[],
  enProgreso: Record<string, number>,
  isPremium: boolean = false,
): Leccion | null {
  const disponibles = LECCIONES.filter(
    (l) =>
      !aprendidas.includes(l.id) &&
      l.prerequisitos.every((p) => aprendidas.includes(p)),
  );

  const enProgresoLeccion = disponibles.find(
    (l) => (enProgreso[l.id] ?? 0) > 0,
  );
  if (enProgresoLeccion) {
    if (!esLeccionPremium(enProgresoLeccion) || isPremium) {
      return enProgresoLeccion;
    }
  }

  const accesibles = isPremium
    ? disponibles
    : disponibles.filter((l) => !esLeccionPremium(l));

  const ordenadas = [...accesibles].sort((a, b) => a.nivelChef - b.nivelChef);
  return ordenadas[0] ?? null;
}

export function getUpsellPremium(aprendidas: string[]): Leccion[] {
  return LECCIONES.filter(
    (l) => esLeccionPremium(l) && !aprendidas.includes(l.id),
  ).slice(0, 3);
}