// utils/compatibilidad.ts
export type EstadoCompatibilidadTipo = 'success' | 'warning' | 'danger';

export type EstadoCompatibilidad = {
  texto: string;
  icono: string;
  tipo: EstadoCompatibilidadTipo;
};

export function obtenerEstadoCompatibilidad(valor: number): EstadoCompatibilidad {
  if (valor >= 80) {
    return {
      texto: 'PUEDES COCINAR HOY',
      icono: '🔥',
      tipo: 'success',
    };
  }

  if (valor >= 50) {
    return {
      texto: 'CASI LISTA',
      icono: '🍳',
      tipo: 'warning',
    };
  }

  return {
    texto: 'CASI LA LOGRAS',
    icono: '🧺',
    tipo: 'danger',
  };
}

// Helper opcional para mapear el tipo semántico → colores del tema
// Sin acoplar la función original al ThemeContext
export function coloresEstadoCompatibilidad(
  tipo: EstadoCompatibilidadTipo,
  theme: { success: string; accent: string; danger: string },
): { color: string; fondo: string } {
  if (tipo === 'success') {
    return { color: theme.success, fondo: theme.success + '22' };
  }
  if (tipo === 'warning') {
    return { color: theme.accent, fondo: theme.accent + '22' };
  }
  return { color: theme.danger, fondo: theme.danger + '22' };
}