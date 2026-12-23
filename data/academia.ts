// data/academia.ts
import { TECNICAS } from '@/data/tecnicas';

export type TipoLeccion = 'tecnica' | 'corte' | 'historia' | 'teoria' | 'mundo';
export type TrackId = 'mexico' | 'fundamentos' | 'salsas' | 'mundo' | 'avanzado';
export type EstadoLeccion = 'dominada' | 'en-progreso' | 'nueva' | 'bloqueada';

export type BloqueContenido = {
  titulo: string;
  texto: string;
};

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

// ✅ Fundamentos primero (es el punto de entrada natural)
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
    descripcion: 'Rojas, verdes, moles, reducciones',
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

const LECCIONES_MIGRADAS: Leccion[] = (TECNICAS as any[]).map((t) => ({
  id: String(t.id),
  track: TRACK_POR_TECNICA[t.id] ?? 'fundamentos',
  tipo: TIPO_POR_TECNICA[t.id] ?? 'tecnica',
  nombre: String(t.nombre ?? ''),
  descripcion: String(t.descripcion ?? ''),
  nivelChef: (t.nivelChef ?? 1) as Leccion['nivelChef'],
  prerequisitos: Array.isArray(t.prerequisitos) ? t.prerequisitos : [],
  recetasSugeridas: t.recetasSugeridas,
  senalCorrecta: t.senalCorrecta,
  erroresComunes: t.erroresComunes,
}));

const LECCIONES_NUEVAS: Leccion[] = [
  // HISTORIA / MÉXICO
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
    descripcion:
      'El plato que mezcla dos mundos: México prehispánico y España.',
    nivelChef: 2,
    prerequisitos: [],
    tiempoLecturaMin: 5,
    contenido: {
      introduccion:
        'El mole es el plato más complejo de la cocina mexicana: decenas de ingredientes y una historia de mezcla.',
      bloques: [
        {
          titulo: 'Prehispánico',
          texto:
            'Los aztecas ya preparaban mulli, un guiso de chiles y especias.',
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
      datoCurioso:
        '“Mole” viene del náhuatl mulli, que significa salsa o guiso.',
    },
  },

  // MUNDO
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
  },
  {
    id: 'quiche-lorraine',
    track: 'mundo',
    tipo: 'mundo',
    nombre: 'Quiche Lorraine',
    descripcion:
      'Tarta francesa de masa quebrada, huevo, crema y tocino.',
    nivelChef: 3,
    prerequisitos: ['reposteria-basica'],
    recetasSugeridas: [],
    senalCorrecta: 'Masa dorada, relleno firme al centro, no aguado.',
    erroresComunes: [
      'Horno poco caliente',
      'Exceso de crema en el relleno',
      'No prehornear la masa',
    ],
  },

  // TEORÍA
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
          texto:
            'Reacción entre aminoácidos y azúcares reductores por encima de 140 °C.',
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
    descripcion:
      'Términos y temperaturas internas para carne jugosa y segura.',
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
        {
          titulo: 'Cerdo',
          texto: '63 °C para jugoso, 71 °C para bien cocido.',
        },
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
];

export const LECCIONES: Leccion[] = [
  ...LECCIONES_MIGRADAS,
  ...LECCIONES_NUEVAS,
];

export function obtenerLeccion(id: string): Leccion | undefined {
  return LECCIONES.find((l) => l.id === id);
}

export function obtenerTrack(id: TrackId): Track | undefined {
  return TRACKS.find((t) => t.id === id);
}

export function leccionesPorTrack(track: TrackId): Leccion[] {
  return LECCIONES.filter((l) => l.track === track);
}

export function calcularEstadoLeccion(
  id: string,
  aprendidas: string[],
  enProgreso: Record<string, number>,
): EstadoLeccion {
  const leccion = obtenerLeccion(id);
  if (!leccion) return 'bloqueada';
  if (aprendidas.includes(id)) return 'dominada';
  if ((enProgreso[id] ?? 0) > 0) return 'en-progreso';
  const prereqOk = leccion.prerequisitos.every((p) =>
    aprendidas.includes(p),
  );
  return prereqOk ? 'nueva' : 'bloqueada';
}

export function calcularProgresoTrack(
  track: TrackId,
  aprendidas: string[],
): { dominadas: number; total: number } {
  const lecciones = leccionesPorTrack(track);
  return {
    dominadas: lecciones.filter((l) => aprendidas.includes(l.id)).length,
    total: lecciones.length,
  };
}

export function calcularSiguienteLeccion(
  aprendidas: string[],
  enProgreso: Record<string, number>,
): Leccion | null {
  const disponibles = LECCIONES.filter(
    (l) =>
      !aprendidas.includes(l.id) &&
      l.prerequisitos.every((p) => aprendidas.includes(p)),
  );

  const enProgresoLeccion = disponibles.find(
    (l) => (enProgreso[l.id] ?? 0) > 0,
  );
  if (enProgresoLeccion) return enProgresoLeccion;

  const ordenadas = [...disponibles].sort(
    (a, b) => a.nivelChef - b.nivelChef,
  );
  return ordenadas[0] ?? null;
}