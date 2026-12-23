// Globals de React Native que Node no tiene

// __DEV__ — usado en catálogo, recetas, etc.
// Lo ponemos en false para no ver warnings de "colisión de catálogo" en tests.
(globalThis as any).__DEV__ = false;

// require() — las recetas usan require('../../../assets/...webp')
// En Node ese require no existe. Este shim lo hace devolver el path como string.
if (typeof (globalThis as any).require === 'undefined') {
  (globalThis as any).require = (p: string) => p;
}