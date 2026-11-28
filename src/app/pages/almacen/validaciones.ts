import {
  InsumoForm,
  UnidadMedida,
} from '../../core/models/almacen.models';

import {
  validarObligatorio,
  validarIdentificador,
  validarDecimal,
  validarImporte,
  validarFecha,
  validarDireccion,
} from '../../core/utils/validaciones';

export function validarInsumo(
  datos: InsumoForm,
  categorias: string[],
  unidades: UnidadMedida[]
): string {

  if (!validarObligatorio(datos.nombre)) {
    return 'El nombre del insumo es obligatorio.';
  }

  if (!validarDireccion(datos.nombre) ||
      !/\p{L}/u.test(datos.nombre)) {
    return 'El nombre contiene caracteres no permitidos.';
  }

  if (!categorias.includes(datos.categoria)) {
    return 'Selecciona una categoria valida.';
  }

  if (!validarIdentificador(datos.unidadId) ||
      !unidades.some(u => u.id === datos.unidadId)) {
    return 'Selecciona una unidad de medida valida.';
  }

  if (!validarDecimal(datos.cantidad)) {
    return 'La cantidad debe ser un numero no negativo.';
  }

  if (!validarDecimal(datos.minimo)) {
    return 'El stock minimo debe ser un numero no negativo.';
  }

  if (datos.costo != null && !validarImporte(datos.costo)) {
    return 'El costo debe ser no negativo y tener hasta dos decimales.';
  }

  if (datos.caducidad && !validarFecha(datos.caducidad)) {
    return 'La fecha de caducidad no es valida.';
  }

  return '';
}
