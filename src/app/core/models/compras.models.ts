/** Estados de vanabby.estado_compra. Los nombres deben coincidir con los registrados en esa tabla. */
export type EstadoCompra = 'Pendiente' | 'Recibida' | 'Cancelada';

/** Proveedor de pantalla = proveedor + su dirección principal (vista_proveedores). */
export interface Proveedor {
  id: number; nombre: string; contacto: string; telefono: string; correo: string; notas: string;
  calle: string; numExt: string; numInt: string; colonia: string; municipio: string; estado: string; cp: string;
}
export type ProveedorForm = Omit<Proveedor, 'id'>;

export interface DetalleCompra {
  ingredienteId: number; nombre: string; cantidad: number; precioUnitario: number; subtotal: number;
}
export interface Compra {
  id: number; proveedorId: number; proveedor: string; creadaEn: string; fechaEsperada: string | null;
  estado: EstadoCompra; total: number; detalles: DetalleCompra[];
}
/** Línea de la orden en construcción (aún no es compra). */
export interface LineaOrden { ingredienteId: number; cantidad: number; }
/** Datos que se capturan al recibir mercancía y que generan lote_inventario. */
export interface RecepcionLinea { ingredienteId: number; numeroLote: string; fechaCaducidad: string; }

// ---- DTOs de la API (nombres de columnas de la BD) ----
export interface ProveedorApi {
  proveedor_id: number; nombre: string; contacto_nombre: string | null; telefono: string | null; correo: string | null;
  notas: string | null; calle: string | null; numero: string | null; colonia: string | null; ciudad: string | null;
  estado_geo: string | null; cp: string | null;
}
export interface DetalleCompraApi {
  ingrediente_id: number; nombre_ingrediente: string; cantidad: string | number; precio_unitario: string | number; subtotal: string | number;
}
export interface CompraApi {
  compra_id: number; proveedor_id: number; nombre_proveedor: string; creado_en: string; fecha_esperada: string | null;
  nombre_estado: EstadoCompra; total: string | number; detalles: DetalleCompraApi[];
}
