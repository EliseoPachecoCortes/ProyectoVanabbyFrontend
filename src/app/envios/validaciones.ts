import { EnvioFormulario } from './models/envio.model';

import {
  Errores,
  LIMITES,
  excede,
  primerError,
  validarCampo,
  validarIdentificador,
  validarImporte,
  validarFechaHora,
  validarObligatorio,
  validarTexto,
} from '../core/utils/validaciones';

const vacio = (valor: unknown): boolean => valor === '' || valor === null || valor === undefined;

export function validarEnvioCampos(d: EnvioFormulario, editando: boolean): Errores {
  const e: Errores = {};

  validarCampo(e, 'envio_id',
    [editando && !validarIdentificador(d.envio_id), 'El identificador del envío no es válido.']);

  validarCampo(e, 'pedido_id',
    [!validarIdentificador(d.pedido_id), 'El pedido es obligatorio: selecciona un pedido válido.']);

  validarCampo(e, 'direccion_id',
    [!validarIdentificador(d.direccion_id), 'La dirección es obligatoria: selecciona una dirección válida.']);

  validarCampo(e, 'empleado_id',
    [!!d.empleado_id && !validarIdentificador(d.empleado_id), 'El empleado seleccionado no es válido.']);

  validarCampo(e, 'costo_envio',
    [!vacio(d.costo_envio) && !validarImporte(d.costo_envio),
      'El costo debe ser no negativo, con hasta dos decimales y un valor razonable.']);

  validarCampo(e, 'fecha_salida',
    [!!d.fecha_salida && !validarFechaHora(d.fecha_salida), 'La fecha de salida no es válida.']);

  validarCampo(e, 'fecha_entrega_real',
    [!!d.fecha_entrega_real && !validarFechaHora(d.fecha_entrega_real), 'La fecha de entrega no es válida.'],
    [!!d.fecha_entrega_real && !d.fecha_salida, 'Registra primero la fecha de salida.'],
    [!!d.fecha_entrega_real && d.fecha_entrega_real < d.fecha_salida, 'La entrega no puede ser anterior a la salida.']);

  validarCampo(e, 'notas',
    [validarObligatorio(d.notas) && !validarTexto(d.notas), 'Las notas contienen caracteres no permitidos.'],
    [excede(d.notas, LIMITES.notas), `Las notas no deben superar los ${LIMITES.notas} caracteres.`]);

  return e;
}

export function validarEnvio(datos: EnvioFormulario, editando: boolean): string {
  return primerError(validarEnvioCampos(datos, editando));
}

export function validarEstadoEnvioCampos(
  id: unknown,
  datos: { estado: string; notas: string }
): Errores {
  const e: Errores = {};

  validarCampo(e, 'envio_id',
    [!validarIdentificador(id), 'El identificador del envío no es válido.']);

  validarCampo(e, 'estado',
    [!['Pendiente', 'En camino', 'Entregado'].includes(datos.estado), 'El estado es obligatorio: selecciona un estado válido.']);

  validarCampo(e, 'notas',
    [validarObligatorio(datos.notas) && !validarTexto(datos.notas), 'Las notas contienen caracteres no permitidos.'],
    [excede(datos.notas, LIMITES.notas), `Las notas no deben superar los ${LIMITES.notas} caracteres.`]);

  return e;
}

export function validarEstadoEnvio(
  id: unknown,
  datos: { estado: string; notas: string }
): string {
  return primerError(validarEstadoEnvioCampos(id, datos));
}
