import { describe, test, expect } from 'vitest';
import { ChefEngine } from '@/services/chef-engine';
import type { ResultadoBusqueda } from '@/types/receta';

function mockReceta(
  overrides: Partial<ResultadoBusqueda> = {}
): ResultadoBusqueda {
  return {
    id: 'receta-test',
    titulo: 'Receta Test',
    categoria: 'comida',
    rolCulinario: 'plato_principal',
    tiempoMinutos: 20,
    porciones: 2,
    costoTotal: 40,
    costoFaltantes: 0,
    compatibilidad: 100,
    puedeCocinar: true,
    faltantes: [],
    dentroPresupuesto: true,
    popularidad: 50,
    ...overrides,
  } as ResultadoBusqueda;
}

describe('ChefEngine.mejorReceta', () => {
  test('sin recetas → null', () => {
    expect(ChefEngine.mejorReceta([], 'crisis')).toBeNull();
  });

  test('modo crisis prefiere la cocinable sobre la que falta 1', () => {
    const cocinable = mockReceta({ id: 'ok', puedeCocinar: true, faltantes: [] });
    const casi = mockReceta({
      id: 'casi',
      puedeCocinar: false,
      faltantes: ['sal'],
      costoFaltantes: 5,
    });

    const mejor = ChefEngine.mejorReceta([casi, cocinable], 'crisis');
    expect(mejor?.id).toBe('ok');
  });

  test('modo crisis acepta casi-lista si no hay cocinables', () => {
    const casi = mockReceta({
      id: 'casi',
      puedeCocinar: false,
      faltantes: ['sal'],
      costoFaltantes: 5,
      dentroPresupuesto: true,
    });
    const lejos = mockReceta({
      id: 'lejos',
      puedeCocinar: false,
      faltantes: ['a', 'b', 'c'],
      dentroPresupuesto: false,
    });

    const mejor = ChefEngine.mejorReceta([lejos, casi], 'crisis');
    expect(mejor?.id).toBe('casi');
  });

  test('modo rápido prefiere la de menor tiempo', () => {
    const rapida = mockReceta({ id: 'rapida', tiempoMinutos: 10 });
    const lenta = mockReceta({ id: 'lenta', tiempoMinutos: 45 });

    const mejor = ChefEngine.mejorReceta([lenta, rapida], 'rapido');
    expect(mejor?.id).toBe('rapida');
  });

  test('modo antojo prefiere la de mayor popularidad', () => {
    const popular = mockReceta({ id: 'popular', popularidad: 90 });
    const mediocre = mockReceta({ id: 'mediocre', popularidad: 40 });

    const mejor = ChefEngine.mejorReceta([mediocre, popular], 'antojo');
    expect(mejor?.id).toBe('popular');
  });

  test('excluirTitulos respeta la exclusión', () => {
    const a = mockReceta({ id: 'a', titulo: 'Receta A' });
    const b = mockReceta({ id: 'b', titulo: 'Receta B' });

    const mejor = ChefEngine.mejorReceta([a, b], 'crisis', ['Receta A']);
    expect(mejor?.id).toBe('b');
  });

  test('crisis excluye bebidas (rolCulinario bebida)', () => {
    const bebida = mockReceta({
      id: 'bebida',
      rolCulinario: 'bebida',
      categoria: 'bebida',
    });
    const plato = mockReceta({ id: 'plato', rolCulinario: 'plato_principal' });

    const mejor = ChefEngine.mejorReceta([bebida, plato], 'crisis');
    expect(mejor?.id).toBe('plato');
  });
});

describe('ChefEngine.recetasListas', () => {
  test('filtra solo las que puedeCocinar', () => {
    const listas = [
      mockReceta({ id: 'a', puedeCocinar: true }),
      mockReceta({ id: 'b', puedeCocinar: false, faltantes: ['x'] }),
      mockReceta({ id: 'c', puedeCocinar: true }),
    ];

    const resultado = ChefEngine.recetasListas(listas);
    expect(resultado.map((r) => r.id)).toEqual(['a', 'c']);
  });

  test('sin recetas → array vacío', () => {
    expect(ChefEngine.recetasListas([])).toEqual([]);
  });
});

describe('ChefEngine.recetasModoCrisis', () => {
  test('incluye cocinables', () => {
    const recetas = [mockReceta({ id: 'ok', puedeCocinar: true })];
    const resultado = ChefEngine.recetasModoCrisis(recetas);
    expect(resultado.map((r) => r.id)).toContain('ok');
  });

  test('incluye casi-lista si está en presupuesto y <= 60 min', () => {
    const recetas = [
      mockReceta({
        id: 'casi',
        puedeCocinar: false,
        faltantes: ['sal'],
        dentroPresupuesto: true,
        tiempoMinutos: 30,
      }),
    ];
    const resultado = ChefEngine.recetasModoCrisis(recetas);
    expect(resultado.map((r) => r.id)).toContain('casi');
  });

  test('excluye lejos (muchos faltantes)', () => {
    const recetas = [
      mockReceta({
        id: 'lejos',
        puedeCocinar: false,
        faltantes: ['a', 'b', 'c'],
      }),
    ];
    const resultado = ChefEngine.recetasModoCrisis(recetas);
    expect(resultado.map((r) => r.id)).not.toContain('lejos');
  });

  test('excluye casi-lista fuera de presupuesto', () => {
    const recetas = [
      mockReceta({
        id: 'caro',
        puedeCocinar: false,
        faltantes: ['sal'],
        dentroPresupuesto: false,
      }),
    ];
    const resultado = ChefEngine.recetasModoCrisis(recetas);
    expect(resultado.map((r) => r.id)).not.toContain('caro');
  });

  test('excluye casi-lista de más de 60 min', () => {
    const recetas = [
      mockReceta({
        id: 'lento',
        puedeCocinar: false,
        faltantes: ['sal'],
        dentroPresupuesto: true,
        tiempoMinutos: 90,
      }),
    ];
    const resultado = ChefEngine.recetasModoCrisis(recetas);
    expect(resultado.map((r) => r.id)).not.toContain('lento');
  });
});

describe('ChefEngine.salvameLaComida', () => {
  test('devuelve cocinable si hay', () => {
    const recetas = [
      mockReceta({ id: 'c1', puedeCocinar: true }),
      mockReceta({ id: 'c2', puedeCocinar: true }),
    ];
    const resultado = ChefEngine.salvameLaComida(recetas);
    expect(resultado).not.toBeNull();
    expect(['c1', 'c2']).toContain(resultado?.id);
  });

  test('sin recetas → null', () => {
    expect(ChefEngine.salvameLaComida([])).toBeNull();
  });
});