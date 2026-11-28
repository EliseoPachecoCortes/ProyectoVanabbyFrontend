import {
  validarIdentificador,
  validarDecimal,
  validarFechaHora,
  validarTexto,
} from '../core/utils/validaciones';

interface DatosEnvio {
  envio_id: string;
  pedido_id: string;
  direccion_id: string;
  empleado_id: string;
  costo_envio: string | number;
  fecha_salida: string;
  fecha_entrega_real: string;
  notas: string;
}

export function validarEnvio(datos: DatosEnvio, editando: boolean): string {

  if (editando && !validarIdentificador(datos.envio_id)) {
    return 'El identificador del envio no es valido.';
  }

  if (!validarIdentificador(datos.pedido_id)) {
    return 'Selecciona un pedido valido.';
  }

  if (!validarIdentificador(datos.direccion_id)) {
    return 'Selecciona una direccion valida.';
  }

  if (datos.empleado_id && !validarIdentificador(datos.empleado_id)) {
    return 'El empleado seleccionado no es valido.';
  }

  if (datos.costo_envio !== '' && datos.costo_envio != null &&
      (!validarDecimal(datos.costo_envio) ||
       !/^[0-9]+(\.[0-9]{1,2})?$/.test(String(datos.costo_envio)))) {
    return 'El costo debe ser no negativo y tener hasta dos decimales.';
  }

  if (datos.fecha_salida && !validarFechaHora(datos.fecha_salida)) {
    return 'La fecha de salida no es valida.';
  }

  if (datos.fecha_entrega_real && !validarFechaHora(datos.fecha_entrega_real)) {
    return 'La fecha de entrega no es valida.';
  }

  if (datos.fecha_entrega_real && !datos.fecha_salida) {
    return 'Registra primero la fecha de salida.';
  }

  if (datos.fecha_entrega_real &&
      datos.fecha_entrega_real < datos.fecha_salida) {
    return 'La entrega no puede ser anterior a la salida.';
  }

  if (datos.notas && !validarTexto(datos.notas)) {
    return 'Las notas contienen caracteres no permitidos.';
  }

  return '';
}

export function validarEstadoEnvio(
  id: unknown,
  datos: { estado: string; notas: string }
): string {

  if (!validarIdentificador(id)) {
    return 'El identificador del envio no es valido.';
  }

  if (!['Pendiente', 'En camino', 'Entregado'].includes(datos.estado)) {
    return 'Selecciona un estado valido.';
  }

  if (datos.notas && !validarTexto(datos.notas)) {
    return 'Las notas contienen caracteres no permitidos.';
  }

  return '';
}
