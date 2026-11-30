import { PagoFormulario } from './models/pago.model';

import {
  Errores,
  LIMITES,
  codigoValido,
  excede,
  primerError,
  validarCampo,
  validarIdentificador,
  validarImporte,
  validarEntero,
  validarFecha,
  validarObligatorio,
  validarNombreComercial,
  validarRFC,
} from '../core/utils/validaciones';

export function validarPagoCampos(
  d: PagoFormulario,
  metodo: string,
  saldo: unknown
): Errores {
  const e: Errores = {};
  const haySaldo = saldo != null && saldo !== '';

  validarCampo(e, 'venta_id',
    [!validarIdentificador(d.venta_id), 'La venta es obligatoria: selecciona una venta válida.']);

  validarCampo(e, 'metodo_pago_id',
    [!validarIdentificador(d.metodo_pago_id), 'El método de pago es obligatorio: selecciona uno válido.']);

  validarCampo(e, 'monto',
    [!validarImporte(d.monto, LIMITES.montoMin), 'El monto debe ser mayor que cero, con hasta dos decimales y un valor razonable.'],
    [haySaldo && !validarImporte(saldo), 'El saldo de la venta no es válido.'],
    [haySaldo && Number(d.monto) > Number(saldo), 'El pago no puede superar el saldo pendiente.']);

  validarCampo(e, 'efectivo_recibido',
    [metodo === 'efectivo' && !validarImporte(d.efectivo_recibido), 'Introduce una cantidad de efectivo válida.'],
    [metodo === 'efectivo' && Number(d.efectivo_recibido) < Number(d.monto), 'El efectivo recibido es insuficiente.']);

  validarCampo(e, 'referencia_transferencia',
    [metodo === 'transferencia' && !codigoValido(d.referencia_transferencia, LIMITES.referencia),
      'La referencia de transferencia es obligatoria (letras, números y guiones).']);

  if (d.requiere_factura) {
    validarCampo(e, 'rfc',
      [!validarRFC(d.rfc), 'El formato del RFC no es válido.']);

    validarCampo(e, 'razon_social',
      [!validarObligatorio(d.razon_social), 'El nombre o razón social es obligatorio.'],
      [!validarNombreComercial(d.razon_social), 'El nombre o razón social contiene caracteres no permitidos.'],
      [excede(d.razon_social, LIMITES.razonSocial), `La razón social no debe superar los ${LIMITES.razonSocial} caracteres.`]);

    validarCampo(e, 'uso_cfdi',
      [!['G03', 'S01'].includes(d.uso_cfdi), 'Selecciona un uso de CFDI válido.']);
  }

  return e;
}

export function validarPago(
  datos: PagoFormulario,
  metodo: string,
  saldo: unknown
): string {
  return primerError(validarPagoCampos(datos, metodo, saldo));
}

interface DatosExportacion {
  fecha_desde: string;
  fecha_hasta: string;
  formato_exportacion: string;
  cliente: boolean;
  estado_venta: boolean;
  pedido: boolean;
  monto: boolean;
  fecha: boolean;
  indicadores: boolean;
  metodo_pago: boolean;
}

export function validarExportacionCampos(d: DatosExportacion): Errores {
  const e: Errores = {};

  validarCampo(e, 'fecha_desde',
    [!validarFecha(d.fecha_desde), 'La fecha inicial es obligatoria y debe ser válida.']);

  validarCampo(e, 'fecha_hasta',
    [!validarFecha(d.fecha_hasta), 'La fecha final es obligatoria y debe ser válida.'],
    [d.fecha_desde > d.fecha_hasta, 'La fecha inicial no puede ser posterior a la final.']);

  validarCampo(e, 'formato_exportacion',
    [!['pdf', 'xlsx', 'csv'].includes(d.formato_exportacion), 'Selecciona un formato válido.']);

  validarCampo(e, 'datos',
    [![d.cliente, d.estado_venta, d.pedido, d.monto, d.fecha, d.indicadores, d.metodo_pago].some(v => v === true),
      'Selecciona al menos un dato para exportar.']);

  return e;
}

export function validarExportacion(datos: DatosExportacion): string {
  return primerError(validarExportacionCampos(datos));
}

export function validarTicketCampos(
  impresora: string,
  copias: unknown,
  papel: string
): Errores {
  const e: Errores = {};

  validarCampo(e, 'impresora',
    [!['termica', 'estandar'].includes(impresora), 'Selecciona una impresora válida.']);

  validarCampo(e, 'copias',
    [!validarEntero(copias, LIMITES.copiasMin, LIMITES.copiasMax), `La cantidad de copias debe ser un entero de ${LIMITES.copiasMin} a ${LIMITES.copiasMax}.`]);

  validarCampo(e, 'papel',
    [!['58', '80'].includes(papel), 'Selecciona un tamaño de papel válido.']);

  return e;
}

export function validarTicket(
  impresora: string,
  copias: unknown,
  papel: string
): string {
  return primerError(validarTicketCampos(impresora, copias, papel));
}
