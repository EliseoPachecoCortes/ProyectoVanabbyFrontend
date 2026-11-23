/** Estado de existencias (se calcula; no se guarda). */
export type EstadoInsumo = 'Disponible' | 'Bajo' | 'Crítico';

export interface UnidadMedida { id: number; simbolo: string; descripcion: string; }

/** Modelo de pantalla: un ingrediente con sus existencias consolidadas (suma de lote_inventario). */
export interface Insumo {
  id: number;
  nombre: string;
  categoria: string;
  unidadId: number;
  unidad: string;
  existencia: number;
  minimo: number;
  costo: number;
  /** Próxima caducidad entre los lotes con existencia. */
  caducidad: string | null;
  estado: EstadoInsumo;
  caducado: boolean;
  porCaducar: boolean;
}

export interface InsumoForm {
  nombre: string;
  categoria: string;
  unidadId: number | null;
  cantidad: number | null;
  minimo: number | null;
  costo: number | null;
  caducidad: string;
}

/**
 * Respuesta de GET /ingredientes/existencias. Corresponde a:
 *   ingrediente + unidad_medida + SUM(lote_inventario.cantidad) + MIN(lote_inventario.fecha_caducidad)
 * `categoria` y `stock_minimo` requieren columnas nuevas en ingrediente (ver MIGRACION_BD.sql).
 * PostgreSQL devuelve numeric como string, por eso se tipan como string | number.
 */
export interface IngredienteExistenciaApi {
  ingrediente_id: number;
  nombre: string;
  categoria: string | null;
  unidad_medida_id: number;
  simbolo: string;
  costo_por_unidad: string | number | null;
  stock_minimo: string | number | null;
  existencia: string | number | null;
  proxima_caducidad: string | null;
}

export interface UnidadMedidaApi { unidad_medida_id: number; simbolo: string; descripcion: string | null; }

export const CATEGORIAS_INSUMO = ['Harinas', 'Endulzantes', 'Lácteos', 'Huevos', 'Chocolates', 'Esencias', 'Otros'];
