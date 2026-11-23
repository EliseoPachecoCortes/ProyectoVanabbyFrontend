import { ClienteApi, EstadoPedidoApi, PedidoApi, PrioridadApi, ProductoApi } from '../models/pedidos.models';
import { enDias } from '../utils/fechas';

export const estadosPedidoMock: EstadoPedidoApi[] = [
  { estado_pedido_id: 1, nombre_estado: 'Pendiente' }, { estado_pedido_id: 2, nombre_estado: 'En preparación' },
  { estado_pedido_id: 3, nombre_estado: 'En reparto' }, { estado_pedido_id: 4, nombre_estado: 'Entregado' },
  { estado_pedido_id: 5, nombre_estado: 'Cancelado' },
];
export const prioridadesMock: PrioridadApi[] = [
  { prioridad_id: 1, nombre_prioridad: 'Urgente' }, { prioridad_id: 2, nombre_prioridad: 'Normal' }, { prioridad_id: 3, nombre_prioridad: 'No urgente' },
];
export const productosMock: ProductoApi[] = [
  { producto_id: 1, nombre: 'Pastel de Chocolate', precio: 350 }, { producto_id: 2, nombre: 'Galletas de Vainilla', precio: 90 },
  { producto_id: 3, nombre: 'Red Velvet', precio: 480 }, { producto_id: 4, nombre: 'Chocolate Cupcake', precio: 550 },
  { producto_id: 5, nombre: 'Fruit Tarte', precio: 600 },
];
const cli = (id: number, nombre: string, tel: string, calle: string, numero: string, colonia: string, cp: string): ClienteApi => ({
  cliente_id: id, nombre, ap_paterno: null, ap_materno: null, telefono: tel, direccion_id: id * 10, calle, numero, colonia,
  ciudad: 'Oaxaca de Juárez', estado_geo: 'Oaxaca', cp, es_principal: 1,
});
export const clientesMock: ClienteApi[] = [
  cli(1, 'María García', '951 123 4567', 'Av. Juárez', '100', 'Centro', '68000'),
  cli(2, 'Juan Pérez', '951 300 4002', 'Calle Reforma', '101 Int. 2', 'Reforma', '68050'),
  cli(3, 'Carlos Ruiz', '951 300 4003', 'Av. Universidad', '220 Int. B', 'Cinco Señores', '68120'),
  cli(4, 'Sofía Hernández', '951 300 4005', 'Calle Murguía', '77', 'La Merced', '68000'),
];

const ped = (id: number, cli: number, nombre: string, dias: number, hora: string, estado: number, prio: number, domicilio: boolean, items: [number, number][]): PedidoApi => ({
  pedido_id: id, cliente_id: cli, nombre_cliente: nombre,
  estado_pedido_id: estado, estado_pedido: estadosPedidoMock[estado - 1].nombre_estado,
  prioridad_id: prio, nombre_prioridad: prioridadesMock[prio - 1].nombre_prioridad,
  fecha_pedido: enDias(dias - 2) + 'T09:00:00', fecha_entrega_programada: `${enDias(dias)}T${hora}:00`, venta_id: id,
  detalles: items.map(([p, c]) => ({ producto_id: p, cantidad: c, precio_unitario: productosMock[p - 1].precio })),
  envio: domicilio ? { envio_id: id, direccion_id: cli * 10, costo_envio: 40 } : null,
});

/** "Tabla pedido" en memoria; solo se usa con environment.usarMock = true. */
export const pedidosMock: PedidoApi[] = [
  ped(20, 1, 'María García', -3, '14:30', 4, 1, true, [[1, 1], [2, 2]]),
  ped(21, 2, 'Juan Pérez', 0, '11:00', 3, 1, true, [[3, 1]]),
  ped(23, 3, 'Carlos Ruiz', 0, '16:00', 2, 2, false, [[2, 2]]),
  ped(24, 4, 'Sofía Hernández', -2, '10:00', 4, 1, true, [[1, 1]]),
  ped(26, 1, 'María García', 1, '13:00', 1, 3, true, [[2, 2]]),
  ped(27, 1, 'María García', 2, '12:00', 2, 2, true, [[1, 1]]),
];
