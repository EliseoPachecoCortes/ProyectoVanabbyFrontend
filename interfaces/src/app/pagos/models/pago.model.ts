export type Identificador = string | number;
export type TipoMetodoPago = '' | 'tarjeta' | 'efectivo' | 'transferencia' | string;

export interface MetodoPago {
  metodo_pago_id: Identificador;
  nombre: string;
  tipo: TipoMetodoPago;
}

export interface Pago {
  pago_id: Identificador;
  venta_id?: Identificador | null;
  cliente?: string | null;
  fecha_hora?: string | null;
  metodo_pago_id?: Identificador | null;
  metodo_pago?: string | null;
  monto?: string | number | null;
}

export interface ProductoVenta {
  nombre: string;
  cantidad?: string | number | null;
}

export interface VentaPago {
  venta_id: Identificador;
  pedido_referencia?: string | null;
  productos?: ProductoVenta[] | null;
  total?: string | number | null;
  saldo?: string | number | null;
  cliente?: string | null;
}

export function monedaPago(cantidad: unknown): string {
  const valor = Number(cantidad);
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(Number.isFinite(valor) && valor !== 0 ? valor : 0);
}

export function normalizarPago(texto: unknown): string {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
