import { CATALOGO_INGREDIENTES } from '@/data/catalogo-ingredientes';

function norm(t: string): string {
  return t
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const ABREV: Record<string, string> = {
  pech: 'pechuga', pch: 'pechuga', poll: 'pollo',
  jit: 'jitomate', tom: 'tomate', ceb: 'cebolla',
  zan: 'zanahoria', pap: 'papa', lech: 'leche',
  mant: 'mantequilla', crem: 'crema', yug: 'yogur',
  ref: 'refresco', jug: 'jugo', ag: 'agua',
  cerves: 'cerveza', tort: 'tortilla', frij: 'frijol',
  azuc: 'azucar', pim: 'pimienta', aguac: 'aguacate',
  lim: 'limon', naran: 'naranja', manz: 'manzana',
  plat: 'platano', sand: 'sandia', jam: 'jamon',
  manteq: 'mantequilla',
};

function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function similitud(a: string, b: string): number {
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 0;
  return 1 - levenshtein(a, b) / maxLen;
}

function expandir(texto: string): string {
  return texto.split(' ').map(w => ABREV[w] ?? w).join(' ');
}

export type MatchResult = {
  match: boolean;
  ingredienteId: string | null;
  nombreCatalogo: string | null;
  unidad: string;
  confidence: number;
  score: number;
};

export function matchIngredienteV2(
  nombreOcr: string,
  unidadOcr?: string,
): MatchResult {
  const q = expandir(norm(nombreOcr));
  if (q.length < 2) {
    return {
      match: false, ingredienteId: null, nombreCatalogo: null,
      unidad: unidadOcr || 'pz', confidence: 0, score: 0,
    };
  }

  const qTokens = q.split(' ').filter(t => t.length > 1);
  let mejor: { score: number; ing: any; confidence: number } = {
    score: 0, ing: null, confidence: 0,
  };

  for (const ing of CATALOGO_INGREDIENTES as any[]) {
    const nombre = expandir(norm(ing.nombre ?? ''));
    const aliases: string[] = (ing.aliases ?? []).map((a: any) =>
      expandir(norm(String(a))),
    );
    const candidatos = [nombre, ...aliases];

    for (const cand of candidatos) {
      if (cand === q) {
        if (100 > mejor.score) mejor = { score: 100, ing, confidence: 1 };
        continue;
      }
      if (cand.includes(q) || q.includes(cand)) {
        const s = 70 + Math.min(20, Math.min(cand.length, q.length));
        if (s > mejor.score) {
          mejor = { score: s, ing, confidence: Math.min(1, s / 100) };
        }
        continue;
      }
      const sim = similitud(cand, q);
      if (sim >= 0.65) {
        const s = sim * 100;
        if (s > mejor.score) mejor = { score: s, ing, confidence: sim };
        continue;
      }
      const candTokens = cand.split(' ').filter(t => t.length > 1);
      const comunes = qTokens.filter(t => candTokens.includes(t)).length;
      if (comunes > 0 && candTokens.length > 0) {
        const ratio = comunes / Math.max(candTokens.length, qTokens.length);
        if (ratio >= 0.5) {
          const s = ratio * 85;
          if (s > mejor.score) mejor = { score: s, ing, confidence: ratio * 0.9 };
        }
      }
    }
  }

  if (mejor.score >= 65 && mejor.ing) {
    return {
      match: true,
      ingredienteId: mejor.ing.id,
      nombreCatalogo: mejor.ing.nombre,
      unidad: unidadOcr || mejor.ing.unidad || 'pz',
      confidence: mejor.confidence,
      score: mejor.score,
    };
  }
  return {
    match: false, ingredienteId: null, nombreCatalogo: null,
    unidad: unidadOcr || 'pz', confidence: mejor.confidence, score: mejor.score,
  };
}