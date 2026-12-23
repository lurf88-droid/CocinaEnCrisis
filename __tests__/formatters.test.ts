import { describe, test, expect } from 'vitest';
import {
  formatearPrecio,
  formatearTiempo,
  normalizarIngrediente,
} from '@/data/recetas';

describe('formatearPrecio', () => {
  test('entero → "$25 MXN"', () => {
    expect(formatearPrecio(25)).toBe('$25 MXN');
  });

  test('decimal → "$25.50 MXN"', () => {
    expect(formatearPrecio(25.5)).toBe('$25.50 MXN');
  });

  test('cero → "$0 MXN"', () => {
    expect(formatearPrecio(0)).toBe('$0 MXN');
  });

  test('negativo se clampa a 0', () => {
    expect(formatearPrecio(-5)).toBe('$0 MXN');
  });

  test('NaN → "$0 MXN"', () => {
    expect(formatearPrecio(NaN)).toBe('$0 MXN');
  });

  test('Infinity → "$0 MXN"', () => {
    expect(formatearPrecio(Infinity)).toBe('$0 MXN');
  });
});

describe('formatearTiempo', () => {
  test('15 minutos → "15 min"', () => {
    expect(formatearTiempo(15)).toBe('15 min');
  });

  test('60 minutos → "1 h"', () => {
    expect(formatearTiempo(60)).toBe('1 h');
  });

  test('90 minutos → "1 h 30 min"', () => {
    expect(formatearTiempo(90)).toBe('1 h 30 min');
  });

  test('0 → "—"', () => {
    expect(formatearTiempo(0)).toBe('—');
  });

  test('undefined → "—"', () => {
    expect(formatearTiempo(undefined)).toBe('—');
  });

  test('NaN → "—"', () => {
    expect(formatearTiempo(NaN)).toBe('—');
  });
});

describe('normalizarIngrediente', () => {
  test('quita mayúsculas y espacios', () => {
    expect(normalizarIngrediente('  Jitomate  ')).toBe('jitomate');
  });

  test('quita acentos', () => {
    expect(normalizarIngrediente('Cebolla Ácida')).toBe('cebolla acida');
  });

  test('colapsa espacios múltiples', () => {
    expect(normalizarIngrediente('frijol   negro')).toBe('frijol negro');
  });

  test('quita signos pero deja letras y números', () => {
    expect(normalizarIngrediente('sal-1!')).toBe('sal1');
  });

  test('string vacío → string vacío', () => {
    expect(normalizarIngrediente('')).toBe('');
  });
});