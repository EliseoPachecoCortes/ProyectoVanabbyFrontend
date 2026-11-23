import { Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { VanabbyService } from '../../core/vanabby.service';
import { VbConfirmComponent } from '../../shared/ui/vb-confirm.component';
import { VbShellComponent } from '../../shared/ui/vb-shell.component';
import { AlmacenService } from '../almacen/almacen.service';
import { ComprasService } from './compras.service';
import { HistorialComprasComponent } from './components/historial-compras.component';
import { InsumosPanelComponent } from './components/insumos-panel.component';
import { OrdenCompraComponent } from './components/orden-compra.component';
import { ProveedorFormModalComponent } from './components/proveedor-form-modal.component';
import { ProveedoresListaModalComponent } from './components/proveedores-lista-modal.component';
import { RecibirCompraModalComponent } from './components/recibir-compra-modal.component';
import * as i0 from "@angular/core";
function ComprasPage_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-proveedor-form-modal", 13);
    i0.ɵɵlistener("guardado", function ComprasPage_Conditional_18_Template_app_proveedor_form_modal_guardado_0_listener($event) { const fp_r2 = i0.ɵɵrestoreView(_r1); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.guardarProveedor(fp_r2.editando, $event)); })("cerrar", function ComprasPage_Conditional_18_Template_app_proveedor_form_modal_cerrar_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.formProveedor.set(null)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("proveedor", ctx.editando);
} }
function ComprasPage_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-proveedores-lista-modal", 14);
    i0.ɵɵlistener("cerrar", function ComprasPage_Conditional_19_Template_app_proveedores_lista_modal_cerrar_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.listaAbierta.set(false)); })("editar", function ComprasPage_Conditional_19_Template_app_proveedores_lista_modal_editar_0_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(); ctx_r2.listaAbierta.set(false); return i0.ɵɵresetView(ctx_r2.abrirFormProveedor($event)); })("eliminar", function ComprasPage_Conditional_19_Template_app_proveedores_lista_modal_eliminar_0_listener($event) { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.eliminando.set($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("proveedores", ctx_r2.svc.proveedores());
} }
function ComprasPage_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "vb-confirm", 15);
    i0.ɵɵlistener("confirmar", function ComprasPage_Conditional_20_Template_vb_confirm_confirmar_0_listener() { const p_r6 = i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.confirmarEliminar(p_r6)); })("cancelar", function ComprasPage_Conditional_20_Template_vb_confirm_cancelar_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.eliminando.set(null)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("nombre", ctx.nombre);
} }
function ComprasPage_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-recibir-compra-modal", 16);
    i0.ɵɵlistener("confirmar", function ComprasPage_Conditional_21_Template_app_recibir_compra_modal_confirmar_0_listener($event) { const c_r8 = i0.ɵɵrestoreView(_r7); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.recibir(c_r8, $event)); })("cerrar", function ComprasPage_Conditional_21_Template_app_recibir_compra_modal_cerrar_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.recibiendo.set(null)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("compra", ctx);
} }
/**
 * CONTROLADOR de Compras. Conserva el estado de la orden en construcción y los modales abiertos;
 * los datos viven en ComprasService / AlmacenService y el marcado en components/.
 */
export class ComprasPage {
    svc = inject(ComprasService);
    almacen = inject(AlmacenService);
    auth = inject(AuthService);
    v = inject(VanabbyService);
    // Orden en construcción
    orden = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "orden" }] : /* istanbul ignore next */ []));
    proveedorSel = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "proveedorSel" }] : /* istanbul ignore next */ []));
    fechaEsperada = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fechaEsperada" }] : /* istanbul ignore next */ []));
    guardando = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "guardando" }] : /* istanbul ignore next */ []));
    lineas = computed(() => this.orden().flatMap((o) => {
        const insumo = this.almacen.insumos().find((i) => i.id === o.ingredienteId);
        return insumo ? [{ ...o, insumo }] : [];
    }), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "lineas" }] : /* istanbul ignore next */ []));
    total = computed(() => this.lineas().reduce((s, l) => s + l.cantidad * l.insumo.costo, 0), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    // Modales
    formProveedor = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "formProveedor" }] : /* istanbul ignore next */ []));
    listaAbierta = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "listaAbierta" }] : /* istanbul ignore next */ []));
    eliminando = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "eliminando" }] : /* istanbul ignore next */ []));
    recibiendo = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "recibiendo" }] : /* istanbul ignore next */ []));
    ngOnInit() { this.svc.cargar(); }
    // ---------- Orden ----------
    agregar(id) {
        this.orden.update((l) => (l.some((x) => x.ingredienteId === id)
            ? l.map((x) => (x.ingredienteId === id ? { ...x, cantidad: x.cantidad + 1 } : x))
            : [...l, { ingredienteId: id, cantidad: 1 }]));
    }
    cambiar(id, delta) { this.fijar(id, (this.orden().find((x) => x.ingredienteId === id)?.cantidad ?? 0) + delta); }
    /** Cantidad <= 0 equivale a quitar el renglón. */
    fijar(id, cantidad) {
        this.orden.update((l) => l.map((x) => (x.ingredienteId === id ? { ...x, cantidad } : x)).filter((x) => x.cantidad > 0));
    }
    quitar(id) { this.orden.update((l) => l.filter((x) => x.ingredienteId !== id)); }
    registrarCompra() {
        if (!this.proveedorSel())
            return this.v.toast('Selecciona un proveedor.', 'error');
        if (!this.orden().length)
            return this.v.toast('Agrega al menos un insumo a la orden.', 'error');
        this.guardando.set(true);
        this.svc.registrar(Number(this.proveedorSel()), this.fechaEsperada() || null, this.orden()).subscribe({
            next: (c) => {
                this.guardando.set(false);
                this.v.toast(`Compra CMP-${c.id} registrada con ${c.proveedor} por ${this.v.moneda(c.total)}. Queda pendiente de recibir.`, 'ok');
                this.orden.set([]);
                this.proveedorSel.set('');
                this.fechaEsperada.set('');
            },
            error: () => this.guardando.set(false),
        });
    }
    recibir(c, lotes) {
        this.svc.recibir(c.id, lotes).subscribe(() => {
            this.recibiendo.set(null);
            this.v.toast(`CMP-${c.id} recibida: existencias actualizadas en el almacén.`, 'ok');
        });
    }
    cancelarCompra(c) {
        if (!confirm(`¿Cancelar la compra CMP-${c.id} con ${c.proveedor}?`))
            return;
        this.svc.cancelar(c.id).subscribe(() => this.v.toast(`CMP-${c.id} cancelada.`));
    }
    // ---------- Proveedores ----------
    abrirFormProveedor(p = null) { this.formProveedor.set({ editando: p }); }
    guardarProveedor(editando, f) {
        this.svc.guardarProveedor(editando?.id ?? null, f).subscribe(() => {
            this.formProveedor.set(null);
            this.v.toast(editando ? 'Proveedor actualizado.' : 'Proveedor registrado.', 'ok');
        });
    }
    confirmarEliminar(p) {
        this.svc.eliminarProveedor(p.id).subscribe(() => { this.eliminando.set(null); this.v.toast('Proveedor eliminado.'); });
    }
    static ɵfac = function ComprasPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ComprasPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ComprasPage, selectors: [["app-compras"]], decls: 22, vars: 13, consts: [[1, "banner"], [1, "banner__actions"], [1, "btn", "btn-green", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-person-plus"], [1, "compras-grid"], [3, "agregar", "insumos"], [3, "proveedorCambio", "fechaCambio", "quitar", "cambiar", "fijar", "registrar", "lineas", "proveedores", "proveedorSel", "fechaEsperada", "total", "guardando"], [2, "margin-top", "22px"], [3, "recibir", "cancelar", "compras"], [3, "proveedor"], [3, "proveedores"], ["titulo", "Eliminar Proveedor", "mensaje", "\u00BFEst\u00E1s seguro de que deseas eliminar este proveedor?", 3, "nombre"], [3, "compra"], [3, "guardado", "cerrar", "proveedor"], [3, "cerrar", "editar", "eliminar", "proveedores"], ["titulo", "Eliminar Proveedor", "mensaje", "\u00BFEst\u00E1s seguro de que deseas eliminar este proveedor?", 3, "confirmar", "cancelar", "nombre"], [3, "confirmar", "cerrar", "compra"]], template: function ComprasPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "vb-shell")(1, "section", 0)(2, "div")(3, "h1");
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Panel de Control de Compras");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 1)(8, "button", 2);
            i0.ɵɵlistener("click", function ComprasPage_Template_button_click_8_listener() { return ctx.abrirFormProveedor(); });
            i0.ɵɵelement(9, "i", 3);
            i0.ɵɵtext(10, " Registrar Proveedor");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "button", 2);
            i0.ɵɵlistener("click", function ComprasPage_Template_button_click_11_listener() { return ctx.listaAbierta.set(true); });
            i0.ɵɵtext(12, "Ver Proveedores");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(13, "div", 4)(14, "app-insumos-panel", 5);
            i0.ɵɵlistener("agregar", function ComprasPage_Template_app_insumos_panel_agregar_14_listener($event) { return ctx.agregar($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "app-orden-compra", 6);
            i0.ɵɵlistener("proveedorCambio", function ComprasPage_Template_app_orden_compra_proveedorCambio_15_listener($event) { return ctx.proveedorSel.set($event); })("fechaCambio", function ComprasPage_Template_app_orden_compra_fechaCambio_15_listener($event) { return ctx.fechaEsperada.set($event); })("quitar", function ComprasPage_Template_app_orden_compra_quitar_15_listener($event) { return ctx.quitar($event); })("cambiar", function ComprasPage_Template_app_orden_compra_cambiar_15_listener($event) { return ctx.cambiar($event.id, $event.delta); })("fijar", function ComprasPage_Template_app_orden_compra_fijar_15_listener($event) { return ctx.fijar($event.id, $event.cantidad); })("registrar", function ComprasPage_Template_app_orden_compra_registrar_15_listener() { return ctx.registrarCompra(); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "div", 7)(17, "app-historial-compras", 8);
            i0.ɵɵlistener("recibir", function ComprasPage_Template_app_historial_compras_recibir_17_listener($event) { return ctx.recibiendo.set($event); })("cancelar", function ComprasPage_Template_app_historial_compras_cancelar_17_listener($event) { return ctx.cancelarCompra($event); });
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(18, ComprasPage_Conditional_18_Template, 1, 1, "app-proveedor-form-modal", 9);
            i0.ɵɵconditionalCreate(19, ComprasPage_Conditional_19_Template, 1, 1, "app-proveedores-lista-modal", 10);
            i0.ɵɵconditionalCreate(20, ComprasPage_Conditional_20_Template, 1, 1, "vb-confirm", 11);
            i0.ɵɵconditionalCreate(21, ComprasPage_Conditional_21_Template, 1, 1, "app-recibir-compra-modal", 12);
        } if (rf & 2) {
            let tmp_9_0;
            let tmp_11_0;
            let tmp_12_0;
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1("\u00A1Hola ", ctx.auth.usuario()?.nombre, "!");
            i0.ɵɵadvance(10);
            i0.ɵɵproperty("insumos", ctx.almacen.insumos());
            i0.ɵɵadvance();
            i0.ɵɵproperty("lineas", ctx.lineas())("proveedores", ctx.svc.proveedores())("proveedorSel", ctx.proveedorSel())("fechaEsperada", ctx.fechaEsperada())("total", ctx.total())("guardando", ctx.guardando());
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("compras", ctx.svc.compras());
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_9_0 = ctx.formProveedor()) ? 18 : -1, tmp_9_0);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.listaAbierta() ? 19 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_11_0 = ctx.eliminando()) ? 20 : -1, tmp_11_0);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_12_0 = ctx.recibiendo()) ? 21 : -1, tmp_12_0);
        } }, dependencies: [VbShellComponent, VbConfirmComponent, InsumosPanelComponent, OrdenCompraComponent, HistorialComprasComponent,
            ProveedorFormModalComponent, ProveedoresListaModalComponent, RecibirCompraModalComponent], styles: ["/* ===== Compras ===== */\r\n.banner__actions { display: flex; gap: 10px; flex-wrap: wrap; }\r\n.compras-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 18px; align-items: start; }\r\n.panel-insumos { background: #eaf1fb; border-color: #d6e3f5; }\r\n.panel-orden { background: #fbeaee; border-color: #f3d5dc; }\r\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\r\n.panel-head h2 { margin: 0; }\r\n.buscador {\r\n  width: 100%; padding: 10px 14px; border-radius: 12px; border: 1px solid var(--%NS%line);\r\n  background: #fff; margin-bottom: 14px;\r\n}\r\n.insumos-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }\r\n.insumo {\r\n  background: #fff; border-radius: 12px; padding: 12px; display: grid;\r\n  grid-template-columns: 40px 1fr auto; gap: 10px; align-items: center; border: 1px solid var(--%NS%line);\r\n}\r\n.insumo__icono { width: 40px; height: 40px; border-radius: 10px; background: var(--%NS%lilac-soft); display: grid; place-items: center; font-size: 20px; }\r\n.insumo__nombre { font-weight: 600; font-size: 13px; }\r\n.insumo__sub { font-size: 11px; color: var(--%NS%muted); }\r\n.insumo__stock { grid-column: 3; grid-row: 1; justify-self: end; }\r\n.btn-add {\r\n  width: 28px; height: 28px; border-radius: 50%; background: var(--%NS%green); color: var(--%NS%green-text);\r\n  font-weight: 700; font-size: 16px; line-height: 1;\r\n}\r\n.btn-add:hover { background: #b7e5cb; }\r\n.nota { margin-top: 14px; }\r\n\r\n.orden-lista { margin: 14px 0; display: flex; flex-direction: column; gap: 10px; min-height: 90px; }\r\n.orden-vacio { color: var(--%NS%muted); font-size: 12px; text-align: center; padding: 24px 0; }\r\n.orden-item { background: #fff; border-radius: 12px; padding: 10px 12px; border: 1px solid var(--%NS%line); }\r\n.orden-item__top { display: flex; gap: 10px; align-items: center; }\r\n.orden-item__top .insumo__icono { width: 34px; height: 34px; font-size: 16px; }\r\n.orden-item__top > div { flex: 1; }\r\n.orden-item__qty { display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 12px; justify-content: space-between; }\r\n.qty { display: flex; align-items: center; gap: 8px; }\r\n.qty button { width: 24px; height: 24px; border-radius: 50%; font-weight: 700; }\r\n.qty .mas { background: var(--%NS%green); color: var(--%NS%green-text); }\r\n.qty .menos { background: var(--%NS%red); color: var(--%NS%red-text); }\r\n.orden-total { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\r\n.orden-total strong { font-size: 22px; color: #5a3fc0; }\r\n.btn-block { width: 100%; padding: 12px; }\r\n.center { text-align: center; }\r\n.sub { margin: 14px 0 8px; font-size: 13px; }\r\n.chip-nombre { background: #f4f3f7; border-radius: 8px; padding: 9px 12px; margin: 10px 0 6px; font-size: 13px; }\r\n\r\n@media (max-width: 960px) {\r\n  .compras-grid { grid-template-columns: 1fr; }\r\n  .insumos-grid { grid-template-columns: 1fr; }\r\n}\r\n\r\n/* Combos con b\u00FAsqueda (Insumos Relacionados) seg\u00FAn mockup */\r\n.combo { position: relative; margin-bottom: 8px; }\r\n.combo input { padding-right: 56px; }\r\n.combo__ico { position: absolute; right: 12px; top: 9px; font-size: 12px; color: var(--%NS%muted); pointer-events: none; }\r\n.combo input::-webkit-calendar-picker-indicator { opacity: 0; position: absolute; right: 0; width: 56px; }\r\n\r\n/* \u00CDconos de l\u00EDnea seg\u00FAn mockups */\r\n.insumo__icono .bi { font-size: 18px; color: #5a3fc0; }\r\n.orden-item__top .insumo__icono .bi { font-size: 16px; }\r\n.panel-head h2 .bi { margin-right: 6px; color: #5a3fc0; }\r\n.buscador-wrap .buscador { margin-bottom: 0; }\r\n.buscador-wrap { margin-bottom: 14px; }\r\n.combo__ico .bi { font-size: 12px; }\r\n.btn .bi { margin-right: 2px; }\r\n"], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ComprasPage, [{
        type: Component,
        args: [{ selector: 'app-compras', standalone: true, imports: [
                    VbShellComponent, VbConfirmComponent, InsumosPanelComponent, OrdenCompraComponent, HistorialComprasComponent,
                    ProveedorFormModalComponent, ProveedoresListaModalComponent, RecibirCompraModalComponent,
                ], encapsulation: ViewEncapsulation.None, template: "<vb-shell>\r\n  <section class=\"banner\">\r\n    <div><h1>\u00A1Hola {{ auth.usuario()?.nombre }}!</h1><p>Panel de Control de Compras</p></div>\r\n    <div class=\"banner__actions\">\r\n      <button class=\"btn btn-green\" (click)=\"abrirFormProveedor()\"><i class=\"bi bi-person-plus\" aria-hidden=\"true\"></i> Registrar Proveedor</button>\r\n      <button class=\"btn btn-green\" (click)=\"listaAbierta.set(true)\">Ver Proveedores</button>\r\n    </div>\r\n  </section>\r\n\r\n  <div class=\"compras-grid\">\r\n    <app-insumos-panel [insumos]=\"almacen.insumos()\" (agregar)=\"agregar($event)\" />\r\n    <app-orden-compra\r\n      [lineas]=\"lineas()\" [proveedores]=\"svc.proveedores()\" [proveedorSel]=\"proveedorSel()\" [fechaEsperada]=\"fechaEsperada()\"\r\n      [total]=\"total()\" [guardando]=\"guardando()\"\r\n      (proveedorCambio)=\"proveedorSel.set($event)\" (fechaCambio)=\"fechaEsperada.set($event)\"\r\n      (quitar)=\"quitar($event)\" (cambiar)=\"cambiar($event.id, $event.delta)\" (fijar)=\"fijar($event.id, $event.cantidad)\"\r\n      (registrar)=\"registrarCompra()\" />\r\n  </div>\r\n\r\n  <div style=\"margin-top:22px\">\r\n    <app-historial-compras [compras]=\"svc.compras()\" (recibir)=\"recibiendo.set($event)\" (cancelar)=\"cancelarCompra($event)\" />\r\n  </div>\r\n</vb-shell>\r\n\r\n@if (formProveedor(); as fp) {\r\n  <app-proveedor-form-modal [proveedor]=\"fp.editando\" (guardado)=\"guardarProveedor(fp.editando, $event)\" (cerrar)=\"formProveedor.set(null)\" />\r\n}\r\n@if (listaAbierta()) {\r\n  <app-proveedores-lista-modal\r\n    [proveedores]=\"svc.proveedores()\" (cerrar)=\"listaAbierta.set(false)\"\r\n    (editar)=\"listaAbierta.set(false); abrirFormProveedor($event)\" (eliminar)=\"eliminando.set($event)\" />\r\n}\r\n@if (eliminando(); as p) {\r\n  <vb-confirm titulo=\"Eliminar Proveedor\" mensaje=\"\u00BFEst\u00E1s seguro de que deseas eliminar este proveedor?\" [nombre]=\"p.nombre\"\r\n              (confirmar)=\"confirmarEliminar(p)\" (cancelar)=\"eliminando.set(null)\" />\r\n}\r\n@if (recibiendo(); as c) {\r\n  <app-recibir-compra-modal [compra]=\"c\" (confirmar)=\"recibir(c, $event)\" (cerrar)=\"recibiendo.set(null)\" />\r\n}\r\n", styles: ["/* ===== Compras ===== */\r\n.banner__actions { display: flex; gap: 10px; flex-wrap: wrap; }\r\n.compras-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 18px; align-items: start; }\r\n.panel-insumos { background: #eaf1fb; border-color: #d6e3f5; }\r\n.panel-orden { background: #fbeaee; border-color: #f3d5dc; }\r\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\r\n.panel-head h2 { margin: 0; }\r\n.buscador {\r\n  width: 100%; padding: 10px 14px; border-radius: 12px; border: 1px solid var(--line);\r\n  background: #fff; margin-bottom: 14px;\r\n}\r\n.insumos-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }\r\n.insumo {\r\n  background: #fff; border-radius: 12px; padding: 12px; display: grid;\r\n  grid-template-columns: 40px 1fr auto; gap: 10px; align-items: center; border: 1px solid var(--line);\r\n}\r\n.insumo__icono { width: 40px; height: 40px; border-radius: 10px; background: var(--lilac-soft); display: grid; place-items: center; font-size: 20px; }\r\n.insumo__nombre { font-weight: 600; font-size: 13px; }\r\n.insumo__sub { font-size: 11px; color: var(--muted); }\r\n.insumo__stock { grid-column: 3; grid-row: 1; justify-self: end; }\r\n.btn-add {\r\n  width: 28px; height: 28px; border-radius: 50%; background: var(--green); color: var(--green-text);\r\n  font-weight: 700; font-size: 16px; line-height: 1;\r\n}\r\n.btn-add:hover { background: #b7e5cb; }\r\n.nota { margin-top: 14px; }\r\n\r\n.orden-lista { margin: 14px 0; display: flex; flex-direction: column; gap: 10px; min-height: 90px; }\r\n.orden-vacio { color: var(--muted); font-size: 12px; text-align: center; padding: 24px 0; }\r\n.orden-item { background: #fff; border-radius: 12px; padding: 10px 12px; border: 1px solid var(--line); }\r\n.orden-item__top { display: flex; gap: 10px; align-items: center; }\r\n.orden-item__top .insumo__icono { width: 34px; height: 34px; font-size: 16px; }\r\n.orden-item__top > div { flex: 1; }\r\n.orden-item__qty { display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 12px; justify-content: space-between; }\r\n.qty { display: flex; align-items: center; gap: 8px; }\r\n.qty button { width: 24px; height: 24px; border-radius: 50%; font-weight: 700; }\r\n.qty .mas { background: var(--green); color: var(--green-text); }\r\n.qty .menos { background: var(--red); color: var(--red-text); }\r\n.orden-total { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\r\n.orden-total strong { font-size: 22px; color: #5a3fc0; }\r\n.btn-block { width: 100%; padding: 12px; }\r\n.center { text-align: center; }\r\n.sub { margin: 14px 0 8px; font-size: 13px; }\r\n.chip-nombre { background: #f4f3f7; border-radius: 8px; padding: 9px 12px; margin: 10px 0 6px; font-size: 13px; }\r\n\r\n@media (max-width: 960px) {\r\n  .compras-grid { grid-template-columns: 1fr; }\r\n  .insumos-grid { grid-template-columns: 1fr; }\r\n}\r\n\r\n/* Combos con b\u00FAsqueda (Insumos Relacionados) seg\u00FAn mockup */\r\n.combo { position: relative; margin-bottom: 8px; }\r\n.combo input { padding-right: 56px; }\r\n.combo__ico { position: absolute; right: 12px; top: 9px; font-size: 12px; color: var(--muted); pointer-events: none; }\r\n.combo input::-webkit-calendar-picker-indicator { opacity: 0; position: absolute; right: 0; width: 56px; }\r\n\r\n/* \u00CDconos de l\u00EDnea seg\u00FAn mockups */\r\n.insumo__icono .bi { font-size: 18px; color: #5a3fc0; }\r\n.orden-item__top .insumo__icono .bi { font-size: 16px; }\r\n.panel-head h2 .bi { margin-right: 6px; color: #5a3fc0; }\r\n.buscador-wrap .buscador { margin-bottom: 0; }\r\n.buscador-wrap { margin-bottom: 14px; }\r\n.combo__ico .bi { font-size: 12px; }\r\n.btn .bi { margin-right: 2px; }\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ComprasPage, { className: "ComprasPage", filePath: "src/app/pages/compras/compras.page.ts", lineNumber: 31 }); })();
