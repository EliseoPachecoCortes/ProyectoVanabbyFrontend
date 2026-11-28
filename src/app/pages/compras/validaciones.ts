import {
  Compra,
  LineaOrden,
  ProveedorForm,
  RecepcionLinea,
} from '../../core/models/compras.models';

import {
  validarObligatorio,
  validarNombre,
  validarTelefono,
  validarCorreo,
  validarDireccion,
  validarCodigoPostal,
  validarTexto,
  validarIdentificador,
  validarDecimal,
  validarFecha,
} from '../../core/utils/validaciones';

import { aISO } from '../../core/utils/fechas';

export function validarProveedor(datos: ProveedorForm): string {

  if (!validarObligatorio(datos.nombre) ||
      !/^[\p{L}0-9 .,'()&-]+$/u.test(datos.nombre) ||
      !/\p{L}/u.test(datos.nombre)) {
    return 'Introduce un nombre de proveedor valido.';
  }

  if (datos.contacto && !validarNombre(datos.contacto)) {
    return 'El nombre del contacto contiene caracteres no permitidos.';
  }

  if (datos.telefono && !validarTelefono(datos.telefono)) {
    return 'El telefono debe contener exactamente 10 digitos.';
  }

  if (datos.correo && !validarCorreo(datos.correo)) {
    return 'El formato del correo no es valido.';
  }

  const direccion = [
    datos.calle,
    datos.colonia,
    datos.numExt,
    datos.numInt,
    datos.municipio,
  ];

  if (direccion.some(v => v && !validarDireccion(v))) {
    return 'La direccion contiene caracteres no permitidos.';
  }

  if (datos.estado && !validarNombre(datos.estado)) {
    return 'El estado contiene caracteres no permitidos.';
  }

  if (datos.cp && !validarCodigoPostal(datos.cp)) {
    return 'El codigo postal debe contener exactamente 5 digitos.';
  }

  if (datos.notas && !validarTexto(datos.notas)) {
    return 'Las notas contienen caracteres no permitidos.';
  }

  return '';
}

export function validarOrden(
  proveedorId: string,
  fecha: string,
  lineas: LineaOrden[]
): string {

  if (!validarIdentificador(proveedorId)) {
    return 'Selecciona un proveedor valido.';
  }

  if (fecha && (!validarFecha(fecha) || fecha < aISO(new Date()))) {
    return 'La fecha esperada de entrega no es valida.';
  }

  if (!lineas.length) {
    return 'Agrega al menos un insumo a la orden.';
  }

  for (const linea of lineas) {
    if (!validarIdentificador(linea.ingredienteId)) {
      return 'Hay un insumo con identificador invalido.';
    }

    if (!validarDecimal(linea.cantidad) || Number(linea.cantidad) <= 0) {
      return 'Las cantidades deben ser mayores que cero.';
    }
  }

  return '';
}

export function validarRecepcion(
  compra: Compra,
  lineas: RecepcionLinea[]
): string {

  if (!validarIdentificador(compra.id) ||
      compra.estado !== 'Pendiente') {
    return 'La compra no se puede recibir.';
  }

  if (!lineas.length || lineas.length !== compra.detalles.length) {
    return 'La recepcion debe incluir todos los insumos de la compra.';
  }

  const ids = new Set<number>();

  for (const linea of lineas) {
    if (!validarIdentificador(linea.ingredienteId) ||
        ids.has(linea.ingredienteId) ||
        !compra.detalles.some(d => d.ingredienteId === linea.ingredienteId)) {
      return 'Hay insumos invalidos o duplicados en la recepcion.';
    }

    ids.add(linea.ingredienteId);

    if (!/^[A-Za-z0-9_-]{1,50}$/.test(linea.numeroLote)) {
      return 'Introduce un numero de lote valido.';
    }

    if (linea.fechaCaducidad && !validarFecha(linea.fechaCaducidad)) {
      return 'La fecha de caducidad no es valida.';
    }
  }

  return '';
}
