import { ClienteFormulario } from './models/cliente.model';

import {
  validarObligatorio,
  validarTelefono,
  validarCodigoPostal,
  validarNombre,
  validarDireccion,
  validarCorreo,
} from '../core/utils/validaciones';

export function validarCliente(datos: ClienteFormulario): string {

  if (!validarObligatorio(datos.nombre)) {
    return 'El nombre es obligatorio.';
  }

  if (!validarNombre(datos.nombre)) {
    return 'El nombre contiene caracteres no permitidos.';
  }

  if (datos.ap_paterno && !validarNombre(datos.ap_paterno)) {
    return 'El apellido paterno contiene caracteres no permitidos.';
  }

  if (datos.ap_materno && !validarNombre(datos.ap_materno)) {
    return 'El apellido materno contiene caracteres no permitidos.';
  }

  if (datos.telefono && !validarTelefono(datos.telefono)) {
    return 'El telefono debe contener exactamente 10 digitos.';
  }

  if (datos.correo && !validarCorreo(datos.correo)) {
    return 'El formato del correo electronico no es valido.';
  }

  if (datos.alias && !validarDireccion(datos.alias)) {
    return 'El alias contiene caracteres no permitidos.';
  }

  if (datos.calle && !validarDireccion(datos.calle)) {
    return 'La calle contiene caracteres no permitidos.';
  }

  if (datos.numero && !validarDireccion(datos.numero)) {
    return 'El numero de domicilio no es valido.';
  }

  if (datos.colonia && !validarDireccion(datos.colonia)) {
    return 'La colonia contiene caracteres no permitidos.';
  }

  if (datos.ciudad && !validarDireccion(datos.ciudad)) {
    return 'La ciudad contiene caracteres no permitidos.';
  }

  if (datos.estado_geo && !validarNombre(datos.estado_geo)) {
    return 'El estado contiene caracteres no permitidos.';
  }

  if (datos.cp && !validarCodigoPostal(datos.cp)) {
    return 'El codigo postal debe contener exactamente 5 digitos.';
  }

  if (!['', '0', '1'].includes(datos.es_principal)) {
    return 'El indicador de direccion principal no es valido.';
  }

  return '';
}
