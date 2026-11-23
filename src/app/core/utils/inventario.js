/** Regla única de estado de existencias (antes estaba escrita a mano en cada insumo). */
export function calcularEstado(existencia, minimo) {
    if (existencia <= minimo * 0.5)
        return 'Crítico';
    if (existencia <= minimo)
        return 'Bajo';
    return 'Disponible';
}
export const DIAS_POR_CADUCAR = 7;
export const ESTILO_ESTADO = {
    Disponible: 'estado-disponible',
    Bajo: 'estado-bajo',
    Crítico: 'estado-critico',
};
const ICONO_CATEGORIA = {
    Harinas: 'bi-flower1', Endulzantes: 'bi-droplet', Lácteos: 'bi-cup-hot', Huevos: 'bi-egg-fried',
    Chocolates: 'bi-droplet-half', Esencias: 'bi-stars', Otros: 'bi-archive',
};
/** Icono de Bootstrap Icons según la categoría (la BD no guarda iconos). */
export const iconoInsumo = (i) => ICONO_CATEGORIA[i.categoria] ?? 'bi-archive';
export const claseStock = (i) => (i.estado === 'Crítico' ? 'badge-red' : i.estado === 'Bajo' ? 'badge-orange' : 'badge-green');
