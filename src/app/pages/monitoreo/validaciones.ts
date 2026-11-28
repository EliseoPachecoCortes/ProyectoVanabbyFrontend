import { validarFecha } from '../../core/utils/validaciones';

export function validarPeriodo(grupo: string, periodo: string): boolean {
  return ['pedidos', 'clientes', 'almacen'].includes(grupo)
    && ['hoy', 'semana', 'mes', 'custom'].includes(periodo);
}

export function validarFolio(valor: string): boolean {
  return /^#?[A-Za-z0-9_-]+$/.test(valor);
}

export function validarOpcion(
  valor: string,
  opciones: string[]
): boolean {
  return valor === '' || opciones.includes(valor);
}

export function validarBusquedaAuditoria(
  busqueda: string,
  fecha: string,
  rol: string,
  modulo: string,
  roles: string[],
  modulos: string[]
): string {

  if (busqueda &&
      !/^[\p{L}0-9 .,'@_#:/+-]+$/u.test(busqueda)) {
    return 'La busqueda contiene caracteres no permitidos.';
  }

  if (fecha && !validarFecha(fecha)) {
    return 'La fecha seleccionada no es valida.';
  }

  if (!validarOpcion(rol, roles)) {
    return 'Selecciona un rol valido.';
  }

  if (!validarOpcion(modulo, modulos)) {
    return 'Selecciona un modulo valido.';
  }

  return '';
}
