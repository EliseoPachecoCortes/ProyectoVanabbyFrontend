import {
  Errores,
  LIMITES,
  codigoValido,
  excede,
  primerError,
  validarCampo,
  validarObligatorio,
  validarIdentificador,
  validarEntero,
  validarImporte,
  validarNombreComercial,
  validarTexto,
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

const vacio = (valor: unknown): boolean => valor === '' || valor === null || valor === undefined;

export function validarProductoCampos(d: DatosProducto): Errores {
  const e: Errores = {};

  validarCampo(e, 'sku',
    [!codigoValido(d.sku, LIMITES.sku),
      `El SKU es obligatorio: hasta ${LIMITES.sku} caracteres (letras, números, guiones o guiones bajos).`]);

  validarCampo(e, 'nombre',
    [!validarObligatorio(d.nombre), 'El nombre del producto es obligatorio.'],
    [!validarNombreComercial(d.nombre), 'El nombre del producto contiene caracteres no permitidos.'],
    [excede(d.nombre, LIMITES.nombreProducto), `El nombre no debe superar los ${LIMITES.nombreProducto} caracteres.`]);

  validarCampo(e, 'descripcion',
    [validarObligatorio(d.descripcion) && !validarTexto(d.descripcion), 'La descripción contiene caracteres no permitidos.'],
    [excede(d.descripcion, LIMITES.descripcion), `La descripción no debe superar los ${LIMITES.descripcion} caracteres.`]);

  validarCampo(e, 'categoria_id',
    [!!d.categoria_id && !validarIdentificador(d.categoria_id), 'La categoría no es válida.']);

  validarCampo(e, 'precio',
    [!validarImporte(d.precio), 'El precio es obligatorio: cero o positivo, con hasta dos decimales y un valor razonable.']);

  validarCampo(e, 'tiempo_preparacion_min',
    [!vacio(d.tiempo_preparacion_min) && !validarEntero(d.tiempo_preparacion_min, 0, LIMITES.tiempoPreparacionMax), 'El tiempo de preparación debe ser un entero no negativo.']);

  validarCampo(e, 'stock_disponible',
    [!validarEntero(d.stock_disponible, 0, LIMITES.stockMax), 'El stock disponible es obligatorio y debe ser un entero no negativo.']);

  validarCampo(e, 'stock_minimo',
    [!validarEntero(d.stock_minimo, 0, LIMITES.stockMax), 'El stock mínimo es obligatorio y debe ser un entero no negativo.']);

  return e;
}

export function validarProducto(datos: DatosProducto): string {
  return primerError(validarProductoCampos(datos));
}
