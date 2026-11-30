/** Permisos definidos en vanabby.permiso (Roles y permisos.sql). */
export const PERMISOS = [
  'CLIENTES_CONSULTAR', 'CLIENTES_GESTIONAR', 'EMPLEADOS_GESTIONAR', 'PRODUCTOS_CONSULTAR', 'PRODUCTOS_GESTIONAR',
  'INGREDIENTES_CONSULTAR', 'INGREDIENTES_GESTIONAR', 'INVENTARIO_CONSULTAR', 'INVENTARIO_GESTIONAR',
  'COMPRAS_CONSULTAR', 'COMPRAS_GESTIONAR', 'PEDIDOS_CONSULTAR', 'PEDIDOS_GESTIONAR', 'VENTAS_CONSULTAR',
  'VENTAS_GESTIONAR', 'PAGOS_GESTIONAR', 'ENVIOS_CONSULTAR', 'ENVIOS_GESTIONAR', 'AGENDA_CONSULTAR',
  'AGENDA_GESTIONAR', 'ROLES_GESTIONAR', 'AUDITORIAS_CONSULTAR', 'RECETAS_CONSULTAR', 'RECETAS_GESTIONAR',
] as const;
export type Permiso = (typeof PERMISOS)[number];

/** Rol según vanabby.rol: ADMINISTRADOR, REPOSTERO, CAJERO, REPARTIDOR. */
export interface Usuario { id: number; nombre: string; rol: string; permisos: string[]; }
export interface LoginRespuesta { token: string; usuario: Usuario; }

/** Cuerpo de la petición de inicio de sesión (POST RUTAS_API.auth.login). Campos pendientes de confirmar con el contrato. */
export interface CredencialesLogin { nombre_usuario: string; clave: string; }
