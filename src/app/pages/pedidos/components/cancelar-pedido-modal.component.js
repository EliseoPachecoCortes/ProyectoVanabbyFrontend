import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MOTIVOS_CANCELACION } from '../../../core/models/pedidos.models';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
function CancelarPedidoModalComponent_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "h3");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "p", 14);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r1 = ctx;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("\u00BFDeseas cancelar el pedido #", c_r1.folio, "?");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Esta acci\u00F3n no se puede deshacer. Se notificar\u00E1 al cliente ", c_r1.cliente, ".");
} }
function CancelarPedidoModalComponent_For_12_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label")(1, "input", 15);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function CancelarPedidoModalComponent_For_12_Template_input_ngModelChange_1_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r2 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r2.motivo, $event) || (ctx_r2.motivo = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r4 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", m_r4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r2.motivo);
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", m_r4);
} }
export class CancelarPedidoModalComponent {
    pedido = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pedido" }] : /* istanbul ignore next */ []));
    confirmado = output();
    cerrar = output();
    motivos = MOTIVOS_CANCELACION;
    motivo = MOTIVOS_CANCELACION[0];
    comentario = '';
    confirmar() { this.confirmado.emit({ motivo: this.motivo, comentario: this.comentario.trim() }); }
    static ɵfac = function CancelarPedidoModalComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CancelarPedidoModalComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CancelarPedidoModalComponent, selectors: [["app-cancelar-pedido-modal"]], inputs: { pedido: [1, "pedido"] }, outputs: { confirmado: "confirmado", cerrar: "cerrar" }, decls: 22, vars: 2, consts: [[3, "cerrar"], [1, "modal", "modal--rel"], ["type", "button", "aria-label", "Cerrar", 1, "cerrar-x", 3, "click"], [1, "modal__body"], [1, "modal-icon", "alerta-roja"], ["aria-hidden", "true", 1, "bi", "bi-exclamation-triangle"], [1, "sec"], [1, "radios"], [1, "field", 2, "margin-top", "12px"], ["for", "comentarioCancel"], ["id", "comentarioCancel", "rows", "3", "placeholder", "Escribe el motivo o agrega m\u00E1s detalles...", 3, "ngModelChange", "ngModel"], [1, "modal__foot"], [1, "btn", "btn-light", 3, "click"], [1, "btn", "btn-salmon", 3, "click"], [1, "muted", "small"], ["type", "radio", "name", "motivo", 3, "ngModelChange", "value", "ngModel"]], template: function CancelarPedidoModalComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "vb-modal", 0);
            i0.ɵɵlistener("cerrar", function CancelarPedidoModalComponent_Template_vb_modal_cerrar_0_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵelementStart(1, "div", 1)(2, "button", 2);
            i0.ɵɵlistener("click", function CancelarPedidoModalComponent_Template_button_click_2_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(3, "\u00D7");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "div", 3)(5, "div", 4);
            i0.ɵɵelement(6, "i", 5);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(7, CancelarPedidoModalComponent_Conditional_7_Template, 4, 2);
            i0.ɵɵelementStart(8, "h4", 6);
            i0.ɵɵtext(9, "Motivo de cancelaci\u00F3n");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "div", 7);
            i0.ɵɵrepeaterCreate(11, CancelarPedidoModalComponent_For_12_Template, 3, 3, "label", null, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "div", 8)(14, "label", 9);
            i0.ɵɵtext(15, "Comentario adicional (opcional)");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "textarea", 10);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function CancelarPedidoModalComponent_Template_textarea_ngModelChange_16_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.comentario, $event) || (ctx.comentario = $event); return $event; });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(17, "div", 11)(18, "button", 12);
            i0.ɵɵlistener("click", function CancelarPedidoModalComponent_Template_button_click_18_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(19, "Volver");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "button", 13);
            i0.ɵɵlistener("click", function CancelarPedidoModalComponent_Template_button_click_20_listener() { return ctx.confirmar(); });
            i0.ɵɵtext(21, "Confirmar");
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            let tmp_0_0;
            i0.ɵɵadvance(7);
            i0.ɵɵconditional((tmp_0_0 = ctx.pedido()) ? 7 : -1, tmp_0_0);
            i0.ɵɵadvance(4);
            i0.ɵɵrepeater(ctx.motivos);
            i0.ɵɵadvance(5);
            i0.ɵɵtwoWayProperty("ngModel", ctx.comentario);
            i0.ɵɵcontrol();
        } }, dependencies: [FormsModule, i1.DefaultValueAccessor, i1.RadioControlValueAccessor, i1.NgControlStatus, i1.NgModel, VbModalComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CancelarPedidoModalComponent, [{
        type: Component,
        args: [{ selector: 'app-cancelar-pedido-modal', imports: [FormsModule, VbModalComponent], template: "<vb-modal (cerrar)=\"cerrar.emit()\">\r\n  <div class=\"modal modal--rel\">\r\n    <button type=\"button\" class=\"cerrar-x\" aria-label=\"Cerrar\" (click)=\"cerrar.emit()\">\u00D7</button>\r\n    <div class=\"modal__body\">\r\n      <div class=\"modal-icon alerta-roja\"><i class=\"bi bi-exclamation-triangle\" aria-hidden=\"true\"></i></div>\r\n      @if (pedido(); as c) {\r\n        <h3>\u00BFDeseas cancelar el pedido #{{ c.folio }}?</h3>\r\n        <p class=\"muted small\">Esta acci\u00F3n no se puede deshacer. Se notificar\u00E1 al cliente {{ c.cliente }}.</p>\r\n      }\r\n      <h4 class=\"sec\">Motivo de cancelaci\u00F3n</h4>\r\n      <div class=\"radios\">\r\n        @for (m of motivos; track m) {\r\n          <label><input type=\"radio\" name=\"motivo\" [value]=\"m\" [(ngModel)]=\"motivo\"> {{ m }}</label>\r\n        }\r\n      </div>\r\n      <div class=\"field\" style=\"margin-top:12px\">\r\n        <label for=\"comentarioCancel\">Comentario adicional (opcional)</label>\r\n        <textarea id=\"comentarioCancel\" rows=\"3\" placeholder=\"Escribe el motivo o agrega m\u00E1s detalles...\" [(ngModel)]=\"comentario\"></textarea>\r\n      </div>\r\n    </div>\r\n    <div class=\"modal__foot\">\r\n      <button class=\"btn btn-light\" (click)=\"cerrar.emit()\">Volver</button>\r\n      <button class=\"btn btn-salmon\" (click)=\"confirmar()\">Confirmar</button>\r\n    </div>\r\n  </div>\r\n</vb-modal>\r\n" }]
    }], null, { pedido: [{ type: i0.Input, args: [{ isSignal: true, alias: "pedido", required: true }] }], confirmado: [{ type: i0.Output, args: ["confirmado"] }], cerrar: [{ type: i0.Output, args: ["cerrar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CancelarPedidoModalComponent, { className: "CancelarPedidoModalComponent", filePath: "src/app/pages/pedidos/components/cancelar-pedido-modal.component.ts", lineNumber: 7 }); })();
