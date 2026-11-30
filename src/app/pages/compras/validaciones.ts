import {
  Compra,
  LineaOrden,
  ProveedorForm,
  RecepcionLinea,
} from '../../core/models/compras.models';

import {
  Errores,
  LIMITES,
  codigoValido,
  excede,
  hayTexto,
  mismoTexto,
  primerError,
  tieneEspaciosEnExtremos,
  validarCampo,
  validarObligatorio,
  validarNombre,
  validarNombreComercial,
  validarTelefono,
  validarCorreo,
  validarDireccion,
  validarCalle,
  validarCodigoPostal,
  validarTexto,
  validarIdentificador,
  validarDecimal,
  validarFecha,
} from '../../core/utils/validaciones';

import { aISO } from '../../core/utils/fechas';

/**
 * Errores por campo (vacío = válido).
 * `existentes` e `idActual` sirven para detectar un proveedor con el mismo nombre (al editar se ignora el propio).
 */
export function validarProveedorCampos(
  d: ProveedorForm,
  existentes: { id: number; nombre: string }[] = [],
  idActual?: number
): Errores {
  const e: Errores = {};

  validarCampo(e, 'nombre',
    [!validarObligatorio(d.nombre), 'El nombre del proveedor es obligatorio.'],
    [!validarNombreComercial(d.nombre), 'El nombre del proveedor contiene caracteres no permitidos.'],
    [excede(d.nombre, LIMITES.nombreProveedor), `El nombre del proveedor no debe superar los ${LIMITES.nombreProveedor} caracteres.`],
    [existentes.some(x => x.id !== idActual && mismoTexto(x.nombre, d.nombre)), 'Ya existe un proveedor con ese nombre.']);

  validarCampo(e, 'contacto',
    [validarObligatorio(d.contacto) && !validarNombre(d.contacto), 'El nombre del contacto contiene caracteres no permitidos.'],
    [excede(d.contacto, LIMITES.nombre), `El nombre del contacto no debe superar los ${LIMITES.nombre} caracteres.`]);

  validarCampo(e, 'telefono',
    [hayTexto(d.telefono) && !validarTelefono(d.telefono), 'El teléfono debe contener exactamente 10 dígitos, sin espacios ni símbolos.']);

  validarCampo(e, 'correo',
    [!!d.correo && tieneEspaciosEnExtremos(d.correo), 'El correo no debe tener espacios al inicio ni al final.'],
    [validarObligatorio(d.correo) && !validarCorreo(d.correo), 'El formato del correo no es válido.'],
    [excede(d.correo, LIMITES.correo), `El correo no debe superar los ${LIMITES.correo} caracteres.`]);

  const hayDomicilio = [d.colonia, d.numExt, d.numInt, d.municipio, d.estado, d.cp].some(v => validarObligatorio(v));

  validarCampo(e, 'calle',
    [hayDomicilio && !validarObligatorio(d.calle), 'La calle es obligatoria si capturas un domicilio.'],
    [validarObligatorio(d.calle) && !validarCalle(d.calle), 'La calle contiene caracteres no permitidos o no incluye letras.'],
    [excede(d.calle, LIMITES.calle), `La calle no debe superar los ${LIMITES.calle} caracteres.`]);

  validarCampo(e, 'colonia',
    [validarObligatorio(d.colonia) && !validarDireccion(d.colonia), 'La colonia contiene caracteres no permitidos.'],
    [excede(d.colonia, LIMITES.colonia), `La colonia no debe superar los ${LIMITES.colonia} caracteres.`]);

  validarCampo(e, 'numExt',
    [validarObligatorio(d.numExt) && !validarDireccion(d.numExt), 'El número exterior contiene caracteres no permitidos.'],
    [excede(d.numExt, LIMITES.numero), `El número exterior no debe superar los ${LIMITES.numero} caracteres.`]);

  validarCampo(e, 'numInt',
    [validarObligatorio(d.numInt) && !validarDireccion(d.numInt), 'El número interior contiene caracteres no permitidos.'],
    [excede(d.numInt, LIMITES.numero), `El número interior no debe superar los ${LIMITES.numero} caracteres.`]);

  validarCampo(e, 'municipio',
    [validarObligatorio(d.municipio) && !validarDireccion(d.municipio), 'El municipio contiene caracteres no permitidos.'],
    [excede(d.municipio, LIMITES.ciudad), `El municipio no debe superar los ${LIMITES.ciudad} caracteres.`]);

  validarCampo(e, 'estado',
    [validarObligatorio(d.estado) && !validarNombre(d.estado), 'El estado contiene caracteres no permitidos.'],
    [excede(d.estado, LIMITES.estado), `El estado no debe superar los ${LIMITES.estado} caracteres.`]);

  validarCampo(e, 'cp',
    [hayTexto(d.cp) && !validarCodigoPostal(d.cp), 'El código postal debe contener exactamente 5 dígitos, sin espacios ni símbolos.']);

  validarCampo(e, 'notas',
    [validarObligatorio(d.notas) && !validarTexto(d.notas), 'Las notas contienen caracteres no permitidos.'],
    [excede(d.notas, LIMITES.notas), `Las notas no deben superar los ${LIMITES.notas} caracteres.`]);

  return e;
}

export function validarProveedor(datos: ProveedorForm): string {
  return primerError(validarProveedorCampos(datos));
}

export function validarOrdenCampos(
  proveedorId: string,
  fecha: string,
  lineas: LineaOrden[]
): Errores {
  const e: Errores = {};

  validarCampo(e, 'proveedor',
    [!validarIdentificador(proveedorId), 'El proveedor es obligatorio: selecciona un proveedor válido.']);

  validarCampo(e, 'fecha',
    [!!fecha && (!validarFecha(fecha) || fecha < aISO(new Date())), 'La fecha esperada de entrega no es válida.']);

  const ids = new Set<number>();
  let idInvalido = false;
  let duplicado = false;
  let cantidadInvalida = false;

  for (const linea of lineas) {
    if (!validarIdentificador(linea.ingredienteId)) idInvalido = true;
    if (ids.has(linea.ingredienteId)) duplicado = true;
    ids.add(linea.ingredienteId);
    if (!validarDecimal(linea.cantidad, 0, LIMITES.cantidadInsumoMax) || Number(linea.cantidad) <= 0) cantidadInvalida = true;
  }

  validarCampo(e, 'lineas',
    [!lineas.length, 'Agrega al menos un insumo a la orden.'],
    [lineas.length > LIMITES.lineasMax, `La orden no puede tener más de ${LIMITES.lineasMax} insumos.`],
    [idInvalido, 'Hay un insumo con identificador inválido.'],
    [duplicado, 'Hay insumos duplicados en la orden.'],
    [cantidadInvalida, 'Las cantidades deben ser mayores que cero y razonables.']);

  return e;
}

export function validarOrden(
  proveedorId: string,
  fecha: string,
  lineas: LineaOrden[]
): string {
  return primerError(validarOrdenCampos(proveedorId, fecha, lineas));
}

export function validarRecepcionCampos(
  compra: Compra,
  lineas: RecepcionLinea[]
): Errores {
  const e: Errores = {};

  validarCampo(e, 'compra',
    [!validarIdentificador(compra.id) || compra.estado !== 'Pendiente', 'La compra no se puede recibir.']);

  const ids = new Set<number>();
  let insumoInvalido = false;
  let loteInvalido = false;
  let caducidadInvalida = false;
  const hoy = aISO(new Date());

  for (const linea of lineas) {
    if (!validarIdentificador(linea.ingredienteId) ||
        ids.has(linea.ingredienteId) ||
        !compra.detalles.some(d => d.ingredienteId === linea.ingredienteId)) {
      insumoInvalido = true;
    }

    ids.add(linea.ingredienteId);

    if (!codigoValido(linea.numeroLote, LIMITES.lote)) loteInvalido = true;

    if (linea.fechaCaducidad && (!validarFecha(linea.fechaCaducidad) || linea.fechaCaducidad < hoy)) {
      caducidadInvalida = true;
    }
  }

  validarCampo(e, 'lineas',
    [!lineas.length || lineas.length !== compra.detalles.length, 'La recepción debe incluir todos los insumos de la compra.'],
    [insumoInvalido, 'Hay insumos inválidos o duplicados en la recepción.']);

  validarCampo(e, 'lote',
    [loteInvalido, 'El número de lote es obligatorio en cada insumo (letras, números y guiones).']);

  validarCampo(e, 'caducidad',
    [caducidadInvalida, 'Una fecha de caducidad no es válida o ya pasó.']);

  return e;
}

export function validarRecepcion(
  compra: Compra,
  lineas: RecepcionLinea[]
): string {
  return primerError(validarRecepcionCampos(compra, lineas));
}
