/** Permisos definidos en vanabby.permiso (Roles y permisos.sql). */
export const PERMISOS = [
  'CLIENTES_CONSULTAR', 'CLIENTES_GESTIONAR', 'EMPLEADOS_GESTIONAR', 'PRODUCTOS_CONSULTAR', 'PRODUCTOS_GESTIONAR',
  'INGREDIENTES_CONSULTAR', 'INGREDIENTES_GESTIONAR', 'INVENTARIO_CONSULTAR', 'INVENTARIO_GESTIONAR',
  'COMPRAS_CONSULTAR', 'COMPRAS_GESTIONAR', 'PEDIDOS_CONSULTAR', 'PEDIDOS_GESTIONAR', 'VENTAS_CONSULTAR',
  'VENTAS_GESTIONAR', 'PAGOS_GESTIONAR', 'ENVIOS_CONSULTAR', 'ENVIOS_GESTIONAR', 'AGENDA_CONSULTAR',
  'AGENDA_GESTIONAR', 'ROLES_GESTIONAR', 'AUDITORIAS_CONSULTAR', 'RECETAS_CONSULTAR', 'RECETAS_GESTIONAR',
] as const;
export type Permiso = (typeof PERMISOS)[number];

export type RolCodigo =
  | 'ADMIN'
  | 'GERENTE'
  | 'REPOSTERO'
  | 'CAJERO'
  | 'SUPERVISOR'
  | 'MARKETING'
  | 'REPARTIDOR';

export type ModuloRuta =
  | 'clientes'
  | 'productos'
  | 'envios'
  | 'pagos'
  | 'almacen'
  | 'compras'
  | 'pedidos'
  | 'monitoreo';

export interface DefinicionRol {
  id_rol: number;
  codigo: RolCodigo;
  descripcion: string;
  modulos: readonly ModuloRuta[];
  permisos: readonly Permiso[];
  puedeEliminar: boolean;
}

export const ROLES_SISTEMA: Record<RolCodigo, DefinicionRol> = {
  ADMIN: {
    id_rol: 1,
    codigo: 'ADMIN',
    descripcion: 'Administrador total del sistema',
    modulos: ['clientes', 'productos', 'envios', 'pagos', 'almacen', 'compras', 'pedidos', 'monitoreo'],
    permisos: [...PERMISOS],
    puedeEliminar: true,
  },
  GERENTE: {
    id_rol: 2,
    codigo: 'GERENTE',
    descripcion: 'Control y supervisión general',
    modulos: ['monitoreo', 'pedidos', 'compras', 'almacen', 'productos', 'clientes'],
    permisos: [
      'CLIENTES_CONSULTAR', 'CLIENTES_GESTIONAR', 'PRODUCTOS_CONSULTAR',
      'INGREDIENTES_CONSULTAR', 'INVENTARIO_CONSULTAR', 'COMPRAS_CONSULTAR',
      'COMPRAS_GESTIONAR', 'PEDIDOS_CONSULTAR', 'PEDIDOS_GESTIONAR',
      'VENTAS_CONSULTAR', 'AUDITORIAS_CONSULTAR', 'RECETAS_CONSULTAR',
    ],
    puedeEliminar: false,
  },
  REPOSTERO: {
    id_rol: 3,
    codigo: 'REPOSTERO',
    descripcion: 'Personal de producción (repostería)',
    modulos: ['pedidos', 'productos', 'almacen'],
    permisos: [
      'PEDIDOS_CONSULTAR', 'PEDIDOS_GESTIONAR', 'PRODUCTOS_CONSULTAR',
      'INGREDIENTES_CONSULTAR', 'INVENTARIO_CONSULTAR', 'RECETAS_CONSULTAR',
    ],
    puedeEliminar: false,
  },
  CAJERO: {
    id_rol: 4,
    codigo: 'CAJERO',
    descripcion: 'Atiende ventas y caja',
    modulos: ['pedidos', 'pagos', 'clientes'],
    permisos: [
      'PEDIDOS_CONSULTAR', 'PEDIDOS_GESTIONAR', 'PAGOS_GESTIONAR',
      'VENTAS_CONSULTAR', 'VENTAS_GESTIONAR', 'CLIENTES_CONSULTAR', 'CLIENTES_GESTIONAR',
    ],
    puedeEliminar: false,
  },
  SUPERVISOR: {
    id_rol: 5,
    codigo: 'SUPERVISOR',
    descripcion: 'Supervisa la operación',
    modulos: ['monitoreo', 'pedidos', 'almacen', 'envios'],
    permisos: [
      'AUDITORIAS_CONSULTAR', 'PEDIDOS_CONSULTAR', 'PEDIDOS_GESTIONAR',
      'INGREDIENTES_CONSULTAR', 'INVENTARIO_CONSULTAR', 'ENVIOS_CONSULTAR',
    ],
    puedeEliminar: false,
  },
  MARKETING: {
    id_rol: 6,
    codigo: 'MARKETING',
    descripcion: 'Marketing y promociones',
    modulos: ['productos', 'clientes'],
    permisos: ['PRODUCTOS_CONSULTAR', 'PRODUCTOS_GESTIONAR', 'CLIENTES_CONSULTAR'],
    puedeEliminar: false,
  },
  REPARTIDOR: {
    id_rol: 7,
    codigo: 'REPARTIDOR',
    descripcion: 'Entrega de pedidos',
    modulos: ['envios', 'pedidos'],
    permisos: ['ENVIOS_CONSULTAR', 'ENVIOS_GESTIONAR', 'PEDIDOS_CONSULTAR'],
    puedeEliminar: false,
  },
};

const ID_A_ROL: Record<number, RolCodigo> = {
  1: 'ADMIN',
  2: 'GERENTE',
  3: 'REPOSTERO',
  4: 'CAJERO',
  5: 'SUPERVISOR',
  6: 'MARKETING',
  7: 'REPARTIDOR',
};

export function resolverRolCodigo(rol?: string | null, idRol?: number | null): RolCodigo {
  if (idRol && ID_A_ROL[idRol]) return ID_A_ROL[idRol];
  const normalizado = (rol ?? '').trim().toUpperCase();
  if (normalizado === 'ADMINISTRADOR' || normalizado === 'ADMIN') return 'ADMIN';
  if (normalizado in ROLES_SISTEMA) return normalizado as RolCodigo;
  return 'REPARTIDOR';
}

export interface Usuario {
  id: number;
  nombre: string;
  id_rol?: number;
  rol: RolCodigo | (string & {});
  permisos: string[];
  modulos?: ModuloRuta[];
}

export interface LoginRespuesta {
  token: string;
  usuario: Usuario;
}

/** Cuerpo de la petición de inicio de sesión (POST RUTAS_API.auth.login). */
export interface CredencialesLogin {
  nombre_usuario: string;
  clave: string;
}
