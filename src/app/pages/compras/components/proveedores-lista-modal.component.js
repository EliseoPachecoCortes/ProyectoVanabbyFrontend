import { Component, input, output } from '@angular/core';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.id;
function ProveedoresListaModalComponent_For_23_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "td");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "td")(10, "button", 9);
    i0.ɵɵlistener("click", function ProveedoresListaModalComponent_For_23_Template_button_click_10_listener() { const p_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.editar.emit(p_r2)); });
    i0.ɵɵelement(11, "i", 10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 11);
    i0.ɵɵlistener("click", function ProveedoresListaModalComponent_For_23_Template_button_click_12_listener() { const p_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.eliminar.emit(p_r2)); });
    i0.ɵɵelement(13, "i", 12);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const p_r2 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(p_r2.nombre);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(p_r2.correo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(p_r2.telefono);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(p_r2.contacto || "\u2014");
} }
export class ProveedoresListaModalComponent {
    proveedores = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "proveedores" }] : /* istanbul ignore next */ []));
    editar = output();
    eliminar = output();
    cerrar = output();
    static ɵfac = function ProveedoresListaModalComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ProveedoresListaModalComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ProveedoresListaModalComponent, selectors: [["app-proveedores-lista-modal"]], inputs: { proveedores: [1, "proveedores"] }, outputs: { editar: "editar", eliminar: "eliminar", cerrar: "cerrar" }, decls: 26, vars: 1, consts: [[3, "cerrar"], [1, "modal", "modal--lg"], [1, "modal__head"], [2, "margin", "auto"], ["type", "button", 3, "click"], [1, "modal__body"], [1, "tabla"], ["id", "tbodyProv"], [1, "muted", "small", "nota"], ["title", "Editar", 1, "btn-icon", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-pencil"], ["title", "Eliminar", 1, "btn-icon", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-trash"]], template: function ProveedoresListaModalComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "vb-modal", 0);
            i0.ɵɵlistener("cerrar", function ProveedoresListaModalComponent_Template_vb_modal_cerrar_0_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵelementStart(1, "div", 1)(2, "div", 2)(3, "span", 3);
            i0.ɵɵtext(4, "Proveedores Registrados");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 4);
            i0.ɵɵlistener("click", function ProveedoresListaModalComponent_Template_button_click_5_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(6, "\u00D7");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 5)(8, "table", 6)(9, "thead")(10, "tr")(11, "th");
            i0.ɵɵtext(12, "Nombre");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "th");
            i0.ɵɵtext(14, "Correo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "th");
            i0.ɵɵtext(16, "Tel\u00E9fono");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "th");
            i0.ɵɵtext(18, "Contacto");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "th");
            i0.ɵɵtext(20, "Acciones");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(21, "tbody", 7);
            i0.ɵɵrepeaterCreate(22, ProveedoresListaModalComponent_For_23_Template, 14, 4, "tr", null, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "p", 8);
            i0.ɵɵtext(25);
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(22);
            i0.ɵɵrepeater(ctx.proveedores());
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("", ctx.proveedores().length, " proveedores registrados");
        } }, dependencies: [VbModalComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ProveedoresListaModalComponent, [{
        type: Component,
        args: [{ selector: 'app-proveedores-lista-modal', imports: [VbModalComponent], template: "<vb-modal (cerrar)=\"cerrar.emit()\">\r\n  <div class=\"modal modal--lg\">\r\n    <div class=\"modal__head\"><span style=\"margin:auto\">Proveedores Registrados</span><button type=\"button\" (click)=\"cerrar.emit()\">\u00D7</button></div>\r\n    <div class=\"modal__body\">\r\n      <table class=\"tabla\">\r\n        <thead><tr><th>Nombre</th><th>Correo</th><th>Tel\u00E9fono</th><th>Contacto</th><th>Acciones</th></tr></thead>\r\n        <tbody id=\"tbodyProv\">\r\n          @for (p of proveedores(); track p.id) {\r\n            <tr>\r\n              <td>{{ p.nombre }}</td>\r\n              <td>{{ p.correo }}</td>\r\n              <td>{{ p.telefono }}</td>\r\n              <td>{{ p.contacto || '\u2014' }}</td>\r\n              <td>\r\n                <button class=\"btn-icon\" title=\"Editar\" (click)=\"editar.emit(p)\"><i class=\"bi bi-pencil\" aria-hidden=\"true\"></i></button>\r\n                <button class=\"btn-icon\" title=\"Eliminar\" (click)=\"eliminar.emit(p)\"><i class=\"bi bi-trash\" aria-hidden=\"true\"></i></button>\r\n              </td>\r\n            </tr>\r\n          }\r\n        </tbody>\r\n      </table>\r\n      <p class=\"muted small nota\">{{ proveedores().length }} proveedores registrados</p>\r\n    </div>\r\n  </div>\r\n</vb-modal>\r\n" }]
    }], null, { proveedores: [{ type: i0.Input, args: [{ isSignal: true, alias: "proveedores", required: true }] }], editar: [{ type: i0.Output, args: ["editar"] }], eliminar: [{ type: i0.Output, args: ["eliminar"] }], cerrar: [{ type: i0.Output, args: ["cerrar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ProveedoresListaModalComponent, { className: "ProveedoresListaModalComponent", filePath: "src/app/pages/compras/components/proveedores-lista-modal.component.ts", lineNumber: 6 }); })();
