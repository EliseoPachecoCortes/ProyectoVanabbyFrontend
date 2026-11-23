/**
 * usarMock = true  -> los servicios trabajan con datos de ejemplo en memoria (sin backend).
 * usarMock = false -> los servicios llaman a la API REST en `apiUrl` (que consulta PostgreSQL).
 */
export const environment = {
    usarMock: true,
    apiUrl: 'http://localhost:3000/api',
};
