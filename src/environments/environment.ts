/**
 * usarMock = true  -> los servicios trabajan con datos de ejemplo en memoria (sin backend).
 * usarMock = false -> los servicios llaman a la API REST en `apiUrl` (que consulta PostgreSQL).
 */
export const environment = {
  production: true,
  usarMock: false,
  apiUrl: 'https://proyectovanabbybackend.onrender.com/api',
};
