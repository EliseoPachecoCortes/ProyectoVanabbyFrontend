import { Component, ViewEncapsulation, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { BootstrapCssService } from '../../core/bootstrap-css.service';
import { VanabbyService } from '../../core/vanabby.service';
import { aISO, formatearFecha } from '../../core/utils/fechas';
import { AlmacenService } from './almacen.service';
import { EliminarInsumoModalComponent } from './components/eliminar-insumo-modal.component';
import { InsumoDetalleComponent } from './components/insumo-detalle.component';
import { InsumoFormComponent } from './components/insumo-form.component';
import { InsumosListaComponent } from './components/insumos-lista.component';
import { ResumenAlmacenComponent } from './components/resumen-almacen.component';
import * as i0 from "@angular/core";
function AlmacenPage_Case_24_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 15)(1, "header", 18)(2, "h1", 19);
    i0.ɵɵtext(3, "Almac\u00E9n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p", 20);
    i0.ɵɵtext(5, "Control de insumos y existencias.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(6, "app-resumen-almacen", 21);
    i0.ɵɵelementStart(7, "app-insumos-lista", 22);
    i0.ɵɵlistener("agregar", function AlmacenPage_Case_24_Template_app_insumos_lista_agregar_7_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirFormulario()); })("ver", function AlmacenPage_Case_24_Template_app_insumos_lista_ver_7_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.ver($event)); })("editar", function AlmacenPage_Case_24_Template_app_insumos_lista_editar_7_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirFormulario($event)); })("eliminar", function AlmacenPage_Case_24_Template_app_insumos_lista_eliminar_7_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.pedirEliminar($event)); });
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("total", ctx_r1.svc.resumen().total)("bajo", ctx_r1.svc.resumen().bajo)("porCaducar", ctx_r1.svc.resumen().porCaducar);
    i0.ɵɵadvance();
    i0.ɵɵproperty("insumos", ctx_r1.svc.insumos())("cargando", ctx_r1.svc.cargando());
} }
function AlmacenPage_Case_25_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-insumo-detalle", 24);
    i0.ɵɵlistener("volver", function AlmacenPage_Case_25_Conditional_0_Template_app_insumo_detalle_volver_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.mostrarVista("listado")); })("editar", function AlmacenPage_Case_25_Conditional_0_Template_app_insumo_detalle_editar_0_listener() { const i_r4 = i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.abrirFormulario(i_r4)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("insumo", ctx);
} }
function AlmacenPage_Case_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, AlmacenPage_Case_25_Conditional_0_Template, 1, 1, "app-insumo-detalle", 23);
} if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵconditional((tmp_1_0 = ctx_r1.seleccionado()) ? 0 : -1, tmp_1_0);
} }
function AlmacenPage_Case_26_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-insumo-form", 25);
    i0.ɵɵlistener("guardado", function AlmacenPage_Case_26_Template_app_insumo_form_guardado_0_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.guardar($event)); })("cancelar", function AlmacenPage_Case_26_Template_app_insumo_form_cancelar_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.mostrarVista("listado")); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("insumo", ctx_r1.editando() ? ctx_r1.seleccionado() : null)("unidades", ctx_r1.svc.unidades())("categorias", ctx_r1.svc.categorias)("guardando", ctx_r1.guardando());
} }
/**
 * CONTROLADOR de Almacén: decide qué vista se muestra y coordina servicio ↔ componentes.
 * No contiene datos ni marcado de tablas/formularios (eso vive en components/ y en el servicio).
 */
export class AlmacenPage {
    bootstrapCss = inject(BootstrapCssService);
    v = inject(VanabbyService);
    auth = inject(AuthService);
    svc = inject(AlmacenService);
    modalEliminar = viewChild.required(EliminarInsumoModalComponent, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "modalEliminar" }] : /* istanbul ignore next */ []));
    hoy = new Date();
    fechaISO = aISO(this.hoy);
    fechaActual = formatearFecha(this.hoy);
    vista = signal('listado', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "vista" }] : /* istanbul ignore next */ []));
    seleccionado = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "seleccionado" }] : /* istanbul ignore next */ []));
    editando = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editando" }] : /* istanbul ignore next */ []));
    guardando = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "guardando" }] : /* istanbul ignore next */ []));
    ngOnInit() { this.bootstrapCss.enable(); this.svc.cargar(); }
    ngOnDestroy() { this.bootstrapCss.disable(); }
    cerrarSesion(ev) {
        ev.preventDefault();
        if (confirm('¿Deseas cerrar sesión?'))
            this.auth.cerrarSesion();
    }
    mostrarVista(v) { this.vista.set(v); window.scrollTo(0, 0); }
    ver(i) { this.seleccionado.set(i); this.mostrarVista('detalle'); }
    abrirFormulario(i) {
        this.editando.set(!!i);
        this.seleccionado.set(i ?? null);
        this.mostrarVista('formulario');
    }
    guardar(f) {
        const i = this.editando() ? this.seleccionado() : null;
        const peticion = i ? this.svc.actualizar(i.id, f) : this.svc.crear(f);
        this.guardando.set(true);
        peticion.subscribe({
            next: (n) => {
                this.guardando.set(false);
                this.v.toast(i ? `«${n.nombre}» actualizado.` : `«${n.nombre}» agregado al almacén.`, 'ok');
                this.mostrarVista('listado');
            },
            error: () => this.guardando.set(false),
        });
    }
    pedirEliminar(i) { this.seleccionado.set(i); this.modalEliminar().abrir(); }
    confirmarEliminar() {
        const i = this.seleccionado();
        if (!i)
            return;
        this.svc.eliminar(i.id).subscribe(() => {
            this.modalEliminar().cerrar();
            this.v.toast(`«${i.nombre}» eliminado.`, 'ok');
            this.seleccionado.set(null);
        });
    }
    static ɵfac = function AlmacenPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AlmacenPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AlmacenPage, selectors: [["app-almacen"]], viewQuery: function AlmacenPage_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuerySignal(ctx.modalEliminar, EliminarInsumoModalComponent, 5);
        } if (rf & 2) {
            i0.ɵɵqueryAdvance();
        } }, decls: 28, vars: 6, consts: [[1, "menu-lateral", "position-fixed", "top-0", "start-0", "h-100", "border-end"], ["routerLink", "/inicio", 1, "marca", "d-block", "text-center", "text-decoration-none", "py-4"], [1, "d-block"], ["aria-label", "Navegaci\u00F3n principal", 1, "px-2"], ["routerLink", "/inicio", 1, "enlace-menu", "d-flex", "flex-column", "align-items-center", "gap-2", "rounded-3", "py-3"], ["aria-hidden", "true", 1, "bi", "bi-house-door", "fs-4"], [1, "estructura-principal"], [1, "barra-superior", "bg-white", "border-bottom", "d-flex", "align-items-center", "justify-content-end", "gap-3", "px-4"], ["aria-hidden", "true", 1, "bi", "bi-person-circle", "fs-1"], [1, "datos-usuario"], [1, "text-secondary"], ["id", "fecha-actual", 1, "border-start", "ps-3", "text-nowrap"], ["href", "/login", "aria-label", "Cerrar sesi\u00F3n", 1, "text-dark", "fs-4", "ms-2", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-box-arrow-right"], [1, "container-fluid", "px-3", "px-lg-4", "py-4"], ["aria-labelledby", "titulo-almacen", 1, "vista-almacen"], [3, "insumo", "unidades", "categorias", "guardando"], [3, "confirmar", "nombre"], [1, "mb-3"], ["id", "titulo-almacen", 1, "fs-4", "fw-bold", "mb-1"], [1, "small", "text-secondary", "mb-0"], [3, "total", "bajo", "porCaducar"], [3, "agregar", "ver", "editar", "eliminar", "insumos", "cargando"], [3, "insumo"], [3, "volver", "editar", "insumo"], [3, "guardado", "cancelar", "insumo", "unidades", "categorias", "guardando"]], template: function AlmacenPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "aside", 0)(1, "a", 1)(2, "strong");
            i0.ɵɵtext(3, "VANABBY");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "small", 2);
            i0.ɵɵtext(5, "Reposter\u00EDa");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "nav", 3)(7, "a", 4);
            i0.ɵɵelement(8, "i", 5);
            i0.ɵɵelementStart(9, "span");
            i0.ɵɵtext(10, "Inicio");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(11, "div", 6)(12, "header", 7);
            i0.ɵɵelement(13, "i", 8);
            i0.ɵɵelementStart(14, "div", 9)(15, "strong", 2);
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "small", 10);
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "time", 11);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "a", 12);
            i0.ɵɵlistener("click", function AlmacenPage_Template_a_click_21_listener($event) { return ctx.cerrarSesion($event); });
            i0.ɵɵelement(22, "i", 13);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(23, "main", 14);
            i0.ɵɵconditionalCreate(24, AlmacenPage_Case_24_Template, 8, 5, "section", 15)(25, AlmacenPage_Case_25_Template, 1, 1)(26, AlmacenPage_Case_26_Template, 1, 4, "app-insumo-form", 16);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(27, "app-eliminar-insumo-modal", 17);
            i0.ɵɵlistener("confirmar", function AlmacenPage_Template_app_eliminar_insumo_modal_confirmar_27_listener() { return ctx.confirmarEliminar(); });
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            let tmp_4_0;
            i0.ɵɵadvance(16);
            i0.ɵɵtextInterpolate(ctx.auth.usuario()?.nombre);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.auth.rolEtiqueta());
            i0.ɵɵadvance();
            i0.ɵɵattribute("datetime", ctx.fechaISO);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.fechaActual);
            i0.ɵɵadvance(4);
            i0.ɵɵconditional((tmp_4_0 = ctx.vista()) === "listado" ? 24 : tmp_4_0 === "detalle" ? 25 : tmp_4_0 === "formulario" ? 26 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("nombre", ctx.seleccionado()?.nombre ?? "");
        } }, dependencies: [RouterLink, ResumenAlmacenComponent, InsumosListaComponent, InsumoDetalleComponent,
            InsumoFormComponent, EliminarInsumoModalComponent], styles: [":root {\r\n    --%NS%morado: #8857ef;\r\n    --%NS%morado-oscuro: #7043d5;\r\n    --%NS%lila: #f2e9ff;\r\n    --%NS%fondo: #faf9f7;\r\n}\r\n\r\nbody {\r\n    background: var(--%NS%fondo);\r\n    color: #252b38;\r\n    font-size: 14px;\r\n}\r\n\r\n/* Estructura */\r\n\r\n.menu-lateral {\r\n    width: 100px;\r\n    background: #f5f4f9;\r\n    z-index: 1020;\r\n}\r\n\r\n.marca {\r\n    color: #77717e;\r\n}\r\n\r\n.marca strong {\r\n    font-size: 16px;\r\n    font-weight: 500;\r\n}\r\n\r\n.marca small {\r\n    font-size: 10px;\r\n}\r\n\r\n.enlace-menu {\r\n    background: #edebf3;\r\n    color: #292633;\r\n    font-size: 13px;\r\n    font-weight: 600;\r\n    text-decoration: none;\r\n}\r\n\r\n.enlace-menu:hover {\r\n    background: var(--%NS%lila);\r\n    color: var(--%NS%morado-oscuro);\r\n}\r\n\r\n.estructura-principal {\r\n    min-height: 100vh;\r\n    margin-left: 100px;\r\n}\r\n\r\n.barra-superior {\r\n    min-height: 84px;\r\n}\r\n\r\n.datos-usuario {\r\n    line-height: 1.3;\r\n}\r\n\r\n.datos-usuario small {\r\n    font-size: 12px;\r\n}\r\n\r\n/* Colores y botones */\r\n\r\n.boton-morado {\r\n    background: var(--%NS%morado);\r\n    border-color: var(--%NS%morado);\r\n    color: white;\r\n}\r\n\r\n.boton-morado:hover,\r\n.boton-morado:focus-visible {\r\n    background: var(--%NS%morado-oscuro);\r\n    border-color: var(--%NS%morado-oscuro);\r\n    color: white;\r\n}\r\n\r\n.texto-morado {\r\n    color: var(--%NS%morado);\r\n}\r\n\r\n.boton-volver {\r\n    color: var(--%NS%morado);\r\n    font-size: 13px;\r\n    text-decoration: none;\r\n}\r\n\r\n.boton-volver:hover {\r\n    color: var(--%NS%morado-oscuro);\r\n    text-decoration: underline;\r\n}\r\n\r\n/* Tarjetas e indicadores */\r\n\r\n.tarjeta-panel {\r\n    border: 1px solid #eeebf2;\r\n    border-radius: 15px;\r\n    box-shadow: 0 3px 10px rgba(35, 25, 50, 0.04);\r\n}\r\n\r\n.icono-indicador {\r\n    display: inline-grid;\r\n    width: 42px;\r\n    height: 42px;\r\n    place-items: center;\r\n    border-radius: 12px;\r\n    background: var(--%NS%lila);\r\n    color: var(--%NS%morado);\r\n    font-size: 20px;\r\n}\r\n\r\n.formulario-contenedor {\r\n    max-width: 780px;\r\n}\r\n\r\n/* B\u00FAsqueda y tabla */\r\n\r\n.campo-busqueda {\r\n    width: 320px;\r\n}\r\n\r\n.tabla-insumos {\r\n    min-width: 720px;\r\n    font-size: 12px;\r\n}\r\n\r\n.tabla-insumos thead th {\r\n    padding: 13px 16px;\r\n    color: #929aaa;\r\n    font-size: 11px;\r\n    font-weight: 500;\r\n    white-space: nowrap;\r\n}\r\n\r\n.tabla-insumos tbody td,\r\n.tabla-insumos tbody th {\r\n    padding: 12px 16px;\r\n    color: #596171;\r\n}\r\n\r\n.tabla-insumos tbody th {\r\n    color: #252b38;\r\n    font-weight: 600;\r\n}\r\n\r\n.tabla-insumos .btn {\r\n    color: #718096;\r\n}\r\n\r\n.tabla-insumos .btn:hover {\r\n    background: var(--%NS%lila);\r\n    color: var(--%NS%morado);\r\n}\r\n\r\n.tabla-insumos tbody tr[hidden],\r\n#sin-resultados[hidden] {\r\n    display: none;\r\n}\r\n\r\n/* Estados */\r\n\r\n.estado-disponible,\r\n.estado-bajo,\r\n.estado-critico {\r\n    padding: 6px 11px;\r\n    border-radius: 20px;\r\n    font-weight: 500;\r\n}\r\n\r\n.estado-disponible {\r\n    background: #d7f8e8;\r\n    color: #16865f;\r\n}\r\n\r\n.estado-bajo {\r\n    background: #fff0c9;\r\n    color: #996714;\r\n}\r\n\r\n.estado-critico {\r\n    background: #ffe0e0;\r\n    color: #b33d47;\r\n}\r\n\r\n.pagination .page-item.active .page-link {\r\n    background: var(--%NS%morado);\r\n    border-color: var(--%NS%morado);\r\n}\r\n\r\n/* Detalles */\r\n\r\n#vista-detalle dl dt {\r\n    margin-bottom: 7px;\r\n    color: #929aaa;\r\n    font-size: 12px;\r\n    font-weight: 400;\r\n}\r\n\r\n#vista-detalle dl dd {\r\n    padding-bottom: 12px;\r\n    border-bottom: 1px solid #ededf0;\r\n    font-size: 14px;\r\n    font-weight: 600;\r\n}\r\n\r\n/* Formulario */\r\n\r\n.form-label {\r\n    margin-bottom: 7px;\r\n    font-size: 12px;\r\n    font-weight: 600;\r\n}\r\n\r\n.form-control,\r\n.form-select {\r\n    font-size: 13px;\r\n}\r\n\r\n.form-control:focus,\r\n.form-select:focus {\r\n    border-color: var(--%NS%morado);\r\n    box-shadow: 0 0 0 0.2rem rgba(136, 87, 239, 0.12);\r\n}\r\n\r\n/* Modal de eliminaci\u00F3n */\r\n\r\n.modal-eliminar {\r\n    max-width: 420px;\r\n}\r\n\r\n.modal-vanabby {\r\n    overflow: hidden;\r\n    border: none;\r\n    border-radius: 16px;\r\n}\r\n\r\n.modal-vanabby .modal-footer {\r\n    padding: 14px 24px;\r\n}\r\n\r\n.icono-eliminar {\r\n    display: inline-grid;\r\n    width: 42px;\r\n    height: 42px;\r\n    place-items: center;\r\n    border-radius: 50%;\r\n    background: #ffe3e3;\r\n    color: #e5484d;\r\n    font-size: 21px;\r\n}\r\n\r\n/* Transici\u00F3n entre vistas */\r\n\r\n.vista-almacen:not(.d-none) {\r\n    animation: mostrar-vista 0.25s ease-out;\r\n}\r\n\r\n@keyframes mostrar-vista {\r\n    from {\r\n        opacity: 0;\r\n        transform: translateY(8px);\r\n    }\r\n\r\n    to {\r\n        opacity: 1;\r\n        transform: translateY(0);\r\n    }\r\n}\r\n\r\n/* Pantallas peque\u00F1as */\r\n\r\n@media (max-width: 767px) {\r\n\r\n    .menu-lateral {\r\n        width: 70px;\r\n    }\r\n\r\n    .marca strong {\r\n        font-size: 11px;\r\n    }\r\n\r\n    .marca small {\r\n        font-size: 9px;\r\n    }\r\n\r\n    .estructura-principal {\r\n        margin-left: 70px;\r\n    }\r\n\r\n    .barra-superior {\r\n        min-height: 68px;\r\n        gap: 10px !important;\r\n        padding: 10px !important;\r\n    }\r\n\r\n    .datos-usuario {\r\n        display: none;\r\n    }\r\n\r\n    .campo-busqueda {\r\n        width: 100%;\r\n    }\r\n\r\n    .formulario-contenedor .card-body {\r\n        padding: 18px !important;\r\n    }\r\n\r\n    .modal-eliminar {\r\n        max-width: calc(100% - 24px);\r\n        margin-inline: auto;\r\n    }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n    .vista-almacen:not(.d-none) {\r\n        animation: none;\r\n    }\r\n}"], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AlmacenPage, [{
        type: Component,
        args: [{ selector: 'app-almacen', imports: [
                    RouterLink, ResumenAlmacenComponent, InsumosListaComponent, InsumoDetalleComponent,
                    InsumoFormComponent, EliminarInsumoModalComponent,
                ], encapsulation: ViewEncapsulation.None, template: "<!-- Navegaci\u00F3n lateral -->\r\n<aside class=\"menu-lateral position-fixed top-0 start-0 h-100 border-end\">\r\n\r\n    <a routerLink=\"/inicio\" class=\"marca d-block text-center text-decoration-none py-4\">\r\n        <strong>VANABBY</strong>\r\n        <small class=\"d-block\">Reposter\u00EDa</small>\r\n    </a>\r\n\r\n    <nav class=\"px-2\" aria-label=\"Navegaci\u00F3n principal\">\r\n        <a routerLink=\"/inicio\"\r\n           class=\"enlace-menu d-flex flex-column align-items-center gap-2 rounded-3 py-3\">\r\n            <i class=\"bi bi-house-door fs-4\" aria-hidden=\"true\"></i>\r\n            <span>Inicio</span>\r\n        </a>\r\n    </nav>\r\n\r\n</aside>\r\n\r\n<div class=\"estructura-principal\">\r\n\r\n    <!-- Barra superior -->\r\n    <header class=\"barra-superior bg-white border-bottom d-flex align-items-center justify-content-end gap-3 px-4\">\r\n\r\n        <i class=\"bi bi-person-circle fs-1\" aria-hidden=\"true\"></i>\r\n\r\n        <div class=\"datos-usuario\">\r\n            <strong class=\"d-block\">{{ auth.usuario()?.nombre }}</strong>\r\n            <small class=\"text-secondary\">{{ auth.rolEtiqueta() }}</small>\r\n        </div>\r\n\r\n        <time id=\"fecha-actual\" class=\"border-start ps-3 text-nowrap\" [attr.datetime]=\"fechaISO\">{{ fechaActual }}</time>\r\n\r\n        <a href=\"/login\" (click)=\"cerrarSesion($event)\" class=\"text-dark fs-4 ms-2\" aria-label=\"Cerrar sesi\u00F3n\">\r\n            <i class=\"bi bi-box-arrow-right\" aria-hidden=\"true\"></i>\r\n        </a>\r\n\r\n    </header>\r\n\r\n    <main class=\"container-fluid px-3 px-lg-4 py-4\">\r\n\r\n        @switch (vista()) {\r\n            @case ('listado') {\r\n                <section class=\"vista-almacen\" aria-labelledby=\"titulo-almacen\">\r\n                    <header class=\"mb-3\">\r\n                        <h1 id=\"titulo-almacen\" class=\"fs-4 fw-bold mb-1\">Almac\u00E9n</h1>\r\n                        <p class=\"small text-secondary mb-0\">Control de insumos y existencias.</p>\r\n                    </header>\r\n\r\n                    <app-resumen-almacen [total]=\"svc.resumen().total\" [bajo]=\"svc.resumen().bajo\" [porCaducar]=\"svc.resumen().porCaducar\" />\r\n\r\n                    <app-insumos-lista\r\n                        [insumos]=\"svc.insumos()\" [cargando]=\"svc.cargando()\"\r\n                        (agregar)=\"abrirFormulario()\" (ver)=\"ver($event)\"\r\n                        (editar)=\"abrirFormulario($event)\" (eliminar)=\"pedirEliminar($event)\" />\r\n                </section>\r\n            }\r\n            @case ('detalle') {\r\n                @if (seleccionado(); as i) {\r\n                    <app-insumo-detalle [insumo]=\"i\" (volver)=\"mostrarVista('listado')\" (editar)=\"abrirFormulario(i)\" />\r\n                }\r\n            }\r\n            @case ('formulario') {\r\n                <app-insumo-form\r\n                    [insumo]=\"editando() ? seleccionado() : null\" [unidades]=\"svc.unidades()\" [categorias]=\"svc.categorias\"\r\n                    [guardando]=\"guardando()\" (guardado)=\"guardar($event)\" (cancelar)=\"mostrarVista('listado')\" />\r\n            }\r\n        }\r\n\r\n    </main>\r\n</div>\r\n\r\n<app-eliminar-insumo-modal [nombre]=\"seleccionado()?.nombre ?? ''\" (confirmar)=\"confirmarEliminar()\" />\r\n", styles: [":root {\r\n    --morado: #8857ef;\r\n    --morado-oscuro: #7043d5;\r\n    --lila: #f2e9ff;\r\n    --fondo: #faf9f7;\r\n}\r\n\r\nbody {\r\n    background: var(--fondo);\r\n    color: #252b38;\r\n    font-size: 14px;\r\n}\r\n\r\n/* Estructura */\r\n\r\n.menu-lateral {\r\n    width: 100px;\r\n    background: #f5f4f9;\r\n    z-index: 1020;\r\n}\r\n\r\n.marca {\r\n    color: #77717e;\r\n}\r\n\r\n.marca strong {\r\n    font-size: 16px;\r\n    font-weight: 500;\r\n}\r\n\r\n.marca small {\r\n    font-size: 10px;\r\n}\r\n\r\n.enlace-menu {\r\n    background: #edebf3;\r\n    color: #292633;\r\n    font-size: 13px;\r\n    font-weight: 600;\r\n    text-decoration: none;\r\n}\r\n\r\n.enlace-menu:hover {\r\n    background: var(--lila);\r\n    color: var(--morado-oscuro);\r\n}\r\n\r\n.estructura-principal {\r\n    min-height: 100vh;\r\n    margin-left: 100px;\r\n}\r\n\r\n.barra-superior {\r\n    min-height: 84px;\r\n}\r\n\r\n.datos-usuario {\r\n    line-height: 1.3;\r\n}\r\n\r\n.datos-usuario small {\r\n    font-size: 12px;\r\n}\r\n\r\n/* Colores y botones */\r\n\r\n.boton-morado {\r\n    background: var(--morado);\r\n    border-color: var(--morado);\r\n    color: white;\r\n}\r\n\r\n.boton-morado:hover,\r\n.boton-morado:focus-visible {\r\n    background: var(--morado-oscuro);\r\n    border-color: var(--morado-oscuro);\r\n    color: white;\r\n}\r\n\r\n.texto-morado {\r\n    color: var(--morado);\r\n}\r\n\r\n.boton-volver {\r\n    color: var(--morado);\r\n    font-size: 13px;\r\n    text-decoration: none;\r\n}\r\n\r\n.boton-volver:hover {\r\n    color: var(--morado-oscuro);\r\n    text-decoration: underline;\r\n}\r\n\r\n/* Tarjetas e indicadores */\r\n\r\n.tarjeta-panel {\r\n    border: 1px solid #eeebf2;\r\n    border-radius: 15px;\r\n    box-shadow: 0 3px 10px rgba(35, 25, 50, 0.04);\r\n}\r\n\r\n.icono-indicador {\r\n    display: inline-grid;\r\n    width: 42px;\r\n    height: 42px;\r\n    place-items: center;\r\n    border-radius: 12px;\r\n    background: var(--lila);\r\n    color: var(--morado);\r\n    font-size: 20px;\r\n}\r\n\r\n.formulario-contenedor {\r\n    max-width: 780px;\r\n}\r\n\r\n/* B\u00FAsqueda y tabla */\r\n\r\n.campo-busqueda {\r\n    width: 320px;\r\n}\r\n\r\n.tabla-insumos {\r\n    min-width: 720px;\r\n    font-size: 12px;\r\n}\r\n\r\n.tabla-insumos thead th {\r\n    padding: 13px 16px;\r\n    color: #929aaa;\r\n    font-size: 11px;\r\n    font-weight: 500;\r\n    white-space: nowrap;\r\n}\r\n\r\n.tabla-insumos tbody td,\r\n.tabla-insumos tbody th {\r\n    padding: 12px 16px;\r\n    color: #596171;\r\n}\r\n\r\n.tabla-insumos tbody th {\r\n    color: #252b38;\r\n    font-weight: 600;\r\n}\r\n\r\n.tabla-insumos .btn {\r\n    color: #718096;\r\n}\r\n\r\n.tabla-insumos .btn:hover {\r\n    background: var(--lila);\r\n    color: var(--morado);\r\n}\r\n\r\n.tabla-insumos tbody tr[hidden],\r\n#sin-resultados[hidden] {\r\n    display: none;\r\n}\r\n\r\n/* Estados */\r\n\r\n.estado-disponible,\r\n.estado-bajo,\r\n.estado-critico {\r\n    padding: 6px 11px;\r\n    border-radius: 20px;\r\n    font-weight: 500;\r\n}\r\n\r\n.estado-disponible {\r\n    background: #d7f8e8;\r\n    color: #16865f;\r\n}\r\n\r\n.estado-bajo {\r\n    background: #fff0c9;\r\n    color: #996714;\r\n}\r\n\r\n.estado-critico {\r\n    background: #ffe0e0;\r\n    color: #b33d47;\r\n}\r\n\r\n.pagination .page-item.active .page-link {\r\n    background: var(--morado);\r\n    border-color: var(--morado);\r\n}\r\n\r\n/* Detalles */\r\n\r\n#vista-detalle dl dt {\r\n    margin-bottom: 7px;\r\n    color: #929aaa;\r\n    font-size: 12px;\r\n    font-weight: 400;\r\n}\r\n\r\n#vista-detalle dl dd {\r\n    padding-bottom: 12px;\r\n    border-bottom: 1px solid #ededf0;\r\n    font-size: 14px;\r\n    font-weight: 600;\r\n}\r\n\r\n/* Formulario */\r\n\r\n.form-label {\r\n    margin-bottom: 7px;\r\n    font-size: 12px;\r\n    font-weight: 600;\r\n}\r\n\r\n.form-control,\r\n.form-select {\r\n    font-size: 13px;\r\n}\r\n\r\n.form-control:focus,\r\n.form-select:focus {\r\n    border-color: var(--morado);\r\n    box-shadow: 0 0 0 0.2rem rgba(136, 87, 239, 0.12);\r\n}\r\n\r\n/* Modal de eliminaci\u00F3n */\r\n\r\n.modal-eliminar {\r\n    max-width: 420px;\r\n}\r\n\r\n.modal-vanabby {\r\n    overflow: hidden;\r\n    border: none;\r\n    border-radius: 16px;\r\n}\r\n\r\n.modal-vanabby .modal-footer {\r\n    padding: 14px 24px;\r\n}\r\n\r\n.icono-eliminar {\r\n    display: inline-grid;\r\n    width: 42px;\r\n    height: 42px;\r\n    place-items: center;\r\n    border-radius: 50%;\r\n    background: #ffe3e3;\r\n    color: #e5484d;\r\n    font-size: 21px;\r\n}\r\n\r\n/* Transici\u00F3n entre vistas */\r\n\r\n.vista-almacen:not(.d-none) {\r\n    animation: mostrar-vista 0.25s ease-out;\r\n}\r\n\r\n@keyframes mostrar-vista {\r\n    from {\r\n        opacity: 0;\r\n        transform: translateY(8px);\r\n    }\r\n\r\n    to {\r\n        opacity: 1;\r\n        transform: translateY(0);\r\n    }\r\n}\r\n\r\n/* Pantallas peque\u00F1as */\r\n\r\n@media (max-width: 767px) {\r\n\r\n    .menu-lateral {\r\n        width: 70px;\r\n    }\r\n\r\n    .marca strong {\r\n        font-size: 11px;\r\n    }\r\n\r\n    .marca small {\r\n        font-size: 9px;\r\n    }\r\n\r\n    .estructura-principal {\r\n        margin-left: 70px;\r\n    }\r\n\r\n    .barra-superior {\r\n        min-height: 68px;\r\n        gap: 10px !important;\r\n        padding: 10px !important;\r\n    }\r\n\r\n    .datos-usuario {\r\n        display: none;\r\n    }\r\n\r\n    .campo-busqueda {\r\n        width: 100%;\r\n    }\r\n\r\n    .formulario-contenedor .card-body {\r\n        padding: 18px !important;\r\n    }\r\n\r\n    .modal-eliminar {\r\n        max-width: calc(100% - 24px);\r\n        margin-inline: auto;\r\n    }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n    .vista-almacen:not(.d-none) {\r\n        animation: none;\r\n    }\r\n}"] }]
    }], null, { modalEliminar: [{ type: i0.ViewChild, args: [i0.forwardRef(() => EliminarInsumoModalComponent), { isSignal: true }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AlmacenPage, { className: "AlmacenPage", filePath: "src/app/pages/almacen/almacen.page.ts", lineNumber: 31 }); })();
