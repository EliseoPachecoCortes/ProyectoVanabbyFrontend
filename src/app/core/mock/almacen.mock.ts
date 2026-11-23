import { IngredienteExistenciaApi, UnidadMedidaApi } from '../models/almacen.models';
import { enDias } from '../utils/fechas';

/** Catálogo vanabby.unidad_medida de ejemplo. */
export const unidadesMock: UnidadMedidaApi[] = [
  { unidad_medida_id: 1, simbolo: 'kg', descripcion: 'Kilogramos' },
  { unidad_medida_id: 2, simbolo: 'g', descripcion: 'Gramos' },
  { unidad_medida_id: 3, simbolo: 'L', descripcion: 'Litros' },
  { unidad_medida_id: 4, simbolo: 'ml', descripcion: 'Mililitros' },
  { unidad_medida_id: 5, simbolo: 'pzas', descripcion: 'Piezas' },
];

const fila = (id: number, nombre: string, categoria: string, u: number, costo: number, min: number, existencia: number, caduca: number): IngredienteExistenciaApi => ({
  ingrediente_id: id, nombre, categoria, unidad_medida_id: u, simbolo: unidadesMock[u - 1].simbolo,
  costo_por_unidad: costo, stock_minimo: min, existencia, proxima_caducidad: enDias(caduca),
});

/** "Base de datos" en memoria; solo se usa con environment.usarMock = true. */
export const ingredientesMock: IngredienteExistenciaApi[] = [
  fila(1, 'Harina de trigo', 'Harinas', 1, 8, 5, 25, 90),
  fila(2, 'Azúcar refinada', 'Endulzantes', 1, 22, 5, 4, 120),
  fila(3, 'Mantequilla sin sal', 'Lácteos', 1, 145, 5, 2, 4),
  fila(4, 'Huevos', 'Huevos', 5, 3.2, 12, 36, 9),
  fila(5, 'Cacao en polvo', 'Chocolates', 1, 210, 5, 3, 300),
  fila(6, 'Vainilla', 'Esencias', 4, 0.6, 100, 250, 400),
  fila(7, 'Chispas de Chocolate', 'Chocolates', 1, 10, 5, 15, 200),
  fila(8, 'Mermelada de Mora', 'Otros', 1, 16, 4, 6, 60),
  fila(9, 'Granillo de Colores', 'Otros', 1, 9, 4, 8, 150),
  fila(10, 'Cerezas en Almíbar', 'Otros', 1, 25, 5, 10, 45),
  fila(11, 'Crema para batir', 'Lácteos', 3, 48, 6, 10, 2),
  fila(12, 'Fresa fresca', 'Otros', 1, 60, 3, 5, -1),
];
