import {
  ClientePedido,
  ProductoPedido,
  PedidoForm,
  Pedido,
  CancelacionForm,
  MOTIVOS_CANCELACION,
} from '../../core/models/pedidos.models';

import {
  validarIdentificador,
  validarEntero,
  validarImporte,
  validarFecha,
  validarTexto,
} from '../../core/utils/validaciones';

import {
  estadosPedidoMock,
  prioridadesMock,
} from '../../core/mock/pedidos.mock';

// Compatibilidad provisional con los catalogos utilizados por PedidosService.

export function prioridadDisponible(valor: string): boolean {
  return prioridadesMock.some(p => p.nombrePrioridad === valor);
}

export function estadoDisponible(valor: string): boolean {
  return estadosPedidoMock.some(e => e.nombreEstado === valor);
}

export function validarProductoPedido(
  producto: ProductoPedido | undefined,
  cantidad: unknown
): string {

  if (!producto || !validarIdentificador(producto.id)) {
    return 'Selecciona un producto valido.';
  }

  if (!validarEntero(cantidad, 1)) {
    return 'La cantidad debe ser un entero mayor que cero.';
  }

  if (!validarImporte(producto.precio)) {
    return 'El precio del producto no es valido.';
  }

  return '';
}

export function validarPedido(
  datos: PedidoForm,
  clientes: ClientePedido[],
  productos: ProductoPedido[],
  prioridades: string[],
  fechaMinima: string
): Record<string, string> {

  const errores: Record<string, string> = {};

  const cliente = clientes.find(c => c.id === datos.clienteId);

  if (!validarIdentificador(datos.clienteId) || !cliente) {
    errores['cliente'] = 'Selecciona un cliente valido.';
  }

  if (!['A domicilio', 'Recoger en tienda'].includes(datos.modalidad)) {
    errores['modalidad'] = 'Selecciona una modalidad valida.';
  }

  if (datos.modalidad === 'A domicilio' && cliente &&
      !validarIdentificador(cliente.direccionId)) {
    errores['modalidad'] = 'El cliente no tiene una direccion de entrega valida.';
  }

  if (!validarFecha(datos.fecha)) {
    errores['fecha'] = 'Introduce una fecha valida.';
  } else if (fechaMinima && datos.fecha < fechaMinima) {
    errores['fecha'] = 'La fecha de entrega no puede estar en el pasado.';
  }

  if (!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(datos.hora)) {
    errores['hora'] = 'Introduce una hora valida.';
  }

  if (!prioridades.includes(datos.prioridad) ||
      !prioridadDisponible(datos.prioridad)) {
    errores['prioridad'] = 'Selecciona una prioridad valida.';
  }

  if (!datos.items.length) {
    errores['items'] = 'Agrega al menos un producto.';
  }

  const ids = new Set<number>();

  for (const item of datos.items) {
    const producto = productos.find(p => p.id === item.productoId);
    const error = validarProductoPedido(producto, item.cantidad);

    if (error) {
      errores['items'] = error;
      break;
    }

    if (ids.has(item.productoId) || !validarImporte(item.precio)) {
      errores['items'] = 'Hay productos duplicados o precios invalidos.';
      break;
    }

    ids.add(item.productoId);
  }

  return errores;
}

export function validarCancelacion(
  pedido: Pedido,
  datos: CancelacionForm
): string {

  if (!validarIdentificador(pedido.id) || pedido.estado === 'Cancelado') {
    return 'El pedido no se puede cancelar.';
  }

  if (!MOTIVOS_CANCELACION.some(m => m === datos.motivo)) {
    return 'Selecciona un motivo de cancelacion valido.';
  }

  if (datos.comentario && !validarTexto(datos.comentario)) {
    return 'El comentario contiene caracteres no permitidos.';
  }

  return '';
}
