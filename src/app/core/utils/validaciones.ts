// Validaciones compartidas del frontend.

export function validarObligatorio(valor: string): boolean {
  return valor.trim().length > 0;
}

export function validarTelefono(valor: string): boolean {
  return /^[0-9]{10}$/.test(valor);
}

export function validarCodigoPostal(valor: string): boolean {
  return /^[0-9]{5}$/.test(valor);
}

export function validarNombre(valor: string): boolean {
  return /^[\p{L} '-]+$/u.test(valor) && /\p{L}/u.test(valor);
}

export function validarDireccion(valor: string): boolean {
  return /^[\p{L}0-9 .,'#\/-]+$/u.test(valor)
    && /[\p{L}0-9]/u.test(valor);
}

export function validarCorreo(valor: string): boolean {
  return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(valor);
}

export function validarIdentificador(valor: unknown): boolean {
  if (typeof valor !== 'number' && typeof valor !== 'string') {
    return false;
  }

  if (!/^[0-9]+$/.test(String(valor))) {
    return false;
  }

  return Number.isSafeInteger(Number(valor)) && Number(valor) > 0;
}


export function validarEntero(valor: unknown, minimo = 0): boolean {
  if (typeof valor !== 'number' && typeof valor !== 'string') {
    return false;
  }

  return /^[0-9]+$/.test(String(valor))
    && Number.isSafeInteger(Number(valor))
    && Number(valor) >= minimo;
}

export function validarDecimal(valor: unknown, minimo = 0): boolean {
  if (typeof valor !== 'number' && typeof valor !== 'string') {
    return false;
  }

  return /^[0-9]+(\.[0-9]+)?$/.test(String(valor))
    && Number.isFinite(Number(valor))
    && Number(valor) >= minimo;
}


export function validarFecha(valor: string): boolean {
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(valor)) {
    return false;
  }

  const fecha = new Date(valor + 'T00:00:00Z');

  return Number.isFinite(fecha.getTime())
    && fecha.toISOString().slice(0, 10) === valor;
}

export function validarFechaHora(valor: string): boolean {
  return /^[0-9]{4}-[0-9]{2}-[0-9]{2}T([01][0-9]|2[0-3]):[0-5][0-9]$/.test(valor)
    && validarFecha(valor.slice(0, 10));
}

export function validarTexto(valor: string): boolean {
  return /^[\p{L}0-9 .,;:!?¡¿'"()%&/#\n\r-]+$/u.test(valor);
}


export function validarImporte(valor: unknown, minimo = 0): boolean {
  return validarDecimal(valor, minimo)
    && /^[0-9]+(\.[0-9]{1,2})?$/.test(String(valor));
}
