import {
  Errores,
  LIMITES,
  excede,
  primerError,
  validarCampo,
  validarFecha,
} from '../../core/utils/validaciones';

export function validarPeriodo(grupo: string, periodo: string): boolean {
  return ['pedidos', 'clientes', 'almacen'].includes(grupo)
    && ['hoy', 'semana', 'mes', 'custom'].includes(periodo);
}

export function validarFolio(valor: string): boolean {
  return /^#?[A-Za-z0-9_-]+$/.test(valor)
    && !excede(valor, LIMITES.folio);
}

export function validarOpcion(
  valor: string,
  opciones: string[]
): boolean {
  return valor === '' || opciones.includes(valor);
}

export function validarBusquedaAuditoriaCampos(
  busqueda: string,
  fecha: string,
  rol: string,
  modulo: string,
  roles: string[],
  modulos: string[]
): Errores {
  const e: Errores = {};

  validarCampo(e, 'busqueda',
    [!!busqueda && !/^[\p{L}\p{M}0-9 .,'’@_#:/+-]+$/u.test(busqueda), 'La búsqueda contiene caracteres no permitidos.'],
    [excede(busqueda, LIMITES.busqueda), `La búsqueda no debe superar los ${LIMITES.busqueda} caracteres.`]);

  validarCampo(e, 'fecha',
    [!!fecha && !validarFecha(fecha), 'La fecha seleccionada no es válida.']);

  validarCampo(e, 'rol',
    [!validarOpcion(rol, roles), 'Selecciona un rol válido.']);

  validarCampo(e, 'modulo',
    [!validarOpcion(modulo, modulos), 'Selecciona un módulo válido.']);

  return e;
}

export function validarBusquedaAuditoria(
  busqueda: string,
  fecha: string,
  rol: string,
  modulo: string,
  roles: string[],
  modulos: string[]
): string {
  return primerError(validarBusquedaAuditoriaCampos(busqueda, fecha, rol, modulo, roles, modulos));
}
