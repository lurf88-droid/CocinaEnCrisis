// hooks/use-tecnicas-usuario.ts
import { useCallback } from 'react';
import { useIngredientes } from '@/context/IngredientesContext';

/**
 * Wrapper de useIngredientes para técnicas de Academia.
 *
 * ⚠️ Contrato requerido en IngredientesContext:
 *
 *   tecnicasUsuario: {
 *     aprendidas: string[];
 *     enProgreso: Record<string, number>;
 *   }
 *   marcarTecnicaDominada(id: string): void
 *   incrementarTecnicaPractica(id: string): void
 *
 * Si `marcarTecnicaDominada` / `incrementarTecnicaPractica` no existen
 * en IngredientesContext, agrégalas así:
 *
 *   const marcarTecnicaDominada = (id: string) => {
 *     setTecnicasUsuario(prev => ({
 *       ...prev,
 *       aprendidas: [...new Set([...prev.aprendidas, id])],
 *       enProgreso: Object.fromEntries(
 *         Object.entries(prev.enProgreso).filter(([k]) => k !== id)
 *       ),
 *     }));
 *   };
 *
 *   const incrementarTecnicaPractica = (id: string) => {
 *     setTecnicasUsuario(prev => ({
 *       ...prev,
 *       enProgreso: {
 *         ...prev.enProgreso,
 *         [id]: (prev.enProgreso[id] ?? 0) + 1,
 *       },
 *     }));
 *   };
 */

type TecnicasUsuario = {
  aprendidas: string[];
  enProgreso: Record<string, number>;
};

export function useTecnicasUsuario() {
  const ctx = useIngredientes() as any;

  const tecnicasUsuario: TecnicasUsuario = ctx.tecnicasUsuario ?? {
    aprendidas: [],
    enProgreso: {},
  };

  const marcarDominada = useCallback(
    (id: string) => {
      if (typeof ctx.marcarTecnicaDominada === 'function') {
        ctx.marcarTecnicaDominada(id);
      } else if (__DEV__) {
        console.warn(
          '[useTecnicasUsuario] marcarTecnicaDominada no existe en IngredientesContext',
        );
      }
    },
    [ctx],
  );

  const incrementarPractica = useCallback(
    (id: string) => {
      if (typeof ctx.incrementarTecnicaPractica === 'function') {
        ctx.incrementarTecnicaPractica(id);
      } else if (__DEV__) {
        console.warn(
          '[useTecnicasUsuario] incrementarTecnicaPractica no existe en IngredientesContext',
        );
      }
    },
    [ctx],
  );

  return { tecnicasUsuario, marcarDominada, incrementarPractica };
}