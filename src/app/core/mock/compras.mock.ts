import { CompraApi, ProveedorApi } from '../models/compras.models';
import { enDias } from '../utils/fechas';

const prov = (id: number, nombre: string, correo: string, tel: string): ProveedorApi => ({
  proveedor_id: id, nombre, contacto_nombre: null, telefono: tel, correo, notas: null,
  calle: null, numero: null, colonia: null, ciudad: null, estado_geo: null, cp: null,
});

export const proveedoresMock: ProveedorApi[] = [
  prov(1, 'Decoraciones Dulces MX', 'hola@decoracionesdulces.mx', '9511002005'),
  prov(2, 'Dulcería La Estrella', 'ventas@dulceriaestrella.mx', '9511002001'),
  prov(3, 'Harinas del Valle', 'compras@harinasvalle.mx', '9511002004'),
  prov(4, 'Insumos Reposteros Oaxaca', 'contacto@insumosreposteros.mx', '9511002002'),
  prov(5, 'Lácteos San José', 'pedidos@lacteossanjose.mx', '9511002003'),
];

export const comprasMock: CompraApi[] = [
  {
    compra_id: 1, proveedor_id: 3, nombre_proveedor: 'Harinas del Valle', creado_en: enDias(-6) + 'T10:00:00', fecha_esperada: enDias(-3),
    nombre_estado: 'Recibida', total: 400,
    detalles: [{ ingrediente_id: 1, nombre_ingrediente: 'Harina de trigo', cantidad: 50, precio_unitario: 8, subtotal: 400 }],
  },
  {
    compra_id: 2, proveedor_id: 5, nombre_proveedor: 'Lácteos San José', creado_en: enDias(-1) + 'T09:30:00', fecha_esperada: enDias(2),
    nombre_estado: 'Pendiente', total: 1061,
    detalles: [
      { ingrediente_id: 3, nombre_ingrediente: 'Mantequilla sin sal', cantidad: 5, precio_unitario: 145, subtotal: 725 },
      { ingrediente_id: 11, nombre_ingrediente: 'Crema para batir', cantidad: 7, precio_unitario: 48, subtotal: 336 },
    ],
  },
];
