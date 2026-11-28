import {
  validarObligatorio,
  validarIdentificador,
  validarEntero,
  validarDecimal,
} from '../core/utils/validaciones';

interface DatosProducto {
  sku: string;
  nombre: string;
  descripcion: string;
  categoria_id: string;
  precio: string | number;
  tiempo_preparacion_min: string | number;
  stock_disponible: string | number;
  stock_minimo: string | number;
}

export function validarProducto(datos: DatosProducto): string {

  if (!/^[A-Za-z0-9_-]{1,30}$/.test(datos.sku)) {
    return 'El SKU debe contener letras, numeros, guiones o guiones bajos.';
  }

  if (!validarObligatorio(datos.nombre)) {
    return 'El nombre del producto es obligatorio.';
  }

  if (!/^[\p{L}0-9 .,'()-]+$/u.test(datos.nombre)
      || !/[\p{L}]/u.test(datos.nombre)) {
    return 'El nombre del producto contiene caracteres no permitidos.';
  }

  if (datos.nombre.length > 150) {
    return 'El nombre no debe superar los 150 caracteres.';
  }

  if (datos.descripcion &&
      !/^[\p{L}0-9 .,;:!?¡¿'"()%&/\n\r-]+$/u.test(datos.descripcion)) {
    return 'La descripcion contiene caracteres no permitidos.';
  }

  if (datos.categoria_id && !validarIdentificador(datos.categoria_id)) {
    return 'La categoria no es valida.';
  }

  if (!validarDecimal(datos.precio) ||
      !/^[0-9]+(\.[0-9]{1,2})?$/.test(String(datos.precio))) {
    return 'El precio debe ser positivo o cero y tener hasta dos decimales.';
  }

  if (datos.tiempo_preparacion_min !== '' &&
      datos.tiempo_preparacion_min != null &&
      !validarEntero(datos.tiempo_preparacion_min)) {
    return 'El tiempo de preparacion debe ser un entero no negativo.';
  }

  if (!validarEntero(datos.stock_disponible)) {
    return 'El stock disponible debe ser un entero no negativo.';
  }

  if (!validarEntero(datos.stock_minimo)) {
    return 'El stock minimo debe ser un entero no negativo.';
  }

  return '';
}
