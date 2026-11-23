import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FechaCortaPipe, MonedaPipe } from '../../../core/fecha-actual.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
function PedidosTablaComponent_For_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const e_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", e_r1);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(e_r1);
} }
function PedidosTablaComponent_For_31_For_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const e_r5 = ctx.$implicit;
    i0.ɵɵproperty("value", e_r5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(e_r5);
} }
function PedidosTablaComponent_For_31_For_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const x_r6 = ctx.$implicit;
    i0.ɵɵproperty("value", x_r6);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(x_r6);
} }
function PedidosTablaComponent_For_31_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "span", 12);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span", 13);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td", 14);
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "fechaCorta");
    i0.ɵɵelementStart(9, "small");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "td")(12, "strong");
    i0.ɵɵtext(13);
    i0.ɵɵpipe(14, "moneda");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "td")(16, "select", 15);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function PedidosTablaComponent_For_31_Template_select_ngModelChange_16_listener($event) { const p_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.estadoCambio.emit({ pedido: p_r3, valor: $event })); });
    i0.ɵɵrepeaterCreate(17, PedidosTablaComponent_For_31_For_18_Template, 2, 2, "option", 6, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "td")(20, "select", 16);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function PedidosTablaComponent_For_31_Template_select_ngModelChange_20_listener($event) { const p_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.prioridadCambio.emit({ pedido: p_r3, valor: $event })); });
    i0.ɵɵrepeaterCreate(21, PedidosTablaComponent_For_31_For_22_Template, 2, 2, "option", 6, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "td", 17)(24, "button", 18);
    i0.ɵɵlistener("click", function PedidosTablaComponent_For_31_Template_button_click_24_listener() { const p_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.editar.emit(p_r3)); });
    i0.ɵɵelement(25, "i", 19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "button", 20);
    i0.ɵɵlistener("click", function PedidosTablaComponent_For_31_Template_button_click_26_listener() { const p_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.cancelar.emit(p_r3)); });
    i0.ɵɵelement(27, "i", 21);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "button", 22);
    i0.ɵɵlistener("click", function PedidosTablaComponent_For_31_Template_button_click_28_listener() { const p_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.ver.emit(p_r3)); });
    i0.ɵɵelement(29, "i", 23);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const p_r3 = ctx.$implicit;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(p_r3.folio);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(p_r3.cliente);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(8, 16, p_r3.fecha), " \u00B7 ", p_r3.hora, " h");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(p_r3.modalidad);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(14, 18, p_r3.total));
    i0.ɵɵadvance(3);
    i0.ɵɵclassMap("pill-select " + ctx_r3.claseEstado(p_r3.estado));
    i0.ɵɵproperty("disabled", p_r3.estado === "Cancelado" || ctx_r3.soloLectura())("ngModel", p_r3.estado);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r3.opcionesEstado(p_r3));
    i0.ɵɵadvance(3);
    i0.ɵɵclassMap("pill-select " + ctx_r3.clasePrioridad(p_r3.prioridad));
    i0.ɵɵproperty("disabled", p_r3.estado === "Cancelado" || ctx_r3.soloLectura())("ngModel", p_r3.prioridad);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r3.prioridades());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", p_r3.estado === "Cancelado" || ctx_r3.soloLectura());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", p_r3.estado === "Cancelado" || ctx_r3.soloLectura());
} }
function PedidosTablaComponent_ForEmpty_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 24);
    i0.ɵɵtext(2, "Sin pedidos para este filtro.");
    i0.ɵɵelementEnd()();
} }
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-');
const CLASE_ESTADO = {
    'Entregado': 'est-entregado', 'En reparto': 'est-reparto', 'En preparación': 'est-preparacion', 'Pendiente': 'est-pendiente', 'Cancelado': 'est-cancelado',
};
/** Presentacional: tabla de pedidos con filtro por estado. Emite eventos; no modifica datos. */
export class PedidosTablaComponent {
    pedidos = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pedidos" }] : /* istanbul ignore next */ []));
    estados = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "estados" }] : /* istanbul ignore next */ []));
    prioridades = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "prioridades" }] : /* istanbul ignore next */ []));
    soloLectura = input(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "soloLectura" }] : /* istanbul ignore next */ []));
    estadoCambio = output();
    prioridadCambio = output();
    editar = output();
    cancelar = output();
    ver = output();
    filtroEstado = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filtroEstado" }] : /* istanbul ignore next */ []));
    lista = computed(() => this.pedidos().filter((p) => !this.filtroEstado() || p.estado === this.filtroEstado()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "lista" }] : /* istanbul ignore next */ []));
    claseEstado = (e) => CLASE_ESTADO[e] ?? '';
    clasePrioridad = (p) => 'pri-' + slug(p);
    /** "Cancelado" solo aparece como opción en pedidos ya cancelados (se cancela con el botón, que pide motivo). */
    opcionesEstado = (p) => this.estados().filter((e) => e !== 'Cancelado' || p.estado === 'Cancelado');
    static ɵfac = function PedidosTablaComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PedidosTablaComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PedidosTablaComponent, selectors: [["app-pedidos-tabla"]], inputs: { pedidos: [1, "pedidos"], estados: [1, "estados"], prioridades: [1, "prioridades"], soloLectura: [1, "soloLectura"] }, outputs: { estadoCambio: "estadoCambio", prioridadCambio: "prioridadCambio", editar: "editar", cancelar: "cancelar", ver: "ver" }, decls: 38, vars: 5, consts: [[1, "card", "tabla-card"], [1, "tabla-head"], ["id", "contadorPedidos", 1, "badge", "badge-lilac"], [1, "tabla-head__tools"], ["id", "filtroEstado", 1, "mini-select", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], [1, "muted", "small"], [1, "tabla"], ["id", "tbodyPedidos"], [1, "tabla-foot", "muted", "small"], ["id", "pieTabla"], [1, "ped-id"], [1, "ped-cliente"], [1, "fecha-mod"], [1, "pill-select", 3, "ngModelChange", "disabled", "ngModel"], [3, "ngModelChange", "disabled", "ngModel"], [1, "acciones"], ["title", "Editar pedido", 1, "btn-icon", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-pencil"], ["title", "Cancelar pedido", 1, "btn-icon", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-trash"], ["title", "Ver comprobante", 1, "btn-icon", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-eye"], ["colspan", "6", 1, "muted", 2, "text-align", "center", "padding", "30px"]], template: function PedidosTablaComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1)(2, "h2");
            i0.ɵɵtext(3, "Pedidos ");
            i0.ɵɵelementStart(4, "span", 2);
            i0.ɵɵtext(5);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "div", 3)(7, "select", 4);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function PedidosTablaComponent_Template_select_ngModelChange_7_listener($event) { return ctx.filtroEstado.set($event); });
            i0.ɵɵelementStart(8, "option", 5);
            i0.ɵɵtext(9, "Todos los estados");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(10, PedidosTablaComponent_For_11_Template, 2, 2, "option", 6, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "span", 7);
            i0.ɵɵtext(13, "Todos tus pedidos, en un solo lugar");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(14, "table", 8)(15, "thead")(16, "tr")(17, "th");
            i0.ɵɵtext(18, "Pedido y Cliente");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "th");
            i0.ɵɵtext(20, "Entrega y Modalidad");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "th");
            i0.ɵɵtext(22, "Total");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "th");
            i0.ɵɵtext(24, "Estado");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "th");
            i0.ɵɵtext(26, "Prioridad");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "th");
            i0.ɵɵtext(28, "Acciones");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(29, "tbody", 9);
            i0.ɵɵrepeaterCreate(30, PedidosTablaComponent_For_31_Template, 30, 20, "tr", null, _forTrack0, false, PedidosTablaComponent_ForEmpty_32_Template, 3, 0, "tr");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "div", 10)(34, "span", 11);
            i0.ɵɵtext(35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "span");
            i0.ɵɵtext(37, "P\u00E1gina 1 de 1");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.pedidos().length);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngModel", ctx.filtroEstado());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.estados());
            i0.ɵɵadvance(20);
            i0.ɵɵrepeater(ctx.lista());
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate2("Mostrando ", ctx.lista().length, " de ", ctx.pedidos().length, " pedidos");
        } }, dependencies: [FormsModule, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgModel, FechaCortaPipe, MonedaPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PedidosTablaComponent, [{
        type: Component,
        args: [{ selector: 'app-pedidos-tabla', imports: [FormsModule, FechaCortaPipe, MonedaPipe], template: "<section class=\"card tabla-card\">\r\n        <div class=\"tabla-head\">\r\n          <h2>Pedidos <span class=\"badge badge-lilac\" id=\"contadorPedidos\">{{ pedidos().length }}</span></h2>\r\n          <div class=\"tabla-head__tools\">\r\n            <select id=\"filtroEstado\" class=\"mini-select\" [ngModel]=\"filtroEstado()\" (ngModelChange)=\"filtroEstado.set($event)\">\r\n              <option value=\"\">Todos los estados</option>\r\n              @for (e of estados(); track e) { <option [value]=\"e\">{{ e }}</option> }\r\n            </select>\r\n            <span class=\"muted small\">Todos tus pedidos, en un solo lugar</span>\r\n          </div>\r\n        </div>\r\n        <table class=\"tabla\">\r\n          <thead>\r\n            <tr><th>Pedido y Cliente</th><th>Entrega y Modalidad</th><th>Total</th><th>Estado</th><th>Prioridad</th><th>Acciones</th></tr>\r\n          </thead>\r\n          <tbody id=\"tbodyPedidos\">\r\n            @for (p of lista(); track p.id) {\r\n              <tr>\r\n                <td><span class=\"ped-id\">{{ p.folio }}</span><span class=\"ped-cliente\">{{ p.cliente }}</span></td>\r\n                <td class=\"fecha-mod\">{{ p.fecha | fechaCorta }} \u00B7 {{ p.hora }} h<small>{{ p.modalidad }}</small></td>\r\n                <td><strong>{{ p.total | moneda }}</strong></td>\r\n                <td>\r\n                  <select class=\"pill-select\" [class]=\"'pill-select ' + claseEstado(p.estado)\" [disabled]=\"p.estado === 'Cancelado' || soloLectura()\"\r\n                          [ngModel]=\"p.estado\" (ngModelChange)=\"estadoCambio.emit({ pedido: p, valor: $event })\">\r\n                    @for (e of opcionesEstado(p); track e) { <option [value]=\"e\">{{ e }}</option> }\r\n                  </select>\r\n                </td>\r\n                <td>\r\n                  <select [class]=\"'pill-select ' + clasePrioridad(p.prioridad)\" [disabled]=\"p.estado === 'Cancelado' || soloLectura()\"\r\n                          [ngModel]=\"p.prioridad\" (ngModelChange)=\"prioridadCambio.emit({ pedido: p, valor: $event })\">\r\n                    @for (x of prioridades(); track x) { <option [value]=\"x\">{{ x }}</option> }\r\n                  </select>\r\n                </td>\r\n                <td class=\"acciones\">\r\n                  <button class=\"btn-icon\" title=\"Editar pedido\" [disabled]=\"p.estado === 'Cancelado' || soloLectura()\" (click)=\"editar.emit(p)\"><i class=\"bi bi-pencil\" aria-hidden=\"true\"></i></button>\r\n                  <button class=\"btn-icon\" title=\"Cancelar pedido\" [disabled]=\"p.estado === 'Cancelado' || soloLectura()\" (click)=\"cancelar.emit(p)\"><i class=\"bi bi-trash\" aria-hidden=\"true\"></i></button>\r\n                  <button class=\"btn-icon\" title=\"Ver comprobante\" (click)=\"ver.emit(p)\"><i class=\"bi bi-eye\" aria-hidden=\"true\"></i></button>\r\n                </td>\r\n              </tr>\r\n            } @empty {\r\n              <tr><td colspan=\"6\" class=\"muted\" style=\"text-align:center;padding:30px\">Sin pedidos para este filtro.</td></tr>\r\n            }\r\n          </tbody>\r\n        </table>\r\n        <div class=\"tabla-foot muted small\"><span id=\"pieTabla\">Mostrando {{ lista().length }} de {{ pedidos().length }} pedidos</span><span>P\u00E1gina 1 de 1</span></div>\r\n      </section>\r\n" }]
    }], null, { pedidos: [{ type: i0.Input, args: [{ isSignal: true, alias: "pedidos", required: true }] }], estados: [{ type: i0.Input, args: [{ isSignal: true, alias: "estados", required: true }] }], prioridades: [{ type: i0.Input, args: [{ isSignal: true, alias: "prioridades", required: true }] }], soloLectura: [{ type: i0.Input, args: [{ isSignal: true, alias: "soloLectura", required: false }] }], estadoCambio: [{ type: i0.Output, args: ["estadoCambio"] }], prioridadCambio: [{ type: i0.Output, args: ["prioridadCambio"] }], editar: [{ type: i0.Output, args: ["editar"] }], cancelar: [{ type: i0.Output, args: ["cancelar"] }], ver: [{ type: i0.Output, args: ["ver"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PedidosTablaComponent, { className: "PedidosTablaComponent", filePath: "src/app/pages/pedidos/components/pedidos-tabla.component.ts", lineNumber: 17 }); })();
