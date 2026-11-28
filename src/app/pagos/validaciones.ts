import {
  validarIdentificador,
  validarImporte,
  validarEntero,
  validarFecha,
  validarObligatorio,
  validarTexto,
} from '../core/utils/validaciones';

interface DatosPago {
  venta_id: string;
  metodo_pago_id: string;
  monto: string | number;
  efectivo_recibido: string | number;
  referencia_transferencia: string;
  requiere_factura: boolean;
  rfc: string;
  razon_social: string;
  uso_cfdi: string;
}

export function validarPago(
  datos: DatosPago,
  metodo: string,
  saldo: unknown
): string {

  if (!validarIdentificador(datos.venta_id)) {
    return 'Selecciona una venta valida.';
  }

  if (!validarIdentificador(datos.metodo_pago_id)) {
    return 'Selecciona un metodo de pago valido.';
  }

  if (!validarImporte(datos.monto, 0.01)) {
    return 'El monto debe ser mayor que cero y tener hasta dos decimales.';
  }

  if (saldo != null && saldo !== '') {
    if (!validarImporte(saldo)) {
      return 'El saldo de la venta no es valido.';
    }

    if (Number(datos.monto) > Number(saldo)) {
      return 'El pago no puede superar el saldo pendiente.';
    }
  }

  if (metodo === 'efectivo') {
    if (!validarImporte(datos.efectivo_recibido)) {
      return 'Introduce una cantidad de efectivo valida.';
    }

    if (Number(datos.efectivo_recibido) < Number(datos.monto)) {
      return 'El efectivo recibido es insuficiente.';
    }
  }

  if (metodo === 'transferencia' &&
      !/^[A-Za-z0-9_-]{1,100}$/.test(datos.referencia_transferencia)) {
    return 'Introduce una referencia de transferencia valida.';
  }

  if (datos.requiere_factura) {
    if (!/^[A-ZÑ&]{3,4}[0-9]{6}[A-Z0-9]{3}$/i.test(datos.rfc)) {
      return 'El formato del RFC no es valido.';
    }

    if (!validarObligatorio(datos.razon_social) ||
        !validarTexto(datos.razon_social)) {
      return 'Introduce un nombre o razon social valido.';
    }

    if (!['G03', 'S01'].includes(datos.uso_cfdi)) {
      return 'Selecciona un uso de CFDI valido.';
    }
  }

  return '';
}

export function validarExportacion(datos: {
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
}): string {

  if (!validarFecha(datos.fecha_desde) ||
      !validarFecha(datos.fecha_hasta)) {
    return 'Selecciona fechas validas.';
  }

  if (datos.fecha_desde > datos.fecha_hasta) {
    return 'La fecha inicial no puede ser posterior a la final.';
  }

  if (!['pdf', 'xlsx', 'csv'].includes(datos.formato_exportacion)) {
    return 'Selecciona un formato valido.';
  }

  if (![datos.cliente, datos.estado_venta, datos.pedido,
        datos.monto, datos.fecha, datos.indicadores,
        datos.metodo_pago].some(v => v === true)) {
    return 'Selecciona al menos un dato para exportar.';
  }

  return '';
}

export function validarTicket(
  impresora: string,
  copias: unknown,
  papel: string
): string {

  if (!['termica', 'estandar'].includes(impresora)) {
    return 'Selecciona una impresora valida.';
  }

  if (!validarEntero(copias, 1)) {
    return 'La cantidad de copias debe ser un entero positivo.';
  }

  if (!['58', '80'].includes(papel)) {
    return 'Selecciona un tamano de papel valido.';
  }

  return '';
}
