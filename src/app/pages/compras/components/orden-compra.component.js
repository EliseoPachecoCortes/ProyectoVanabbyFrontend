import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MonedaPipe } from '../../../core/fecha-actual.pipe';
import { aISO } from '../../../core/utils/fechas';
import { iconoInsumo } from '../../../core/utils/inventario';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
const _forTrack1 = ($index, $item) => $item.ingredienteId;
function OrdenCompraComponent_For_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const p_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", "" + p_r1.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(p_r1.nombre);
} }
function OrdenCompraComponent_For_21_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 12)(1, "div", 19)(2, "div", 20);
    i0.ɵɵelement(3, "i");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "div", 21);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 22);
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "moneda");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "button", 23);
    i0.ɵɵlistener("click", function OrdenCompraComponent_For_21_Template_button_click_10_listener() { const l_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.quitar.emit(l_r3.ingredienteId)); });
    i0.ɵɵelement(11, "i", 24);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "div", 25)(13, "span");
    i0.ɵɵtext(14, "Cantidad");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 26)(16, "button", 27);
    i0.ɵɵlistener("click", function OrdenCompraComponent_For_21_Template_button_click_16_listener() { const l_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.cambiar.emit({ id: l_r3.ingredienteId, delta: 1 })); });
    i0.ɵɵtext(17, "+");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "input", 28);
    i0.ɵɵlistener("change", function OrdenCompraComponent_For_21_Template_input_change_18_listener($event) { const l_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.fijar.emit({ id: l_r3.ingredienteId, cantidad: +$event.target.value })); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "button", 29);
    i0.ɵɵlistener("click", function OrdenCompraComponent_For_21_Template_button_click_19_listener() { const l_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.cambiar.emit({ id: l_r3.ingredienteId, delta: -1 })); });
    i0.ɵɵtext(20, "\u2212");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const l_r3 = ctx.$implicit;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵclassMap("bi " + ctx_r3.icono(l_r3.insumo));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(l_r3.insumo.nombre);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate3("", i0.ɵɵpipeBind1(9, 7, l_r3.insumo.costo * l_r3.cantidad), " (", l_r3.cantidad, " ", l_r3.insumo.unidad, ")");
    i0.ɵɵadvance(10);
    i0.ɵɵproperty("value", l_r3.cantidad);
} }
function OrdenCompraComponent_ForEmpty_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 13);
    i0.ɵɵtext(1, "A\u00FAn no agregas insumos a la orden.");
    i0.ɵɵelementEnd();
} }
/** Presentacional: orden en construcción. El estado (líneas, proveedor) lo conserva el controlador. */
export class OrdenCompraComponent {
    lineas = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "lineas" }] : /* istanbul ignore next */ []));
    proveedores = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "proveedores" }] : /* istanbul ignore next */ []));
    proveedorSel = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "proveedorSel" }] : /* istanbul ignore next */ []));
    fechaEsperada = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "fechaEsperada" }] : /* istanbul ignore next */ []));
    total = input(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    guardando = input(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "guardando" }] : /* istanbul ignore next */ []));
    proveedorCambio = output();
    fechaCambio = output();
    quitar = output();
    cambiar = output();
    fijar = output();
    registrar = output();
    hoyISO = aISO(new Date());
    icono = iconoInsumo;
    static ɵfac = function OrdenCompraComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrdenCompraComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OrdenCompraComponent, selectors: [["app-orden-compra"]], inputs: { lineas: [1, "lineas"], proveedores: [1, "proveedores"], proveedorSel: [1, "proveedorSel"], fechaEsperada: [1, "fechaEsperada"], total: [1, "total"], guardando: [1, "guardando"] }, outputs: { proveedorCambio: "proveedorCambio", fechaCambio: "fechaCambio", quitar: "quitar", cambiar: "cambiar", fijar: "fijar", registrar: "registrar" }, decls: 34, vars: 11, consts: [[1, "card", "panel-orden"], [1, "panel-head"], ["aria-hidden", "true", 1, "bi", "bi-receipt"], ["id", "contadorOrden", 1, "badge", "badge-lilac"], [1, "field"], ["for", "selProveedor"], ["id", "selProveedor", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], ["for", "fechaEsperada"], ["id", "fechaEsperada", "type", "date", 3, "ngModelChange", "min", "ngModel"], ["id", "listaOrden", 1, "orden-lista"], [1, "orden-item"], [1, "orden-vacio"], [1, "orden-total"], ["id", "totalOrden"], ["id", "btnRegistrarCompra", 1, "btn", "btn-primary", "btn-block", 3, "click", "disabled"], ["aria-hidden", "true", 1, "bi", "bi-check-lg"], ["id", "resumenUnidades", 1, "muted", "small", "center"], [1, "orden-item__top"], [1, "insumo__icono"], [1, "insumo__nombre"], [1, "insumo__sub"], ["title", "Quitar", 1, "btn-icon", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash"], [1, "orden-item__qty"], [1, "qty"], [1, "mas", 3, "click"], ["type", "number", "min", "0.0001", "step", "any", "aria-label", "Cantidad", 1, "qty-input", 3, "change", "value"], [1, "menos", 3, "click"]], template: function OrdenCompraComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "aside", 0)(1, "div", 1)(2, "h2");
            i0.ɵɵelement(3, "i", 2);
            i0.ɵɵtext(4, " Orden de Compra");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "span", 3);
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 4)(8, "label", 5);
            i0.ɵɵtext(9, "Proveedor:");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "select", 6);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function OrdenCompraComponent_Template_select_ngModelChange_10_listener($event) { return ctx.proveedorCambio.emit($event); });
            i0.ɵɵelementStart(11, "option", 7);
            i0.ɵɵtext(12, "Selecciona un proveedor");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(13, OrdenCompraComponent_For_14_Template, 2, 2, "option", 8, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "div", 4)(16, "label", 9);
            i0.ɵɵtext(17, "Fecha esperada de entrega:");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "input", 10);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function OrdenCompraComponent_Template_input_ngModelChange_18_listener($event) { return ctx.fechaCambio.emit($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "div", 11);
            i0.ɵɵrepeaterCreate(20, OrdenCompraComponent_For_21_Template, 21, 9, "div", 12, _forTrack1, false, OrdenCompraComponent_ForEmpty_22_Template, 2, 0, "p", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "div", 14)(24, "span");
            i0.ɵɵtext(25, "Total Estimado:");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "strong", 15);
            i0.ɵɵtext(27);
            i0.ɵɵpipe(28, "moneda");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(29, "button", 16);
            i0.ɵɵlistener("click", function OrdenCompraComponent_Template_button_click_29_listener() { return ctx.registrar.emit(); });
            i0.ɵɵelement(30, "i", 17);
            i0.ɵɵtext(31, " Registrar Compra");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "p", 18);
            i0.ɵɵtext(33);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate2("", ctx.lineas().length, " insumo", ctx.lineas().length === 1 ? "" : "s");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngModel", ctx.proveedorSel());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.proveedores());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("min", ctx.hoyISO)("ngModel", ctx.fechaEsperada());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.lineas());
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(28, 9, ctx.total()));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.guardando());
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1("", ctx.lineas().length, " rengl\u00F3n(es) \u00B7 la compra queda Pendiente hasta recibir la mercanc\u00EDa");
        } }, dependencies: [FormsModule, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgModel, MonedaPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrdenCompraComponent, [{
        type: Component,
        args: [{ selector: 'app-orden-compra', imports: [FormsModule, MonedaPipe], template: "<aside class=\"card panel-orden\">\r\n          <div class=\"panel-head\">\r\n            <h2><i class=\"bi bi-receipt\" aria-hidden=\"true\"></i> Orden de Compra</h2>\r\n            <span class=\"badge badge-lilac\" id=\"contadorOrden\">{{ lineas().length }} insumo{{ lineas().length === 1 ? '' : 's' }}</span>\r\n          </div>\r\n          <div class=\"field\">\r\n            <label for=\"selProveedor\">Proveedor:</label>\r\n            <select id=\"selProveedor\" [ngModel]=\"proveedorSel()\" (ngModelChange)=\"proveedorCambio.emit($event)\">\r\n              <option value=\"\">Selecciona un proveedor</option>\r\n              @for (p of proveedores(); track p.id) {\r\n                <option [value]=\"'' + p.id\">{{ p.nombre }}</option>\r\n              }\r\n            </select>\r\n          </div>\r\n          <div class=\"field\">\r\n            <label for=\"fechaEsperada\">Fecha esperada de entrega:</label>\r\n            <input id=\"fechaEsperada\" type=\"date\" [min]=\"hoyISO\" [ngModel]=\"fechaEsperada()\" (ngModelChange)=\"fechaCambio.emit($event)\">\r\n          </div>\r\n          <div class=\"orden-lista\" id=\"listaOrden\">\r\n            @for (l of lineas(); track l.ingredienteId) {\r\n              <div class=\"orden-item\">\r\n                <div class=\"orden-item__top\">\r\n                  <div class=\"insumo__icono\"><i [class]=\"'bi ' + icono(l.insumo)\"></i></div>\r\n                  <div><div class=\"insumo__nombre\">{{ l.insumo.nombre }}</div><div class=\"insumo__sub\">{{ l.insumo.costo * l.cantidad | moneda }} ({{ l.cantidad }} {{ l.insumo.unidad }})</div></div>\r\n                  <button class=\"btn-icon\" title=\"Quitar\" (click)=\"quitar.emit(l.ingredienteId)\"><i class=\"bi bi-trash\" aria-hidden=\"true\"></i></button>\r\n                </div>\r\n                <div class=\"orden-item__qty\">\r\n                  <span>Cantidad</span>\r\n                  <div class=\"qty\">\r\n                    <button class=\"mas\" (click)=\"cambiar.emit({ id: l.ingredienteId, delta: 1 })\">+</button>\r\n                    <input class=\"qty-input\" type=\"number\" min=\"0.0001\" step=\"any\" aria-label=\"Cantidad\" [value]=\"l.cantidad\" (change)=\"fijar.emit({ id: l.ingredienteId, cantidad: +$any($event.target).value })\">\r\n                    <button class=\"menos\" (click)=\"cambiar.emit({ id: l.ingredienteId, delta: -1 })\">\u2212</button>\r\n                  </div>\r\n                </div>\r\n              </div>\r\n            } @empty {\r\n              <p class=\"orden-vacio\">A\u00FAn no agregas insumos a la orden.</p>\r\n            }\r\n          </div>\r\n          <div class=\"orden-total\"><span>Total Estimado:</span><strong id=\"totalOrden\">{{ total() | moneda }}</strong></div>\r\n          <button class=\"btn btn-primary btn-block\" id=\"btnRegistrarCompra\" [disabled]=\"guardando()\" (click)=\"registrar.emit()\"><i class=\"bi bi-check-lg\" aria-hidden=\"true\"></i> Registrar Compra</button>\r\n          <p class=\"muted small center\" id=\"resumenUnidades\">{{ lineas().length }} rengl\u00F3n(es) \u00B7 la compra queda Pendiente hasta recibir la mercanc\u00EDa</p>\r\n        </aside>\r\n" }]
    }], null, { lineas: [{ type: i0.Input, args: [{ isSignal: true, alias: "lineas", required: true }] }], proveedores: [{ type: i0.Input, args: [{ isSignal: true, alias: "proveedores", required: true }] }], proveedorSel: [{ type: i0.Input, args: [{ isSignal: true, alias: "proveedorSel", required: false }] }], fechaEsperada: [{ type: i0.Input, args: [{ isSignal: true, alias: "fechaEsperada", required: false }] }], total: [{ type: i0.Input, args: [{ isSignal: true, alias: "total", required: false }] }], guardando: [{ type: i0.Input, args: [{ isSignal: true, alias: "guardando", required: false }] }], proveedorCambio: [{ type: i0.Output, args: ["proveedorCambio"] }], fechaCambio: [{ type: i0.Output, args: ["fechaCambio"] }], quitar: [{ type: i0.Output, args: ["quitar"] }], cambiar: [{ type: i0.Output, args: ["cambiar"] }], fijar: [{ type: i0.Output, args: ["fijar"] }], registrar: [{ type: i0.Output, args: ["registrar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OrdenCompraComponent, { className: "OrdenCompraComponent", filePath: "src/app/pages/compras/components/orden-compra.component.ts", lineNumber: 13 }); })();
