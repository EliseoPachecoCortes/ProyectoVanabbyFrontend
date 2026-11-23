import { Component, computed, inject, input, output } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { FechaCortaPipe, MonedaPipe } from '../../../core/fecha-actual.pipe';
import { VanabbyService } from '../../../core/vanabby.service';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';
import * as i0 from "@angular/core";
function ComprobanteModalComponent_Conditional_2_For_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 11)(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "moneda");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const i_r3 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i_r3.cantidad, " \u00D7 ", ctx_r1.producto(i_r3.productoId)?.nombre);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 3, i_r3.precio * i_r3.cantidad));
} }
function ComprobanteModalComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 5)(1, "span", 6);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 7);
    i0.ɵɵlistener("click", function ComprobanteModalComponent_Conditional_2_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.cerrar.emit()); });
    i0.ɵɵtext(4, "\u00D7");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div", 8)(6, "h2");
    i0.ɵɵtext(7, "VANABBY");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 9);
    i0.ɵɵtext(9, "Reposter\u00EDa");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "div", 9);
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "fechaCorta");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(13, "hr");
    i0.ɵɵelementStart(14, "div")(15, "strong");
    i0.ɵɵtext(16, "Cliente:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "div")(19, "strong");
    i0.ɵɵtext(20, "Tel\u00E9fono:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "div")(23, "strong");
    i0.ɵɵtext(24, "Direcci\u00F3n:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "div")(27, "strong");
    i0.ɵɵtext(28, "Modalidad:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(29);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(30, "hr");
    i0.ɵɵelementStart(31, "div", 10)(32, "span");
    i0.ɵɵtext(33, "CANT. / DESCRIPCI\u00D3N");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "span");
    i0.ɵɵtext(35, "IMPORTE");
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(36, ComprobanteModalComponent_Conditional_2_For_37_Template, 6, 5, "div", 11, i0.ɵɵrepeaterTrackByIndex);
    i0.ɵɵelement(38, "hr");
    i0.ɵɵelementStart(39, "div", 11)(40, "span");
    i0.ɵɵtext(41, "Subtotal:");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "span");
    i0.ɵɵtext(43);
    i0.ɵɵpipe(44, "moneda");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(45, "div", 11)(46, "span");
    i0.ɵɵtext(47, "Env\u00EDo (Oaxaca, Oaxaca):");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "span");
    i0.ɵɵtext(49);
    i0.ɵɵpipe(50, "moneda");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(51, "div", 12)(52, "span");
    i0.ɵɵtext(53, "TOTAL MXN:");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(54, "span");
    i0.ɵɵtext(55);
    i0.ɵɵpipe(56, "moneda");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(57, "div", 13);
    i0.ɵɵtext(58, "IVA incluido");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(59, "div", 14);
    i0.ɵɵelement(60, "span", 15);
    i0.ɵɵelementStart(61, "small");
    i0.ɵɵtext(62, "QR ilustrativo \u00B7 No funcional");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const p_r4 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Comprobante de Pedido #", p_r4.folio);
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate3("Pedido #", p_r4.folio, " \u00B7 Entrega ", i0.ɵɵpipeBind1(12, 12, p_r4.fecha), ", ", p_r4.hora, " h");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", p_r4.cliente);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.cliente()?.telefono);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.direccion());
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", p_r4.modalidad);
    i0.ɵɵadvance(7);
    i0.ɵɵrepeater(p_r4.items);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(44, 14, p_r4.subtotal));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(50, 16, p_r4.costoEnvio));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(56, 18, p_r4.total));
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("innerHTML", ctx_r1.qrHtml(), i0.ɵɵsanitizeHtml);
} }
export class ComprobanteModalComponent {
    v = inject(VanabbyService);
    sanitizer = inject(DomSanitizer);
    pedido = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pedido" }] : /* istanbul ignore next */ []));
    cliente = input(undefined, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cliente" }] : /* istanbul ignore next */ []));
    productos = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "productos" }] : /* istanbul ignore next */ []));
    cerrar = output();
    qrHtml = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.v.qr(this.pedido().folio)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "qrHtml" }] : /* istanbul ignore next */ []));
    direccion = computed(() => {
        const c = this.cliente();
        return c ? `${c.calle} ${c.numExt}, Col. ${c.colonia}, ${c.municipio}` : '—';
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "direccion" }] : /* istanbul ignore next */ []));
    producto(id) { return this.productos().find((p) => p.id === id); }
    imprimir() { window.print(); }
    static ɵfac = function ComprobanteModalComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ComprobanteModalComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ComprobanteModalComponent, selectors: [["app-comprobante-modal"]], inputs: { pedido: [1, "pedido"], cliente: [1, "cliente"], productos: [1, "productos"] }, outputs: { cerrar: "cerrar" }, decls: 8, vars: 1, consts: [[3, "cerrar"], [1, "modal"], [1, "modal__foot", "end", "no-print"], [1, "btn", "btn-salmon", 3, "click"], [1, "btn", "btn-green", 3, "click"], [1, "modal__head"], [2, "margin", "auto"], ["type", "button", 3, "click"], [1, "modal__body", "ticket"], [1, "sub"], [1, "fila", "muted", "small"], [1, "fila"], [1, "fila", "total"], [1, "muted", "small", 2, "text-align", "right"], [1, "qr"], [3, "innerHTML"]], template: function ComprobanteModalComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "vb-modal", 0);
            i0.ɵɵlistener("cerrar", function ComprobanteModalComponent_Template_vb_modal_cerrar_0_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵelementStart(1, "div", 1);
            i0.ɵɵconditionalCreate(2, ComprobanteModalComponent_Conditional_2_Template, 63, 20);
            i0.ɵɵelementStart(3, "div", 2)(4, "button", 3);
            i0.ɵɵlistener("click", function ComprobanteModalComponent_Template_button_click_4_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(5, "Cerrar");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "button", 4);
            i0.ɵɵlistener("click", function ComprobanteModalComponent_Template_button_click_6_listener() { return ctx.imprimir(); });
            i0.ɵɵtext(7, "Imprimir");
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            let tmp_0_0;
            i0.ɵɵadvance(2);
            i0.ɵɵconditional((tmp_0_0 = ctx.pedido()) ? 2 : -1, tmp_0_0);
        } }, dependencies: [VbModalComponent, FechaCortaPipe, MonedaPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ComprobanteModalComponent, [{
        type: Component,
        args: [{ selector: 'app-comprobante-modal', imports: [FechaCortaPipe, MonedaPipe, VbModalComponent], template: "<vb-modal (cerrar)=\"cerrar.emit()\">\r\n  <div class=\"modal\">\r\n    @if (pedido(); as p) {\r\n      <div class=\"modal__head\"><span style=\"margin:auto\">Comprobante de Pedido #{{ p.folio }}</span><button type=\"button\" (click)=\"cerrar.emit()\">\u00D7</button></div>\r\n      <div class=\"modal__body ticket\">\r\n        <h2>VANABBY</h2>\r\n        <div class=\"sub\">Reposter\u00EDa</div>\r\n        <div class=\"sub\">Pedido #{{ p.folio }} \u00B7 Entrega {{ p.fecha | fechaCorta }}, {{ p.hora }} h</div>\r\n        <hr>\r\n        <div><strong>Cliente:</strong> {{ p.cliente }}</div>\r\n        <div><strong>Tel\u00E9fono:</strong> {{ cliente()?.telefono }}</div>\r\n        <div><strong>Direcci\u00F3n:</strong> {{ direccion() }}</div>\r\n        <div><strong>Modalidad:</strong> {{ p.modalidad }}</div>\r\n        <hr>\r\n        <div class=\"fila muted small\"><span>CANT. / DESCRIPCI\u00D3N</span><span>IMPORTE</span></div>\r\n        @for (i of p.items; track $index) {\r\n          <div class=\"fila\"><span>{{ i.cantidad }} \u00D7 {{ producto(i.productoId)?.nombre }}</span><span>{{ i.precio * i.cantidad | moneda }}</span></div>\r\n        }\r\n        <hr>\r\n        <div class=\"fila\"><span>Subtotal:</span><span>{{ p.subtotal | moneda }}</span></div>\r\n        <div class=\"fila\"><span>Env\u00EDo (Oaxaca, Oaxaca):</span><span>{{ p.costoEnvio | moneda }}</span></div>\r\n        <div class=\"fila total\"><span>TOTAL MXN:</span><span>{{ p.total | moneda }}</span></div>\r\n        <div class=\"muted small\" style=\"text-align:right\">IVA incluido</div>\r\n        <div class=\"qr\"><span [innerHTML]=\"qrHtml()\"></span><small>QR ilustrativo \u00B7 No funcional</small></div>\r\n      </div>\r\n    }\r\n    <div class=\"modal__foot end no-print\">\r\n      <button class=\"btn btn-salmon\" (click)=\"cerrar.emit()\">Cerrar</button>\r\n      <button class=\"btn btn-green\" (click)=\"imprimir()\">Imprimir</button>\r\n    </div>\r\n  </div>\r\n</vb-modal>\r\n" }]
    }], null, { pedido: [{ type: i0.Input, args: [{ isSignal: true, alias: "pedido", required: true }] }], cliente: [{ type: i0.Input, args: [{ isSignal: true, alias: "cliente", required: false }] }], productos: [{ type: i0.Input, args: [{ isSignal: true, alias: "productos", required: true }] }], cerrar: [{ type: i0.Output, args: ["cerrar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ComprobanteModalComponent, { className: "ComprobanteModalComponent", filePath: "src/app/pages/pedidos/components/comprobante-modal.component.ts", lineNumber: 13 }); })();
