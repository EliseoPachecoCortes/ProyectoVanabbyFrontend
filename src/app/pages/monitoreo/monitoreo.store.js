import { Injectable, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { VanabbyService } from '../../core/vanabby.service';
import { MonitoreoService } from './monitoreo.service';
import * as i0 from "@angular/core";
const TITULOS = {
    'v-hub': 'Centro de Monitoreo Analítico VANABBY',
    'v-pedidos': 'Monitoreo de Pedidos y Envíos',
    'v-almacen': 'Monitoreo de Productos y Almacén',
    'v-clientes': 'Monitoreo de Clientes y Reseñas',
    'v-auditoria': 'Bitácora de Auditoría',
    'v-consumo': 'Analítica de Consumo - Harina de Trigo',
    'v-cliente-detalle': 'Analítica de Cliente - Ana García',
    'v-seguimiento': 'Seguimiento en Tiempo Real #PD-1052',
    'v-inspeccion': 'Inspección de Registro',
};
/**
 * Estado de interfaz del tablero (vista activa, filtros, periodos) y datos derivados.
 * Se provee a nivel de MonitoreoPage: la página y las 9 vistas comparten la misma instancia.
 */
export class MonitoreoStore {
    v = inject(VanabbyService);
    router = inject(Router);
    route = inject(ActivatedRoute);
    api = inject(MonitoreoService);
    auth = inject(AuthService);
    claseEstado = { 'En camino': 'badge-lilac', 'Listo': 'badge-green', 'En cocina': 'badge-orange', 'Pendiente': 'badge-orange' };
    dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    horas = ['08 h', '10 h', '12 h', '14 h', '16 h', '18 h', '20 h', '22 h'];
    coloresCalor = ['#f1edfb', '#ddd2f8', '#c1aef2', '#9b7cea', '#7c3aed'];
    // Datos (señales del servicio) expuestos a las vistas
    materiaCritica = this.api.materiaCritica;
    porCaducar = this.api.porCaducar;
    resenas = this.api.resenas;
    demanda = this.api.demanda;
    historialCliente = this.api.historialCliente;
    proveedoresTiempo = this.api.proveedoresTiempo;
    pasos = this.api.pasos;
    // =====================================================
    // NAVEGACIÓN ENTRE VISTAS (fragmento de la URL)
    // =====================================================
    vista = signal('v-hub', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "vista" }] : /* istanbul ignore next */ []));
    tituloSeguimiento = signal(TITULOS['v-seguimiento'], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "tituloSeguimiento" }] : /* istanbul ignore next */ []));
    tituloVista = computed(() => {
        const v = this.vista();
        if (v === 'v-seguimiento')
            return this.tituloSeguimiento();
        if (v === 'v-inspeccion') {
            const r = this.inspeccion();
            return r ? `Inspección de Registro #${r.id}` : TITULOS[v];
        }
        return TITULOS[v];
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "tituloVista" }] : /* istanbul ignore next */ []));
    fragSub;
    ir(id) {
        if ((id === 'v-auditoria' || id === 'v-inspeccion') && !this.auth.tiene('AUDITORIAS_CONSULTAR')) {
            this.v.toast('Tu rol no tiene permiso para consultar la bitácora de auditoría.', 'error');
            return;
        }
        this.mostrarVista(id);
        this.router.navigate([], { fragment: id, replaceUrl: false });
    }
    mostrarVista(id) {
        this.vista.set(id && id in TITULOS ? id : 'v-hub');
        window.scrollTo({ top: 0 });
    }
    // =====================================================
    // 2. PEDIDOS Y ENVÍOS
    // =====================================================
    periodoPedidos = signal('hoy', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "periodoPedidos" }] : /* istanbul ignore next */ []));
    periodoPedidosEf = computed(() => this.efectivo(this.periodoPedidos()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "periodoPedidosEf" }] : /* istanbul ignore next */ []));
    kpi = computed(() => this.api.kpis()[this.periodoPedidosEf()], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "kpi" }] : /* istanbul ignore next */ []));
    pedOperacion = computed(() => {
        const p = this.periodoPedidosEf();
        return p === 'hoy' ? 'Operación de hoy · 13 Oct 2026' : p === 'semana' ? 'Últimos 7 días' : 'Últimos 30 días';
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pedOperacion" }] : /* istanbul ignore next */ []));
    filtroTracking = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filtroTracking" }] : /* istanbul ignore next */ []));
    trackingLista = computed(() => this.api.tracking().filter((t) => !this.filtroTracking() || t.estado === this.filtroTracking()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "trackingLista" }] : /* istanbul ignore next */ []));
    menuAbierto = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "menuAbierto" }] : /* istanbul ignore next */ []));
    /** "Personalizado" usa de momento los datos del mes hasta conectar un selector de fechas */
    efectivo(p) { return p === 'custom' ? 'mes' : p; }
    toggleMenu(folio) { this.menuAbierto.update((m) => (m === folio ? null : folio)); }
    abrirSeguimiento(folio) {
        const t = this.api.tracking().find((x) => x.folio === folio);
        if (t)
            this.tituloSeguimiento.set(`Seguimiento en Tiempo Real ${t.folio}`);
        this.ir('v-seguimiento');
    }
    accion(a, t) {
        this.menuAbierto.set(null);
        if (a === 'seguir')
            this.abrirSeguimiento(t.folio);
        if (a === 'contactar')
            this.v.toast(`Contactando a ${t.cliente}…`);
        if (a === 'reasignar')
            this.v.toast(`Reasignación de repartidor para ${t.folio} solicitada.`, 'ok');
        if (a === 'incidencia')
            this.v.toast(`Incidencia registrada para ${t.folio}.`, 'error');
    }
    onDocClick(e) {
        if (!e.target.closest('.kebab'))
            this.menuAbierto.set(null);
    }
    // =====================================================
    // 3. PRODUCTOS Y ALMACÉN
    // =====================================================
    modoRanking = signal('mas', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "modoRanking" }] : /* istanbul ignore next */ []));
    periodoAlm = signal('hoy', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "periodoAlm" }] : /* istanbul ignore next */ []));
    filtroCat = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filtroCat" }] : /* istanbul ignore next */ []));
    etiquetaAlm = { hoy: 'hoy', semana: 'esta semana', mes: 'este mes' };
    topUds = computed(() => {
        const p = this.efectivo(this.periodoAlm());
        const top = Math.max(0, ...this.api.ranking()[p].map((r) => r.ventas));
        return `${top} uds. ${this.etiquetaAlm[p]}`;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "topUds" }] : /* istanbul ignore next */ []));
    rankingLista = computed(() => {
        const cat = this.filtroCat();
        const lista = this.api.ranking()[this.efectivo(this.periodoAlm())].filter((r) => !cat || r.cat === cat).map((r) => ({ ...r }));
        const mas = this.modoRanking() === 'mas';
        return lista.sort((a, b) => (mas ? b.ventas - a.ventas : a.ventas - b.ventas));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rankingLista" }] : /* istanbul ignore next */ []));
    // =====================================================
    // 4. CLIENTES Y RESEÑAS
    // =====================================================
    periodoClientes = signal('hoy', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "periodoClientes" }] : /* istanbul ignore next */ []));
    ventasPeriodo = computed(() => this.efectivo(this.periodoClientes()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ventasPeriodo" }] : /* istanbul ignore next */ []));
    ventas = computed(() => {
        // Al cargar la vista el original dibuja "semana" y solo cambia al pulsar una pestaña.
        const d = this.api.ventas()[this.ventasSel()];
        const max = Math.max(1, ...d.valores);
        return {
            d,
            cols: d.valores.map((val, i) => ({ valor: val, etiqueta: d.etiquetas[i], k: (val / 1000).toFixed(1) + 'k', alto: (val / max) * 100, hoy: i === d.valores.length - 1 })),
        };
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ventas" }] : /* istanbul ignore next */ []));
    /** Periodo de ventas mostrado (inicia en "semana" como el original) */
    ventasSel = signal('semana', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ventasSel" }] : /* istanbul ignore next */ []));
    ventasTotal = computed(() => {
        const p = this.ventasSel();
        return `${p === 'hoy' ? 'Hoy' : p === 'semana' ? 'Últimos 7 días' : 'Último mes'} · ${this.mon(this.ventas().d.total)} MXN`;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ventasTotal" }] : /* istanbul ignore next */ []));
    ventasHoy = computed(() => `Hoy: ${this.mon(this.api.ventas().hoy.total)} MXN`, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ventasHoy" }] : /* istanbul ignore next */ []));
    setPeriodo(grupo, p) {
        if (grupo === 'pedidos')
            this.periodoPedidos.set(p);
        if (grupo === 'clientes') {
            this.periodoClientes.set(p);
            this.ventasSel.set(this.efectivo(p));
        }
        if (grupo === 'almacen')
            this.periodoAlm.set(p);
    }
    mon(n) { return this.v.moneda(n).replace('.00', ''); }
    moneda(n) { return this.v.moneda(n); }
    // =====================================================
    // 5. AUDITORÍA
    // =====================================================
    audBuscar = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "audBuscar" }] : /* istanbul ignore next */ []));
    audRol = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "audRol" }] : /* istanbul ignore next */ []));
    audModulo = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "audModulo" }] : /* istanbul ignore next */ []));
    soloSensibles = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "soloSensibles" }] : /* istanbul ignore next */ []));
    audFecha = '2026-10-13';
    roles = computed(() => [...new Set(this.api.bitacora().map((b) => b.rol))], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "roles" }] : /* istanbul ignore next */ []));
    modulos = computed(() => [...new Set(this.api.bitacora().map((b) => b.modulo))], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "modulos" }] : /* istanbul ignore next */ []));
    sensiblesTotal = computed(() => this.api.bitacora().filter((b) => b.sensible).length, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sensiblesTotal" }] : /* istanbul ignore next */ []));
    bitacoraFiltrada = computed(() => {
        const q = this.audBuscar().trim().toLowerCase();
        return this.api.bitacora().filter((b) => (!q || b.usuario.toLowerCase().includes(q) || b.accion.toLowerCase().includes(q) || b.registro.toLowerCase().includes(q)) &&
            (!this.audRol() || b.rol === this.audRol()) &&
            (!this.audModulo() || b.modulo === this.audModulo()) &&
            (!this.soloSensibles() || b.sensible));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bitacoraFiltrada" }] : /* istanbul ignore next */ []));
    inspeccion = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "inspeccion" }] : /* istanbul ignore next */ []));
    inspTitulo = computed(() => {
        const r = this.inspeccion();
        return r ? `${r.accion} · ${r.registro.replace(/^#\S+\s?/, '') || r.registro}` : '';
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "inspTitulo" }] : /* istanbul ignore next */ []));
    inspSub = computed(() => {
        const r = this.inspeccion();
        return r ? `Registro afectado: ${r.registro.split(' ')[0]} · Módulo: ${r.modulo}` : '';
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "inspSub" }] : /* istanbul ignore next */ []));
    abrirInspeccion(r) {
        this.inspeccion.set(r);
        this.ir('v-inspeccion');
    }
    imprimir() { window.print(); }
    exportarBitacora() {
        const filas = [
            ['ID', 'Fecha', 'Hora', 'Usuario', 'Rol', 'Módulo', 'Acción', 'Registro', 'Anterior', 'Nuevo', 'IP', 'Dispositivo'],
            ...this.bitacoraFiltrada().map((b) => [b.id, b.fecha, b.hora, b.usuario, b.rol, b.modulo, b.accion, b.registro, b.anterior, b.nuevo, b.ip, b.dispositivo]),
        ];
        const csv = filas.map((f) => f.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
        a.download = 'bitacora_vanabby.csv';
        a.click();
        URL.revokeObjectURL(a.href);
        this.v.toast('Bitácora exportada (CSV).', 'ok');
    }
    // =====================================================
    // 6. CONSUMO (gráfica SVG con bindings)
    // =====================================================
    cW = 520;
    cH = 220;
    cmx = 40;
    cmy = 16;
    cMaxY = 60;
    cn = 30;
    cx(i) { return this.cmx + (i / (this.cn - 1)) * (this.cW - this.cmx - 10); }
    cy(v) { return this.cH - 28 - (v / this.cMaxY) * (this.cH - 28 - this.cmy); }
    cEjes = [0, 15, 30, 45, 60];
    cX2 = this.cW - 10;
    cPuntos = Array.from({ length: this.cn }, (_, i) => 14 + Math.sin(i * 1.7) * 1.4 + Math.cos(i * 0.9) * 0.9)
        .map((val, i) => `${this.cx(i).toFixed(1)},${this.cy(val).toFixed(1)}`).join(' ');
    cFechas = ['14 Sep', '20 Sep', '27 Sep', '4 Oct', '11 Oct', '13 Oct']
        .map((f, i) => ({ f, x: this.cx(Math.round((i / 5) * (this.cn - 1))) }));
    autonomia = (15 / 12).toFixed(1) + ' días';
    // =====================================================
    // 7. CLIENTE: gráfica de calificación
    // =====================================================
    rW = 220;
    rH = 110;
    rx(i) { return 22 + (i / 5) * (this.rW - 32); }
    ry(val) { return this.rH - 20 - ((val - 3) / 2) * (this.rH - 36); }
    rEjes = [3, 4, 5];
    rPuntos = [3.7, 4.2, 4.8, 5, 5, 5].map((val, i) => `${this.rx(i)},${this.ry(val)}`).join(' ');
    rMeses = ['Feb', 'Abr', 'Jun', 'Ago', 'Oct'].map((m, i) => ({ m, x: this.rx(i + (i === 4 ? 1 : 0)) }));
    // =====================================================
    // 8. SEGUIMIENTO: animación del repartidor
    // =====================================================
    camX = signal(105, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "camX" }] : /* istanbul ignore next */ []));
    camY = signal(90, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "camY" }] : /* istanbul ignore next */ []));
    velocidad = signal('32 km/h', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "velocidad" }] : /* istanbul ignore next */ []));
    timer;
    animarCamion() {
        const ruta = [[35, 150], [35, 110], [105, 110], [105, 70], [235, 70], [235, 25]];
        let seg = 2, t = 0;
        this.timer = setInterval(() => {
            if (this.vista() !== 'v-seguimiento')
                return;
            t += 0.04;
            if (t >= 1) {
                t = 0;
                seg = seg >= ruta.length - 2 ? 1 : seg + 1;
            }
            const [x1, y1] = ruta[seg], [x2, y2] = ruta[seg + 1];
            this.camX.set(x1 + (x2 - x1) * t);
            this.camY.set(y1 + (y2 - y1) * t);
            this.velocidad.set(28 + Math.round(Math.sin(Date.now() / 1500) * 4 + 4) + ' km/h');
        }, 120);
    }
    constructor() {
        this.fragSub = this.route.fragment.subscribe((f) => this.mostrarVista(f));
        this.api.cargar();
        this.animarCamion();
    }
    ngOnDestroy() {
        this.fragSub?.unsubscribe();
        clearInterval(this.timer);
    }
    static ɵfac = function MonitoreoStore_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MonitoreoStore)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: MonitoreoStore, factory: MonitoreoStore.ɵfac });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MonitoreoStore, [{
        type: Injectable
    }], () => [], null); })();
