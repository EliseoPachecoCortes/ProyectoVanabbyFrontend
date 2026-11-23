import { Bitacora, KpiPedidos, Paso, Periodo, Ranking, Resena, Tracking, Venta } from '../models/monitoreo.models';
import { enDias, formatearFecha } from '../utils/fechas';

export const kpisPedidosPorPeriodoMock: Record<Periodo, KpiPedidos> = {
  hoy:    { pend: 5,  prep: 6,  ruta: 3,  inc: 1,  efi: 98.5, entreg: 13,  cancel: 0,  retraso: 1,  prom: '~32 min' },
  semana: { pend: 12, prep: 18, ruta: 9,  inc: 3,  efi: 96.8, entreg: 87,  cancel: 2,  retraso: 5,  prom: '~35 min' },
  mes:    { pend: 31, prep: 40, ruta: 22, inc: 9,  efi: 95.4, entreg: 342, cancel: 11, retraso: 19, prom: '~38 min' },
};

export const trackingMock: Tracking[] = [
  { folio: '#PD-1052', cliente: 'Ana García', hora: '14:45', estado: 'En camino', conductor: 'E. Torres' },
  { folio: '#PD-1054', cliente: 'Luis Mendoza', hora: '15:00', estado: 'Listo', conductor: 'R. Pérez' },
  { folio: '#PD-1056', cliente: 'Sofía Martínez', hora: '15:30', estado: 'En cocina', conductor: 'E. Torres' },
  { folio: '#PD-1058', cliente: 'Diego Flores', hora: '16:00', estado: 'En cocina', conductor: 'R. Pérez' },
  { folio: '#PD-1060', cliente: 'Valeria Cruz', hora: '16:30', estado: 'Pendiente', conductor: 'Sin asignar' },
];

export const rankingMock: Ranking[] = [
  { nombre: 'Red Velvet', icono: 'bi-cake2', cat: 'Pasteles', ventas: 42, stock: 70 },
  { nombre: 'Chocolate intenso', icono: 'bi-cake', cat: 'Pasteles', ventas: 32, stock: 50 },
  { nombre: 'Cupcake de vainilla', icono: 'bi-cup-hot', cat: 'Individual', ventas: 26, stock: 35 },
  { nombre: 'Tarta de limón', icono: 'bi-pie-chart', cat: 'Tartas', ventas: 0, stock: 0 },
];

export const materiaCriticaMock: [string, number][] = [['Harina', 15], ['Mantequilla', 10], ['Huevos', 8]];

export const porCaducarMock: [string, string, string][] = [['Crema para batir', formatearFecha(enDias(2)), '2 días'], ['Mantequilla sin sal', formatearFecha(enDias(4)), '4 días']];

export const resenasMock: Resena[] = [
  { ini: 'AG', nombre: 'Ana García', tiempo: 'Hace 20 min', texto: 'El Red Velvet tiene un sabor increíble… ¡Mi favorito!' },
  { ini: 'LM', nombre: 'Luis Mendoza', tiempo: 'Hace 1 hora', texto: 'Llegó puntual y en perfecto estado. Excelente atención.' },
  { ini: 'SM', nombre: 'Sofía Martínez', tiempo: 'Hace 2 horas', texto: 'El pastel personalizado quedó hermoso y delicioso.' },
];

export const ventasPorPeriodoMock: Record<Periodo, Venta> = {
  hoy:    { etiquetas: ['8h', '10h', '12h', '14h', '16h', '18h', '20h'], valores: [3200, 6800, 9400, 11200, 8700, 5300, 3900], total: 48500 },
  semana: { etiquetas: ['7 Oct', '8 Oct', '9 Oct', '10 Oct', '11 Oct', '12 Oct', '13 Oct'], valores: [32000, 35800, 40100, 49500, 51200, 44800, 48500], total: 298900 },
  mes:    { etiquetas: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'], valores: [262000, 281500, 290300, 298900], total: 1132700 },
};

/** Intensidad 0-4 por día (Lun-Dom) y franja horaria (8h..22h) */
export const demandaMock = [
  [0, 1, 1, 2, 2, 1, 1, 0], [0, 1, 2, 2, 2, 1, 1, 0], [0, 1, 2, 3, 2, 2, 1, 0],
  [1, 2, 3, 4, 4, 3, 2, 1], [1, 2, 3, 4, 4, 4, 3, 1], [1, 2, 2, 3, 3, 2, 2, 1], [0, 1, 1, 2, 2, 1, 1, 0],
];

export const bitacoraMock: Bitacora[] = [
  { id: 'AUD-8821', fecha: '13 Oct 2026', hora: '14:30', usuario: 'P. M. Ramírez', rol: 'Admin', modulo: 'Productos', accion: 'Editar precio', sensible: true,
    registro: '#PRD-001 Red Velvet', anterior: '$480.00 MXN', nuevo: '$520.00 MXN', ip: '192.168.1.45', dispositivo: 'Chrome / Windows 11', titulo: 'Modificación de Precio en Catálogo' },
  { id: 'AUD-8820', fecha: '13 Oct 2026', hora: '14:15', usuario: 'J. Hernández', rol: 'Gerente', modulo: 'Pagos', accion: 'Cancelar pago', sensible: true,
    registro: '#PD-1045 Pedido', anterior: 'Pagado', nuevo: 'Cancelado', ip: '192.168.1.50', dispositivo: 'Safari · iPad', titulo: 'Cancelación de Pago' },
  { id: 'AUD-8819', fecha: '13 Oct 2026', hora: '13:50', usuario: 'C. Gómez', rol: 'Repostero', modulo: 'Pedidos', accion: 'Cambio de estado', sensible: false,
    registro: '#PD-1052', anterior: 'En preparación', nuevo: 'Listo', ip: '192.168.1.52', dispositivo: 'Chrome · Android', titulo: 'Cambio de estado de pedido' },
  { id: 'AUD-8818', fecha: '13 Oct 2026', hora: '12:10', usuario: 'A. Ruiz', rol: 'Marketing', modulo: 'Productos', accion: 'Crear cupón', sensible: false,
    registro: 'Promoción Cupcakes', anterior: '—', nuevo: 'Descuento 15%', ip: '192.168.1.60', dispositivo: 'Chrome · Mac', titulo: 'Creación de cupón' },
  { id: 'AUD-8817', fecha: '13 Oct 2026', hora: '11:45', usuario: 'E. Torres', rol: 'Repartidor', modulo: 'Envíos', accion: 'Entrega confirmada', sensible: false,
    registro: '#ENV-018', anterior: 'En camino', nuevo: 'Entregado', ip: '192.168.1.75', dispositivo: 'App · Android', titulo: 'Entrega confirmada' },
];

export const historialClienteMock: string[][] = [
  ['#PD-1052', '13 Oct 2026', 'Red Velvet', '$1,500', 'En camino'],
  ['#PD-1038', '06 Oct 2026', 'Cupcakes × 12', '$720', 'Entregado'],
  ['#PD-1012', '22 Sep 2026', 'Red Velvet', '$1,500', 'Entregado'],
  ['#PD-0981', '08 Sep 2026', 'Pastel vainilla', '$1,250', 'Entregado'],
];

export const proveedoresTiempoMock: [string, string, number, string][] = [
  ['Molinos del Sur', '2–3 días', 75, '#16a34a'], ['Harinera Central', '4–6 días', 50, '#f59e0b'], ['Trigos del Norte', '7–10 días', 28, '#dc2626'],
];

export const pasosMock: Paso[] = [
  { nombre: 'Recibido', hora: '10:00', clase: 'hecho', tiempo: 'Recibido → Cocina: 1 h 30 min' },
  { nombre: 'En Cocina', hora: '11:30', clase: 'hecho', tiempo: 'Cocina → Ruta: 2 h 30 min' },
  { nombre: 'En Ruta', hora: '14:00', clase: 'actual', tiempo: '' },
  { nombre: 'Entrega Estimada', hora: '14:45', clase: '', tiempo: '' },
];

