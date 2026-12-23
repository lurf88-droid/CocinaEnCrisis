// utils/inferirTecnicas.ts
import type { Receta } from '@/types/receta';

/**
 * Normaliza texto: minúsculas, sin acentos, sin puntuación.
 * Permite comparar "cocción" con "coccion" sin importar cómo
 * se haya escrito en cada receta.
 */
function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Reglas: si un aprendizaje contiene alguna de estas palabras,
 * se infiere la técnica correspondiente.
 *
 * Los IDs deben coincidir con data/tecnicas.ts
 */
const REGLAS_TECNICA: Record<string, string[]> = {
  'cortes-basicos': [
    'corte',
    'cortar',
    'picado',
    'juliana',
    'brunoise',
    'cubos',
    'tiras',
    'lamina',
    'picar',
  ],
  'coccion-huevo': [
    'huevo',
    'huevos',
    'cuajado',
    'revuelto',
  ],
  'coccion-arroz': [
    'arroz',
    'nacarado',
  ],
  'coccion-proteina': [
    'proteina',
    'sellado',
    'coccion de pollo',
    'coccion de carne',
    'coccion de legumbres',
    'marinado',
  ],
  'sofrito': [
    'sofrito',
    'base de verduras',
    'base de sabor',
  ],
  'salsa-roja': [
    'salsa roja',
    'salsa de jitomate',
    'salsa de tomate',
    'salsa de chile rojo',
  ],
  'salsa-verde': [
    'salsa verde',
    'tomatillo',
  ],
  'deshebrar-pollo': [
    'deshebrar',
    'deshebrado',
    'deshebrando',
  ],
  'reduccion-salsa': [
    'reduccion',
    'espesado',
    'espesar',
    'reducir salsa',
  ],
  'rehidratar-chiles': [
    'rehidratar',
    'chile seco',
    'chiles secos',
    'adobo',
    'tatemado',
    'pelado de chiles',
  ],
  'guiso-tradicional': [
    'guiso',
    'guisado',
    'estofado',
  ],
  'equilibrio-sabores': [
    'equilibrio',
    'balance de sabores',
    'balance de dulzor',
    'balance de texturas',
    'balance dulzor',
    'balance acido',
    'punto de sazon',
    'sazon',
  ],
  'fritura': [
    'fritura',
    'freir',
    'crujiente',
    'empanizado',
  ],
  'bano-salsa': [
    'bano de salsa',
    'banar',
    'sumergir',
  ],
  'masa-maiz': [
    'masa de maiz',
    'masa para tortillas',
    'sopes',
    'tlacoyos',
    'memelas',
  ],
  'reposteria-basica': [
    'reposteria',
    'postre',
    'horneado',
    'horneo',
    'caramelo',
    'temperar chocolate',
    'bano maria',
    'flan',
    'gelatina',
    'natillas',
    'batir',
  ],
  'tamales': [
    'tamal',
    'masa para tamales',
    'envolver en hoja',
  ],
  'mole': [
    'mole',
  ],
  'coccion-larga': [
    'coccion larga',
    'coccion lenta',
    'birria',
    'barbacoa',
    'cochinita',
  ],
  'capear': [
    'capear',
    'capeado',
  ],
};

/**
 * Infiere las técnicas que enseña una receta.
 *
 * Se basa en `aprendizajes` + `tecnicaPrincipal`.
 * Si la receta ya tiene `tecnicas` poblado, este fallback NO se usa.
 */
export function inferirTecnicas(receta: Receta): string[] {
  const encontradas = new Set<string>();

  const textos: string[] = [];

  if (Array.isArray(receta.aprendizajes)) {
    receta.aprendizajes.forEach((a) => {
      if (typeof a === 'string' && a.trim()) {
        textos.push(normalizar(a));
      }
    });
  }

  if (typeof receta.tecnicaPrincipal === 'string' && receta.tecnicaPrincipal.trim()) {
    textos.push(normalizar(receta.tecnicaPrincipal));
  }

  if (textos.length === 0) {
    return [];
  }

  for (const [tecnica, palabras] of Object.entries(REGLAS_TECNICA)) {
    for (const texto of textos) {
      const match = palabras.some((palabra) =>
        texto.includes(normalizar(palabra)),
      );
      if (match) {
        encontradas.add(tecnica);
        break;
      }
    }
  }

  return Array.from(encontradas);
}