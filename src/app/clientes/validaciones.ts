import { ClienteFormulario } from './models/cliente.model';

import {
  Errores,
  LIMITES,
  excede,
  hayTexto,
  primerError,
  tieneEspaciosEnExtremos,
  validarCampo,
  validarObligatorio,
  validarTelefono,
  validarCodigoPostal,
  validarNombre,
  validarDireccion,
  validarCalle,
  validarCorreo,
} from '../core/utils/validaciones';

/** Errores por campo (vacío = válido). Los opcionales solo se validan si traen contenido. */
export function validarClienteCampos(d: ClienteFormulario): Errores {
  const e: Errores = {};

  validarCampo(e, 'nombre',
    [!validarObligatorio(d.nombre), 'El nombre es obligatorio.'],
    [!validarNombre(d.nombre), 'El nombre contiene caracteres no permitidos.'],
    [excede(d.nombre, LIMITES.nombre), `El nombre no debe superar ${LIMITES.nombre} caracteres.`]);

  validarCampo(e, 'ap_paterno',
    [validarObligatorio(d.ap_paterno) && !validarNombre(d.ap_paterno), 'El apellido paterno contiene caracteres no permitidos.'],
    [excede(d.ap_paterno, LIMITES.apellido), `El apellido paterno no debe superar ${LIMITES.apellido} caracteres.`]);

  validarCampo(e, 'ap_materno',
    [validarObligatorio(d.ap_materno) && !validarNombre(d.ap_materno), 'El apellido materno contiene caracteres no permitidos.'],
    [excede(d.ap_materno, LIMITES.apellido), `El apellido materno no debe superar ${LIMITES.apellido} caracteres.`]);

  validarCampo(e, 'telefono',
    [hayTexto(d.telefono) && !validarTelefono(d.telefono), 'El teléfono debe contener exactamente 10 dígitos, sin espacios ni símbolos.']);

  validarCampo(e, 'correo',
    [!!d.correo && tieneEspaciosEnExtremos(d.correo), 'El correo no debe tener espacios al inicio ni al final.'],
    [validarObligatorio(d.correo) && !validarCorreo(d.correo), 'El formato del correo electrónico no es válido.'],
    [excede(d.correo, LIMITES.correo), `El correo no debe superar ${LIMITES.correo} caracteres.`]);

  validarCampo(e, 'alias',
    [validarObligatorio(d.alias) && !validarDireccion(d.alias), 'El alias contiene caracteres no permitidos.'],
    [excede(d.alias, LIMITES.alias), `El alias no debe superar ${LIMITES.alias} caracteres.`]);

  const hayDomicilio = [d.numero, d.colonia, d.ciudad, d.estado_geo, d.cp].some(v => validarObligatorio(v));

  validarCampo(e, 'calle',
    [hayDomicilio && !validarObligatorio(d.calle), 'La calle es obligatoria si capturas un domicilio.'],
    [validarObligatorio(d.calle) && !validarCalle(d.calle), 'La calle contiene caracteres no permitidos o no incluye letras.'],
    [excede(d.calle, LIMITES.calle), `La calle no debe superar ${LIMITES.calle} caracteres.`]);

  validarCampo(e, 'numero',
    [validarObligatorio(d.numero) && !validarDireccion(d.numero), 'El número de domicilio no es válido.'],
    [excede(d.numero, LIMITES.numero), `El número de domicilio no debe superar ${LIMITES.numero} caracteres.`]);

  validarCampo(e, 'colonia',
    [validarObligatorio(d.colonia) && !validarDireccion(d.colonia), 'La colonia contiene caracteres no permitidos.'],
    [excede(d.colonia, LIMITES.colonia), `La colonia no debe superar ${LIMITES.colonia} caracteres.`]);

  validarCampo(e, 'ciudad',
    [validarObligatorio(d.ciudad) && !validarDireccion(d.ciudad), 'La ciudad contiene caracteres no permitidos.'],
    [excede(d.ciudad, LIMITES.ciudad), `La ciudad no debe superar ${LIMITES.ciudad} caracteres.`]);

  validarCampo(e, 'estado_geo',
    [validarObligatorio(d.estado_geo) && !validarNombre(d.estado_geo), 'El estado contiene caracteres no permitidos.'],
    [excede(d.estado_geo, LIMITES.estado), `El estado no debe superar ${LIMITES.estado} caracteres.`]);

  validarCampo(e, 'cp',
    [hayTexto(d.cp) && !validarCodigoPostal(d.cp), 'El código postal debe contener exactamente 5 dígitos, sin espacios ni símbolos.']);

  validarCampo(e, 'es_principal',
    [!['', '0', '1'].includes(d.es_principal), 'El indicador de dirección principal no es válido.']);

  return e;
}

/** Primer error, o '' si es válido (compatibilidad). */
export function validarCliente(datos: ClienteFormulario): string {
  return primerError(validarClienteCampos(datos));
}
