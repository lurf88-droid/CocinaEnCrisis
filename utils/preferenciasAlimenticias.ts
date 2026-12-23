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

type RecetaFiltrable = {
  tags?: string[];
  ingredientes: { id: string }[];
};

const IDS_LACTEOS = [
  'leche', 'queso', 'crema', 'mantequilla', 'yogurt', 'yogur', 'requeson',
  'panela', 'manchego', 'oaxaca', 'parmesano', 'cheddar', 'lactosa', 'suero',
  'condensada', 'evaporada', 'nata',
];

const IDS_GLUTEN = [
  'harina', 'pan', 'pasta', 'trigo', 'cebada', 'centeno', 'avena',
  'galleta', 'tortilla', 'espagueti', 'fideo', 'codito', 'cereal', 'pan_rallado',
];

function contieneIngrediente(receta: RecetaFiltrable, ids: string[]): boolean {
  return receta.ingredientes.some((ing) => {
    const id = String(ing.id).toLowerCase();
    return ids.some((sub) => id.includes(sub));
  });
}

/**
 * Aplica las preferencias alimenticias del usuario a una lista de recetas.
 *
 * - Vegano es más estricto que vegetariano (si ambos están activos, gana vegano).
 * - Sin gluten y sin lácteos se detectan por ID de ingrediente (más robusto que tags).
 *
 * Reemplaza la lógica duplicada que existía en Inicio y Recetas.
 */
export function aplicarPreferenciasAlimenticias<T extends RecetaFiltrable>(
  recetas: T[],
  prefs: PreferenciasAlimenticias,
): T[] {
  let resultado = recetas;

  // Vegano manda sobre vegetariano
  if (prefs.vegano) {
    resultado = resultado.filter((r) => r.tags?.includes('vegano'));
  } else if (prefs.vegetariano) {
    resultado = resultado.filter(
      (r) =>
        r.tags?.includes('vegetariano') ||
        r.tags?.includes('vegetariana') ||
        r.tags?.includes('vegano'),
    );
  }

  if (prefs.sinLacteos) {
    resultado = resultado.filter((r) => !contieneIngrediente(r, IDS_LACTEOS));
  }

  if (prefs.sinGluten) {
    resultado = resultado.filter((r) => !contieneIngrediente(r, IDS_GLUTEN));
  }

  return resultado;
}