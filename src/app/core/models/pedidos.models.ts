export type ModalidadPedido = 'A domicilio' | 'Recoger en tienda';
export const MODALIDADES: ModalidadPedido[] = ['A domicilio', 'Recoger en tienda'];
export const MOTIVOS_CANCELACION = ['Cliente solicitó cancelación', 'Falta de insumos', 'Problema con la entrega', 'Otro'];

/** Cliente + su dirección principal (vista_clientes). */
export interface ClientePedido {
  id: number; nombre: string; telefono: string; direccionId: number | null;
  calle: string; numExt: string; numInt: string; colonia: string; municipio: string; estado: string; cp: string;
}
export interface ProductoPedido { id: number; nombre: string; precio: number; }

/** Renglón del pedido. `precio` es el precio unitario con el que se vendió (detalle_venta.precio_unitario). */
export interface ItemPedido { productoId: number; cantidad: number; precio: number; }

export interface Pedido {
  id: number;
  /** Folio visible: PED-<pedido_id>. */
  folio: string;
  clienteId: number;
  cliente: string;
  /** Entrega programada (pedido.fecha_entrega_programada), separada en fecha y hora para el formulario. */
  fecha: string;
  hora: string;
  modalidad: ModalidadPedido;
  estado: string;
  prioridad: string;
  items: ItemPedido[];
  subtotal: number;
  costoEnvio: number;
  total: number;
  motivoCancelacion?: string;
  comentario?: string;
}

export interface PedidoForm {
  clienteId: number; fecha: string; hora: string; modalidad: ModalidadPedido; prioridad: string; items: ItemPedido[];
}
export interface CancelacionForm { motivo: string; comentario: string; }

// ---- DTOs de la API ----
export interface PedidoApi {
  pedido_id: number; cliente_id: number; nombre_cliente: string;
  estado_pedido_id: number; estado_pedido: string; prioridad_id: number; nombre_prioridad: string;
  fecha_pedido: string; fecha_entrega_programada: string | null;
  venta_id: number | null;
  detalles: { producto_id: number; cantidad: number; precio_unitario: string | number }[];
  envio: { envio_id: number; direccion_id: number; costo_envio: string | number } | null;
  motivo_cancelacion?: string | null; comentario_cancelacion?: string | null;
}
export interface ClienteApi {
  cliente_id: number; nombre: string; ap_paterno: string | null; ap_materno: string | null; telefono: string | null;
  direccion_id: number | null; calle: string | null; numero: string | null; colonia: string | null; ciudad: string | null;
  estado_geo: string | null; cp: string | null; es_principal: number | null;
}
export interface ProductoApi { producto_id: number; nombre: string; precio: string | number; }
export interface EstadoPedidoApi { estado_pedido_id: number; nombre_estado: string; }
export interface PrioridadApi { prioridad_id: number; nombre_prioridad: string; }
