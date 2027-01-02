// utils/preferenciasAlimenticias.ts
// ======================================================
// 🥗 PREFERENCIAS ALIMENTICIAS (filtro centralizado)
// ======================================================

export type PreferenciasAlimenticias = {
  vegetariano?: boolean;
  vegano?: boolean;
  sinGluten?: boolean;
  sinLacteos?: boolean;
};

type IngredienteLike =
  | string
  | {
      id?: string | number;
      nombre?: string;
      name?: string;
      producto?: string;
      titulo?: string;
    };

type RecetaFiltrable = {
  tags?: string[];
  ingredientes?: IngredienteLike[] | string | null;
};

const normalizar = (v: unknown): string =>
  String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const normalizarId = (v: unknown): string =>
  normalizar(v)
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

const tokensDe = (id: string): string[] => id.split('_').filter(Boolean);

const extraerIds = (receta: RecetaFiltrable): string[] => {
  const raw = receta.ingredientes;
  if (!raw) return [];

  if (typeof raw === 'string') {
    return raw
      .split(',')
      .map((x) => normalizarId(x))
      .filter(Boolean);
  }

  if (!Array.isArray(raw)) return [];

  const ids: string[] = [];
  for (const item of raw) {
    if (typeof item === 'string') {
      const id = normalizarId(item);
      if (id) ids.push(id);
    } else if (item && typeof item === 'object') {
      const obj = item as Record<string, unknown>;
      const base =
        obj.id ?? obj.nombre ?? obj.name ?? obj.producto ?? obj.titulo;
      const id = normalizarId(base);
      if (id) ids.push(id);
    }
  }
  return ids;
};

const normalizarTags = (tags?: string[]): string[] =>
  (Array.isArray(tags) ? tags : [])
    .map((t) =>
      normalizar(t).replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim(),
    )
    .filter(Boolean);

const PLANT_TOKENS = new Set([
  'soya',
  'soja',
  'vegetal',
  'vegetales',
  'tofu',
  'seitan',
  'garbanzo',
  'lenteja',
  'champinon',
  'champinones',
  'setas',
  'verduras',
  'espinaca',
  'calabaza',
  'avena',
  'arroz',
  'maiz',
  'quinoa',
  'almendra',
  'coco',
  'nuez',
  'cacahuate',
  'mani',
]);

const DAIRY_ALT_TOKENS = new Set([
  'almendra',
  'almendras',
  'coco',
  'soya',
  'soja',
  'arroz',
  'avena',
  'nuez',
  'nueces',
  'cacahuate',
  'cacahuates',
  'mani',
  'anacardo',
  'anacardos',
  'girasol',
  'vegetal',
  'vegetales',
  'vegano',
  'vegana',
]);

const DAIRY_TOKENS = new Set([
  'leche',
  'queso',
  'crema',
  'mantequilla',
  'yogurt',
  'yogur',
  'requeson',
  'panela',
  'manchego',
  'oaxaca',
  'parmesano',
  'cheddar',
  'lactosa',
  'suero',
  'condensada',
  'evaporada',
  'nata',
]);

const GLUTEN_TOKENS = new Set([
  'harina',
  'pan',
  'pasta',
  'trigo',
  'cebada',
  'centeno',
  'avena',
  'galleta',
  'tortilla',
  'espagueti',
  'fideo',
  'codito',
  'cereal',
]);

const GLUTEN_ALT: Record<string, string[]> = {
  harina: [
    'maiz',
    'arroz',
    'almendra',
    'coco',
    'garbanzo',
    'quinoa',
    'nuez',
    'avena',
    'platano',
    'linaza',
    'chia',
    'sesamo',
    'girasol',
    'calabaza',
  ],
  pan: ['maiz', 'arroz', 'yuca'],
  tortilla: ['maiz', 'arroz', 'almendra', 'coco', 'quinoa', 'garbanzo', 'linaza', 'chia'],
  pasta: ['arroz', 'maiz', 'almendra', 'coco', 'quinoa', 'garbanzo', 'lenteja', 'soya', 'vegetal'],
  galleta: ['arroz', 'maiz', 'almendra', 'coco', 'quinoa', 'garbanzo'],
  cereal: ['maiz', 'arroz', 'quinoa'],
};

const CARNE_TOKENS = new Set([
  'pollo',
  'carne',
  'res',
  'cerdo',
  'pescado',
  'atun',
  'camaron',
  'birria',
  'tinga',
  'barbacoa',
  'cochinita',
  'carnita',
  'carnitas',
  'chicharron',
  'jamon',
  'tocino',
  'bistec',
  'arrachera',
  'chorizo',
  'salchicha',
  'pavo',
  'cordero',
  'marisco',
  'mariscos',
  'pulpo',
  'calamar',
  'costilla',
  'tasajo',
  'cecina',
  'longaniza',
  'suadero',
  'tripa',
  'pastor',
  'adobada',
  'picadillo',
  'higado',
  'molleja',
  'rinon',
  'bofe',
  'sesos',
  'lengua',
  'pancita',
  'buche',
  'tuetano',
  'hueso',
  'manteca',
]);

const HUEVO_TOKENS = new Set(['huevo', 'huevos', 'clara', 'claras', 'yema', 'yemas']);
const GELATINA_TOKENS = new Set(['gelatina', 'grenetina']);

const tieneTag = (tags: string[], claves: string[]): boolean =>
  tags.some((t) => claves.some((k) => t === k || t.includes(k)));

const tagVegano = (tags: string[]): boolean =>
  tieneTag(tags, ['vegano', 'vegana', 'vegan', 'plant based', 'plantbased']);

const tagVegetariano = (tags: string[]): boolean =>
  tagVegano(tags) ||
  tieneTag(tags, ['vegetariano', 'vegetariana', 'vegetarian']);

const tagSinLacteos = (tags: string[]): boolean =>
  tagVegano(tags) ||
  tieneTag(tags, [
    'sin lacteos',
    'sin lactosa',
    'dairy free',
    'sin leche',
    'libre de lacteos',
  ]);

const tagSinGluten = (tags: string[]): boolean =>
  tieneTag(tags, ['sin gluten', 'gluten free', 'glutenfree', 'sin trigo']);

const esLacteoId = (id: string): boolean => {
  const tokens = tokensDe(id);
  if (!tokens.length) return false;

  const vegano = tokens.includes('vegano') || tokens.includes('vegana');
  const alternativa = tokens.some((t) => DAIRY_ALT_TOKENS.has(t));

  for (const t of tokens) {
    if (!DAIRY_TOKENS.has(t)) continue;
    if (vegano) continue;

    if (
      alternativa &&
      [
        'leche',
        'crema',
        'mantequilla',
        'yogurt',
        'yogur',
        'nata',
        'suero',
        'condensada',
        'evaporada',
        'queso',
      ].includes(t)
    ) {
      continue;
    }

    if (
      t === 'panela' &&
      (alternativa ||
        tokens.includes('azucar') ||
        tokens.includes('dulce') ||
        tokens.includes('cana'))
    ) {
      continue;
    }

    return true;
  }
  return false;
};

const esGlutenId = (id: string): boolean => {
  if (id.includes('sin_gluten') || id.includes('gluten_free')) return false;

  const tokens = tokensDe(id);
  if (!tokens.length) return false;
  if (tokens.includes('sin') && tokens.includes('gluten')) return false;

  for (const t of tokens) {
    if (!GLUTEN_TOKENS.has(t)) continue;
    const alts = GLUTEN_ALT[t];
    if (alts && alts.some((a) => tokens.includes(a))) continue;
    return true;
  }
  return false;
};

const esCarneId = (id: string): boolean => {
  const tokens = tokensDe(id);
  if (!tokens.length) return false;

  if (
    tokens[0] === 'carne' &&
    tokens[1] === 'de' &&
    tokens[2] &&
    PLANT_TOKENS.has(tokens[2])
  ) {
    return false;
  }
  if (tokens.includes('carne') && tokens.includes('vegetal')) return false;

  return tokens.some((t) => CARNE_TOKENS.has(t));
};

const esHuevoId = (id: string): boolean => {
  const tokens = tokensDe(id);
  if (!tokens.length) return false;

  const sustituto =
    tokens.includes('vegetal') ||
    tokens.includes('linaza') ||
    tokens.includes('chia') ||
    tokens.includes('platano') ||
    tokens.includes('soya');

  if (sustituto) return false;
  return tokens.some((t) => HUEVO_TOKENS.has(t));
};

const esMielAnimalId = (id: string): boolean => {
  const tokens = tokensDe(id);
  if (!tokens.includes('miel')) return false;

  const noAnimal =
    tokens.includes('agave') ||
    tokens.includes('maple') ||
    tokens.includes('cana') ||
    tokens.includes('datil') ||
    tokens.includes('vegetal') ||
    tokens.includes('sintetica');

  return !noAnimal;
};

const esGelatinaAnimalId = (id: string): boolean => {
  const tokens = tokensDe(id);
  if (!tokens.some((t) => GELATINA_TOKENS.has(t))) return false;

  const vegetal =
    tokens.includes('vegetal') ||
    tokens.includes('vegano') ||
    tokens.includes('vegana') ||
    tokens.includes('agar') ||
    tokens.includes('pectina');

  return !vegetal;
};

const esNoVeganoId = (id: string): boolean =>
  esLacteoId(id) ||
  esCarneId(id) ||
  esHuevoId(id) ||
  esMielAnimalId(id) ||
  esGelatinaAnimalId(id);

const esNoVegetarianoId = (id: string): boolean =>
  esCarneId(id) || esGelatinaAnimalId(id);

export function aplicarPreferenciasAlimenticias<T extends RecetaFiltrable>(
  recetas: T[] | null | undefined,
  prefs: PreferenciasAlimenticias | null | undefined,
): T[] {
  const lista = Array.isArray(recetas) ? recetas : [];
  const p = prefs ?? {};

  const hayPreferencias = !!(
    p.vegano ||
    p.vegetariano ||
    p.sinGluten ||
    p.sinLacteos
  );
  if (!hayPreferencias) return lista;

  return lista.filter((receta) => {
    const ids = extraerIds(receta);
    const tags = normalizarTags(receta.tags);
    const hayIngredientes = ids.length > 0;

    const sinAnimales = hayIngredientes ? !ids.some(esNoVeganoId) : false;
    const sinCarne = hayIngredientes ? !ids.some(esNoVegetarianoId) : false;
    const sinLacteos = hayIngredientes ? !ids.some(esLacteoId) : false;
    const sinGluten = hayIngredientes ? !ids.some(esGlutenId) : false;

    const esVegano = tagVegano(tags)
      ? !hayIngredientes || sinAnimales
      : sinAnimales;

    const esVegetariano = tagVegetariano(tags)
      ? !hayIngredientes || sinCarne
      : sinCarne;

    if (p.vegano) {
      if (!esVegano) return false;
    } else if (p.vegetariano) {
      if (!esVegetariano) return false;
    }

    if (p.sinLacteos) {
      const cumple = tagSinLacteos(tags)
        ? !hayIngredientes || sinLacteos
        : sinLacteos;
      if (!cumple) return false;
    }

    if (p.sinGluten) {
      const cumple = tagSinGluten(tags)
        ? !hayIngredientes || sinGluten
        : sinGluten;
      if (!cumple) return false;
    }

    return true;
  });
}