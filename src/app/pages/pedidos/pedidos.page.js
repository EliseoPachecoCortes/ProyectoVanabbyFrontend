import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { VanabbyService } from '../../core/vanabby.service';
import { VbShellComponent } from '../../shared/ui/vb-shell.component';
import { CancelarPedidoModalComponent } from './components/cancelar-pedido-modal.component';
import { ComprobanteModalComponent } from './components/comprobante-modal.component';
import { PedidoFormModalComponent } from './components/pedido-form-modal.component';
import { PedidosTablaComponent } from './components/pedidos-tabla.component';
import { PedidosService } from './pedidos.service';
import * as i0 from "@angular/core";
function PedidosPage_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 6);
    i0.ɵɵlistener("click", function PedidosPage_Conditional_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirRegistro()); });
    i0.ɵɵelement(1, "i", 7);
    i0.ɵɵtext(2, " Registrar Pedido");
    i0.ɵɵelementEnd();
} }
function PedidosPage_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-pedido-form-modal", 8);
    i0.ɵɵlistener("guardado", function PedidosPage_Conditional_9_Template_app_pedido_form_modal_guardado_0_listener($event) { const fp_r4 = i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.guardar(fp_r4.editando, $event)); })("cerrar", function PedidosPage_Conditional_9_Template_app_pedido_form_modal_cerrar_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.formPedido.set(null)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("pedido", ctx.editando)("clientes", ctx_r1.svc.clientes())("productos", ctx_r1.svc.productos())("prioridades", ctx_r1.svc.prioridades());
} }
function PedidosPage_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-cancelar-pedido-modal", 9);
    i0.ɵɵlistener("confirmado", function PedidosPage_Conditional_10_Template_app_cancelar_pedido_modal_confirmado_0_listener($event) { const p_r6 = i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.cancelar(p_r6, $event)); })("cerrar", function PedidosPage_Conditional_10_Template_app_cancelar_pedido_modal_cerrar_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.cancelando.set(null)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("pedido", ctx);
} }
function PedidosPage_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-comprobante-modal", 10);
    i0.ɵɵlistener("cerrar", function PedidosPage_Conditional_11_Template_app_comprobante_modal_cerrar_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.verPedido.set(null)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const p_r8 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("pedido", p_r8)("cliente", ctx_r1.svc.cliente(p_r8.clienteId))("productos", ctx_r1.svc.productos());
} }
/** CONTROLADOR de Pedidos: decide qué modal está abierto y traduce eventos de los componentes a llamadas al servicio. */
export class PedidosPage {
    svc = inject(PedidosService);
    auth = inject(AuthService);
    v = inject(VanabbyService);
    formPedido = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "formPedido" }] : /* istanbul ignore next */ []));
    cancelando = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cancelando" }] : /* istanbul ignore next */ []));
    verPedido = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "verPedido" }] : /* istanbul ignore next */ []));
    ngOnInit() { this.svc.cargar(); }
    abrirRegistro(p = null) { this.formPedido.set({ editando: p }); }
    cambiarEstado(p, valor) {
        this.svc.cambiarEstado(p.id, valor).subscribe({
            next: (n) => this.v.toast(`${n.folio}: estado → ${n.estado}`, 'ok'),
            error: () => this.svc.cargar(),
        });
    }
    cambiarPrioridad(p, valor) {
        this.svc.cambiarPrioridad(p.id, valor).subscribe({ error: () => this.svc.cargar() });
    }
    guardar(editando, f) {
        const peticion = editando ? this.svc.actualizar(editando.id, f) : this.svc.crear(f);
        peticion.subscribe((p) => {
            this.formPedido.set(null);
            this.v.toast(editando ? `${p.folio} actualizado (${this.v.moneda(p.total)})` : `${p.folio} registrado por ${this.v.moneda(p.total)}`, 'ok');
        });
    }
    cancelar(p, c) {
        this.svc.cancelar(p.id, c).subscribe(() => { this.cancelando.set(null); this.v.toast(`Pedido ${p.folio} cancelado.`); });
    }
    static ɵfac = function PedidosPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PedidosPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PedidosPage, selectors: [["app-pedidos"]], decls: 12, vars: 9, consts: [[1, "banner"], [1, "btn", "btn-green"], [3, "estadoCambio", "prioridadCambio", "editar", "cancelar", "ver", "pedidos", "estados", "prioridades", "soloLectura"], [3, "pedido", "clientes", "productos", "prioridades"], [3, "pedido"], [3, "pedido", "cliente", "productos"], [1, "btn", "btn-green", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-person-plus"], [3, "guardado", "cerrar", "pedido", "clientes", "productos", "prioridades"], [3, "confirmado", "cerrar", "pedido"], [3, "cerrar", "pedido", "cliente", "productos"]], template: function PedidosPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "vb-shell")(1, "section", 0)(2, "div")(3, "h1");
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p");
            i0.ɵɵtext(6, "Panel de Control de Pedidos");
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(7, PedidosPage_Conditional_7_Template, 3, 0, "button", 1);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "app-pedidos-tabla", 2);
            i0.ɵɵlistener("estadoCambio", function PedidosPage_Template_app_pedidos_tabla_estadoCambio_8_listener($event) { return ctx.cambiarEstado($event.pedido, $event.valor); })("prioridadCambio", function PedidosPage_Template_app_pedidos_tabla_prioridadCambio_8_listener($event) { return ctx.cambiarPrioridad($event.pedido, $event.valor); })("editar", function PedidosPage_Template_app_pedidos_tabla_editar_8_listener($event) { return ctx.abrirRegistro($event); })("cancelar", function PedidosPage_Template_app_pedidos_tabla_cancelar_8_listener($event) { return ctx.cancelando.set($event); })("ver", function PedidosPage_Template_app_pedidos_tabla_ver_8_listener($event) { return ctx.verPedido.set($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵconditionalCreate(9, PedidosPage_Conditional_9_Template, 1, 4, "app-pedido-form-modal", 3);
            i0.ɵɵconditionalCreate(10, PedidosPage_Conditional_10_Template, 1, 1, "app-cancelar-pedido-modal", 4);
            i0.ɵɵconditionalCreate(11, PedidosPage_Conditional_11_Template, 1, 3, "app-comprobante-modal", 5);
        } if (rf & 2) {
            let tmp_6_0;
            let tmp_7_0;
            let tmp_8_0;
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1("\u00A1Hola ", ctx.auth.usuario()?.nombre, "!");
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.auth.tiene("PEDIDOS_GESTIONAR") ? 7 : -1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("pedidos", ctx.svc.pedidos())("estados", ctx.svc.estados())("prioridades", ctx.svc.prioridades())("soloLectura", !ctx.auth.tiene("PEDIDOS_GESTIONAR"));
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_6_0 = ctx.formPedido()) ? 9 : -1, tmp_6_0);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_7_0 = ctx.cancelando()) ? 10 : -1, tmp_7_0);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_8_0 = ctx.verPedido()) ? 11 : -1, tmp_8_0);
        } }, dependencies: [VbShellComponent, PedidosTablaComponent, PedidoFormModalComponent, CancelarPedidoModalComponent, ComprobanteModalComponent], styles: ["/* ===== Pedidos ===== */\r\n.tabla-card { padding: 0; overflow: hidden; }\r\n.tabla-head { display: flex; justify-content: space-between; align-items: center; padding: 16px 18px 10px; gap: 10px; flex-wrap: wrap; }\r\n.tabla-head h2 { margin: 0; display: flex; align-items: center; gap: 8px; }\r\n.tabla-head__tools { display: flex; gap: 12px; align-items: center; }\r\n.mini-select { border: 1px solid var(--%NS%line); border-radius: 8px; padding: 6px 10px; background: #fff; }\r\n.tabla-foot { display: flex; justify-content: space-between; padding: 12px 18px; }\r\n#tbodyPedidos tr:nth-child(odd) td { background: #fbf9f4; }\r\n.ped-id { font-weight: 700; color: #5a3fc0; display: block; }\r\n.ped-cliente { font-size: 12px; }\r\n.fecha-mod small { display: block; color: var(--%NS%muted); }\r\n.acciones { display: flex; gap: 6px; }\r\n\r\n/* selects tipo \"pill\" para estado y prioridad */\r\n.pill-select {\r\n  appearance: none; -webkit-appearance: none; border: none; border-radius: 999px;\r\n  padding: 5px 24px 5px 12px; font-size: 11px; font-weight: 600; cursor: pointer;\r\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23666' fill='none' stroke-width='1.5'/%3E%3C/svg%3E\");\r\n  background-repeat: no-repeat; background-position: right 8px center;\r\n}\r\n.est-entregado { background-color: var(--%NS%green); color: var(--%NS%green-text); }\r\n.est-reparto { background-color: var(--%NS%blue); color: var(--%NS%blue-text); }\r\n.est-preparacion { background-color: var(--%NS%orange); color: var(--%NS%orange-text); }\r\n.est-pendiente { background-color: #fff3b8; color: #8a6d00; }\r\n.est-cancelado { background-color: var(--%NS%red); color: var(--%NS%red-text); }\r\n.pri-urgente { background-color: #fcd0e0; color: #b3124f; }\r\n.pri-normal { background-color: var(--%NS%orange); color: var(--%NS%orange-text); }\r\n.pri-no-urgente { background-color: var(--%NS%green); color: var(--%NS%green-text); }\r\n.pill-select:disabled { opacity: .7; cursor: not-allowed; }\r\n\r\n/* Registrar pedido */\r\n.sec { font-size: 13px; margin: 14px 0 8px; display: flex; justify-content: space-between; align-items: center; }\r\n.entrega { display: grid; grid-template-columns: 2fr 1.2fr 1fr 1fr; gap: 10px; }\r\n.agregar-prod { display: grid; grid-template-columns: 1fr 80px auto; gap: 8px; margin-bottom: 6px; }\r\n.agregar-prod select, .agregar-prod input { border: 1px solid var(--%NS%line); border-radius: 10px; padding: 8px 10px; }\r\n.items { list-style: none; display: flex; flex-direction: column; gap: 6px; margin: 8px 0; }\r\n.items li { display: flex; align-items: center; gap: 10px; font-size: 13px; }\r\n.items .n { background: var(--%NS%lilac); border-radius: 6px; width: 22px; height: 22px; display: grid; place-items: center; font-size: 11px; font-weight: 700; }\r\n.items .desc { flex: 1; }\r\n.items .quitar { color: var(--%NS%red-text); font-size: 14px; }\r\n.linea-envio { display: flex; justify-content: space-between; font-size: 12px; color: var(--%NS%muted); margin-bottom: 8px; }\r\n.total-box { background: #e3f4ea; color: var(--%NS%green-text); border-radius: 10px; padding: 10px 14px; display: flex; justify-content: space-between; font-size: 15px; }\r\n.radios { display: flex; flex-direction: column; gap: 8px; font-size: 13px; margin-top: 6px; }\r\n\r\n/* Comprobante / ticket */\r\n.ticket { font-size: 13px; }\r\n.ticket h2 { text-align: center; font-size: 20px; letter-spacing: 1px; margin: 0; }\r\n.ticket .sub { text-align: center; color: var(--%NS%muted); font-size: 11px; margin-bottom: 10px; }\r\n.ticket hr { border: none; border-top: 1px solid var(--%NS%line); margin: 10px 0; }\r\n.ticket .fila { display: flex; justify-content: space-between; padding: 2px 0; }\r\n.ticket .total { font-weight: 800; font-size: 16px; }\r\n.ticket .qr { text-align: center; margin-top: 12px; }\r\n.ticket .qr small { display: block; color: var(--%NS%muted); font-size: 10px; }\r\n\r\n@media (max-width: 760px) {\r\n  .entrega { grid-template-columns: 1fr 1fr; }\r\n  .tabla-card { overflow-x: auto; }\r\n}\r\n\r\n/* Ajustes seg\u00FAn mockups */\r\n.modal--rel { position: relative; }\r\n.cerrar-x { position: absolute; top: 10px; right: 12px; width: 28px; height: 28px; border-radius: 50%; font-size: 18px; color: var(--%NS%muted); z-index: 2; }\r\n.cerrar-x:hover { background: var(--%NS%lilac-soft); }\r\n.modal-icon.alerta-roja { background: #fde0e0; }\r\n.acciones .btn-icon:disabled { opacity: .4; cursor: not-allowed; }\r\n\r\n/* \u00CDconos de l\u00EDnea seg\u00FAn mockups */\r\n.sec .bi { margin-right: 4px; }\r\n.btn .bi { margin-right: 2px; }\r\n"], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PedidosPage, [{
        type: Component,
        args: [{ selector: 'app-pedidos', imports: [VbShellComponent, PedidosTablaComponent, PedidoFormModalComponent, CancelarPedidoModalComponent, ComprobanteModalComponent], encapsulation: ViewEncapsulation.None, template: "<vb-shell>\r\n  <section class=\"banner\">\r\n    <div><h1>\u00A1Hola {{ auth.usuario()?.nombre }}!</h1><p>Panel de Control de Pedidos</p></div>\r\n    @if (auth.tiene('PEDIDOS_GESTIONAR')) {\r\n      <button class=\"btn btn-green\" (click)=\"abrirRegistro()\"><i class=\"bi bi-person-plus\" aria-hidden=\"true\"></i> Registrar Pedido</button>\r\n    }\r\n  </section>\r\n\r\n  <app-pedidos-tabla\r\n    [pedidos]=\"svc.pedidos()\" [estados]=\"svc.estados()\" [prioridades]=\"svc.prioridades()\" [soloLectura]=\"!auth.tiene('PEDIDOS_GESTIONAR')\"\r\n    (estadoCambio)=\"cambiarEstado($event.pedido, $event.valor)\" (prioridadCambio)=\"cambiarPrioridad($event.pedido, $event.valor)\"\r\n    (editar)=\"abrirRegistro($event)\" (cancelar)=\"cancelando.set($event)\" (ver)=\"verPedido.set($event)\" />\r\n</vb-shell>\r\n\r\n@if (formPedido(); as fp) {\r\n  <app-pedido-form-modal\r\n    [pedido]=\"fp.editando\" [clientes]=\"svc.clientes()\" [productos]=\"svc.productos()\" [prioridades]=\"svc.prioridades()\"\r\n    (guardado)=\"guardar(fp.editando, $event)\" (cerrar)=\"formPedido.set(null)\" />\r\n}\r\n@if (cancelando(); as p) {\r\n  <app-cancelar-pedido-modal [pedido]=\"p\" (confirmado)=\"cancelar(p, $event)\" (cerrar)=\"cancelando.set(null)\" />\r\n}\r\n@if (verPedido(); as p) {\r\n  <app-comprobante-modal [pedido]=\"p\" [cliente]=\"svc.cliente(p.clienteId)\" [productos]=\"svc.productos()\" (cerrar)=\"verPedido.set(null)\" />\r\n}\r\n", styles: ["/* ===== Pedidos ===== */\r\n.tabla-card { padding: 0; overflow: hidden; }\r\n.tabla-head { display: flex; justify-content: space-between; align-items: center; padding: 16px 18px 10px; gap: 10px; flex-wrap: wrap; }\r\n.tabla-head h2 { margin: 0; display: flex; align-items: center; gap: 8px; }\r\n.tabla-head__tools { display: flex; gap: 12px; align-items: center; }\r\n.mini-select { border: 1px solid var(--line); border-radius: 8px; padding: 6px 10px; background: #fff; }\r\n.tabla-foot { display: flex; justify-content: space-between; padding: 12px 18px; }\r\n#tbodyPedidos tr:nth-child(odd) td { background: #fbf9f4; }\r\n.ped-id { font-weight: 700; color: #5a3fc0; display: block; }\r\n.ped-cliente { font-size: 12px; }\r\n.fecha-mod small { display: block; color: var(--muted); }\r\n.acciones { display: flex; gap: 6px; }\r\n\r\n/* selects tipo \"pill\" para estado y prioridad */\r\n.pill-select {\r\n  appearance: none; -webkit-appearance: none; border: none; border-radius: 999px;\r\n  padding: 5px 24px 5px 12px; font-size: 11px; font-weight: 600; cursor: pointer;\r\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23666' fill='none' stroke-width='1.5'/%3E%3C/svg%3E\");\r\n  background-repeat: no-repeat; background-position: right 8px center;\r\n}\r\n.est-entregado { background-color: var(--green); color: var(--green-text); }\r\n.est-reparto { background-color: var(--blue); color: var(--blue-text); }\r\n.est-preparacion { background-color: var(--orange); color: var(--orange-text); }\r\n.est-pendiente { background-color: #fff3b8; color: #8a6d00; }\r\n.est-cancelado { background-color: var(--red); color: var(--red-text); }\r\n.pri-urgente { background-color: #fcd0e0; color: #b3124f; }\r\n.pri-normal { background-color: var(--orange); color: var(--orange-text); }\r\n.pri-no-urgente { background-color: var(--green); color: var(--green-text); }\r\n.pill-select:disabled { opacity: .7; cursor: not-allowed; }\r\n\r\n/* Registrar pedido */\r\n.sec { font-size: 13px; margin: 14px 0 8px; display: flex; justify-content: space-between; align-items: center; }\r\n.entrega { display: grid; grid-template-columns: 2fr 1.2fr 1fr 1fr; gap: 10px; }\r\n.agregar-prod { display: grid; grid-template-columns: 1fr 80px auto; gap: 8px; margin-bottom: 6px; }\r\n.agregar-prod select, .agregar-prod input { border: 1px solid var(--line); border-radius: 10px; padding: 8px 10px; }\r\n.items { list-style: none; display: flex; flex-direction: column; gap: 6px; margin: 8px 0; }\r\n.items li { display: flex; align-items: center; gap: 10px; font-size: 13px; }\r\n.items .n { background: var(--lilac); border-radius: 6px; width: 22px; height: 22px; display: grid; place-items: center; font-size: 11px; font-weight: 700; }\r\n.items .desc { flex: 1; }\r\n.items .quitar { color: var(--red-text); font-size: 14px; }\r\n.linea-envio { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); margin-bottom: 8px; }\r\n.total-box { background: #e3f4ea; color: var(--green-text); border-radius: 10px; padding: 10px 14px; display: flex; justify-content: space-between; font-size: 15px; }\r\n.radios { display: flex; flex-direction: column; gap: 8px; font-size: 13px; margin-top: 6px; }\r\n\r\n/* Comprobante / ticket */\r\n.ticket { font-size: 13px; }\r\n.ticket h2 { text-align: center; font-size: 20px; letter-spacing: 1px; margin: 0; }\r\n.ticket .sub { text-align: center; color: var(--muted); font-size: 11px; margin-bottom: 10px; }\r\n.ticket hr { border: none; border-top: 1px solid var(--line); margin: 10px 0; }\r\n.ticket .fila { display: flex; justify-content: space-between; padding: 2px 0; }\r\n.ticket .total { font-weight: 800; font-size: 16px; }\r\n.ticket .qr { text-align: center; margin-top: 12px; }\r\n.ticket .qr small { display: block; color: var(--muted); font-size: 10px; }\r\n\r\n@media (max-width: 760px) {\r\n  .entrega { grid-template-columns: 1fr 1fr; }\r\n  .tabla-card { overflow-x: auto; }\r\n}\r\n\r\n/* Ajustes seg\u00FAn mockups */\r\n.modal--rel { position: relative; }\r\n.cerrar-x { position: absolute; top: 10px; right: 12px; width: 28px; height: 28px; border-radius: 50%; font-size: 18px; color: var(--muted); z-index: 2; }\r\n.cerrar-x:hover { background: var(--lilac-soft); }\r\n.modal-icon.alerta-roja { background: #fde0e0; }\r\n.acciones .btn-icon:disabled { opacity: .4; cursor: not-allowed; }\r\n\r\n/* \u00CDconos de l\u00EDnea seg\u00FAn mockups */\r\n.sec .bi { margin-right: 4px; }\r\n.btn .bi { margin-right: 2px; }\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PedidosPage, { className: "PedidosPage", filePath: "src/app/pages/pedidos/pedidos.page.ts", lineNumber: 20 }); })();
