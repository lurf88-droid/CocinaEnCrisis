// data/packs.ts

import {
  CATALOGO_INGREDIENTES,
  type IngredienteCatalogo,
} from '@/data/catalogo-ingredientes';

// ======================================================
// 🎒 PACKS RÁPIDOS — fuente de verdad única
// ======================================================
//
// Cada pack es una lista de nombres a resolver contra el catálogo.
// El usuario toca uno y se agregan todos sus ingredientes de una vez.
//
// Usado por:
//   - components/despensa/AgregarIngredientesPanel.tsx (despensa directa)
//   - app/packs-sesion.tsx (dentro de una sesión de compra)
// ======================================================

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export interface PackDefinicion {
  id: string;
  nombre: string;
  emoji: string;
  descripcion: string;
  /** Nombres/aliases a resolver contra el catálogo. */
  buscar: string[];
}

export const PACKS: PackDefinicion[] = [
  {
    id: 'basicos',
    nombre: 'Básicos',
    emoji: '🧺',
    descripcion: 'Lo esencial de cocina',
    buscar: ['frijol', 'tortilla', 'cebolla', 'jitomate', 'chile', 'aceite', 'sal', 'ajo'],
  },
  {
    id: 'desayuno',
    nombre: 'Desayuno',
    emoji: '🍳',
    descripcion: 'Huevo, pan, café',
    buscar: ['huevo', 'pan', 'leche', 'cafe', 'azucar', 'mantequilla'],
  },
  {
    id: 'despensa',
    nombre: 'Despensa base',
    emoji: '🧂',
    descripcion: 'Nunca debe faltar',
    buscar: ['sal', 'aceite', 'cebolla', 'ajo', 'arroz', 'frijol', 'pasta', 'harina'],
  },
  {
    id: 'tacos',
    nombre: 'Para tacos',
    emoji: '🌮',
    descripcion: 'Esenciales',
    buscar: ['tortilla', 'carne', 'cebolla', 'cilantro', 'limon', 'salsa'],
  },
];

// ======================================================
// 🔎 RESOLUCIÓN DE PACKS CONTRA EL CATÁLOGO
// ======================================================

function encontrarIdPorNombre(
  nombre: string,
  catalogo: IngredienteCatalogo[],
): string | null {
  const norm = normalizar(nombre);
  if (!norm) return null;

  let best: { id: string; score: number } | null = null;

  for (const item of catalogo) {
    const candidatos = [item.id, item.nombre, ...item.aliases]
      .filter(Boolean)
      .map((x) => normalizar(String(x)));

    for (const c of candidatos) {
      let score = 0;
      if (c === norm) score = 100;
      else if (c.startsWith(norm)) score = 80;
      else if (c.includes(norm)) score = 50;

      if (score > 0 && (!best || score > best.score)) {
        best = { id: item.id, score };
      }
    }
  }
  return best?.id ?? null;
}

export interface PackResuelto {
  id: string;
  nombre: string;
  emoji: string;
  descripcion: string;
  ingredientes: Array<{
    id: string;
    nombre: string;
    unidad: string;
  }>;
}

/**
 * Resuelve cada pack a sus ingredientes reales del catálogo.
 *
 * Devuelve una lista nueva (no muta `PACKS`). Si un pack no resuelve
 * ningún ingrediente, se devuelve con `ingredientes: []` para que la
 * UI pueda ocultarlo o mostrar error.
 */
export function resolverPacks(
 catalogo: IngredienteCatalogo[] = [...CATALOGO_INGREDIENTES],
): PackResuelto[] {
  return PACKS.map((pack) => {
    const ids: string[] = [];
    for (const nombre of pack.buscar) {
      const id = encontrarIdPorNombre(nombre, catalogo);
      if (id && !ids.includes(id)) ids.push(id);
    }

    const ingredientes = ids.map((id) => {
      const info = catalogo.find((i) => i.id === id);
      return {
        id,
        nombre: info?.nombre ?? id,
        unidad: info?.unidad ?? 'pieza',
      };
    });

    return {
      id: pack.id,
      nombre: pack.nombre,
      emoji: pack.emoji,
      descripcion: pack.descripcion,
      ingredientes,
    };
  });
}