// lib/sesion/index.ts

// ---- Dominio (lógica pura, sin side effects) ----
export { crearSesion } from './crearSesion';
export { crearId } from './ids';
export {
  crearItem,
  crearTicket,
  agregarTicketASesion,
  editarTicketEnSesion,
  eliminarTicketDeSesion,
  editarItemEnTicket,
} from './tickets';
export { normalizarCantidadBase, sonUnidadesCompatibles } from './unidades';
export { consolidarItems } from './consolidarItems';
export { calcularTotalSesion } from './total';
export {
  finalizarCompra,
  type FinalizarCompraResultado,
} from './finalizarCompra';

// ---- Storage (persistencia) ----
export {
  guardarSesionActiva,
  cargarSesionActiva,
  borrarSesionActiva,
} from './storage/sesionActiva';
export {
  cargarHistorialCompras,
  agregarSesionAHistorial,
  limpiarHistorialCompras,
  obtenerSesionesEnRango,
} from './storage/historialCompras';
export {
  cargarPreciosObservados,
  agregarPreciosObservados,
  limpiarPreciosObservados,
  obtenerPrecioMediano,
  obtenerTodosLosPreciosMedianas,
} from './storage/preciosObservados';