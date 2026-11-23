import { Injectable, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { bitacoraMock, demandaMock, historialClienteMock, kpisPedidosPorPeriodoMock, materiaCriticaMock, pasosMock, porCaducarMock, proveedoresTiempoMock, rankingMock, resenasMock, trackingMock, ventasPorPeriodoMock, } from '../../core/mock/monitoreo.mock';
import * as i0 from "@angular/core";
const PERIODOS = ['hoy', 'semana', 'mes'];
const FACTOR = { hoy: 1, semana: 6.5, mes: 27 };
const KPI_VACIO = { pend: 0, prep: 0, ruta: 0, inc: 0, efi: 0, entreg: 0, cancel: 0, retraso: 0, prom: '—' };
const VENTA_VACIA = { etiquetas: [], valores: [], total: 0 };
const porPeriodo = (v) => ({ hoy: v, semana: v, mes: v });
/**
 * Datos de solo lectura del tablero. Cada consulta indica de dónde sale en la BD:
 *   KPIs / seguimiento -> vista_pedidos + vista_envios;  ventas -> venta.total;
 *   ranking -> detalle_venta + inventario_producto;      almacén -> vista_lotes_inventario / lote_inventario;
 *   bitácora -> auditoria_general + auditoria_financiera.
 * Sin tabla en BD todavía (ver MIGRACION_BD.sql): reseñas, historial de estados, tiempos reales de proveedor.
 */
export class MonitoreoService {
    api = inject(ApiService);
    kpis = signal(porPeriodo(KPI_VACIO), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "kpis" }] : /* istanbul ignore next */ []));
    tracking = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "tracking" }] : /* istanbul ignore next */ []));
    ranking = signal(porPeriodo([]), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ranking" }] : /* istanbul ignore next */ []));
    materiaCritica = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "materiaCritica" }] : /* istanbul ignore next */ []));
    porCaducar = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "porCaducar" }] : /* istanbul ignore next */ []));
    resenas = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "resenas" }] : /* istanbul ignore next */ []));
    ventas = signal(porPeriodo(VENTA_VACIA), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ventas" }] : /* istanbul ignore next */ []));
    demanda = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "demanda" }] : /* istanbul ignore next */ []));
    bitacora = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bitacora" }] : /* istanbul ignore next */ []));
    historialCliente = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "historialCliente" }] : /* istanbul ignore next */ []));
    proveedoresTiempo = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "proveedoresTiempo" }] : /* istanbul ignore next */ []));
    pasos = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pasos" }] : /* istanbul ignore next */ []));
    /** Carga todo el tablero. (Con API real conviene cargar por vista; aquí se mantiene simple.) */
    cargar() {
        const porCadaPeriodo = (ruta, mock) => forkJoin(PERIODOS.map((p) => this.api.get(ruta, () => mock(p), { periodo: p })));
        const aRecord = (l) => ({ hoy: l[0], semana: l[1], mes: l[2] });
        porCadaPeriodo('/monitoreo/pedidos/kpis', (p) => kpisPedidosPorPeriodoMock[p]).subscribe((l) => this.kpis.set(aRecord(l)));
        porCadaPeriodo('/monitoreo/productos/ranking', (p) => rankingMock.map((r) => ({ ...r, ventas: Math.round(r.ventas * FACTOR[p]) })))
            .subscribe((l) => this.ranking.set(aRecord(l)));
        porCadaPeriodo('/monitoreo/ventas', (p) => ventasPorPeriodoMock[p]).subscribe((l) => this.ventas.set(aRecord(l)));
        this.api.get('/monitoreo/pedidos/seguimiento', () => trackingMock).subscribe((v) => this.tracking.set(v));
        this.api.get('/monitoreo/almacen/materia-critica', () => materiaCriticaMock).subscribe((v) => this.materiaCritica.set(v));
        this.api.get('/monitoreo/almacen/por-caducar', () => porCaducarMock).subscribe((v) => this.porCaducar.set(v));
        this.api.get('/monitoreo/clientes/resenas', () => resenasMock).subscribe((v) => this.resenas.set(v));
        this.api.get('/monitoreo/demanda', () => demandaMock).subscribe((v) => this.demanda.set(v));
        this.api.get('/auditoria', () => bitacoraMock).subscribe((v) => this.bitacora.set(v));
        this.api.get('/monitoreo/clientes/historial', () => historialClienteMock).subscribe((v) => this.historialCliente.set(v));
        this.api.get('/monitoreo/proveedores/tiempos', () => proveedoresTiempoMock).subscribe((v) => this.proveedoresTiempo.set(v));
        this.api.get('/monitoreo/pedidos/pasos', () => pasosMock).subscribe((v) => this.pasos.set(v));
    }
    static ɵfac = function MonitoreoService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MonitoreoService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: MonitoreoService, factory: MonitoreoService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MonitoreoService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
