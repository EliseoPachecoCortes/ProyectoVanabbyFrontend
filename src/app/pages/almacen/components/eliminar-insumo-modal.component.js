import { Component, input, output, viewChild } from '@angular/core';
import { Modal } from 'bootstrap';
import * as i0 from "@angular/core";
const _c0 = ["modalEliminar"];
/** Envuelve el modal de Bootstrap; el controlador lo abre/cierra con abrir() / cerrar(). */
export class EliminarInsumoModalComponent {
    nombre = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "nombre" }] : /* istanbul ignore next */ []));
    confirmar = output();
    ref = viewChild.required('modalEliminar', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "ref" }] : /* istanbul ignore next */ []));
    modal;
    ngAfterViewInit() { this.modal = Modal.getOrCreateInstance(this.ref().nativeElement); }
    abrir() { this.modal?.show(); }
    cerrar() { this.modal?.hide(); }
    ngOnDestroy() {
        this.modal?.dispose();
        document.querySelectorAll('.modal-backdrop').forEach((b) => b.remove());
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('overflow');
        document.body.style.removeProperty('padding-right');
    }
    static ɵfac = function EliminarInsumoModalComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || EliminarInsumoModalComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: EliminarInsumoModalComponent, selectors: [["app-eliminar-insumo-modal"]], viewQuery: function EliminarInsumoModalComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuerySignal(ctx.ref, _c0, 5);
        } if (rf & 2) {
            i0.ɵɵqueryAdvance();
        } }, inputs: { nombre: [1, "nombre"] }, outputs: { confirmar: "confirmar" }, decls: 20, vars: 1, consts: [["modalEliminar", ""], ["id", "modal-eliminar-insumo", "tabindex", "-1", "aria-labelledby", "titulo-eliminar", "aria-hidden", "true", 1, "modal", "fade"], [1, "modal-dialog", "modal-dialog-centered", "modal-eliminar"], [1, "modal-content", "modal-vanabby"], [1, "modal-body", "p-4"], [1, "icono-eliminar", "mb-3"], ["aria-hidden", "true", 1, "bi", "bi-trash"], ["id", "titulo-eliminar", 1, "fs-5", "fw-bold", "mb-2"], [1, "text-secondary", "small", "mb-3"], ["id", "eliminar-nombre", 1, "bg-body-tertiary", "rounded-3", "p-3", "fw-semibold", "mb-3"], [1, "text-secondary", "small", "mb-0"], [1, "modal-footer"], ["type", "button", "data-bs-dismiss", "modal", 1, "btn", "btn-outline-secondary"], ["type", "button", 1, "btn", "btn-danger", 3, "click"]], template: function EliminarInsumoModalComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "div", 1, 0)(2, "div", 2)(3, "article", 3)(4, "div", 4)(5, "span", 5);
            i0.ɵɵdomElement(6, "i", 6);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(7, "h2", 7);
            i0.ɵɵtext(8, "Eliminar insumo");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(9, "p", 8);
            i0.ɵɵtext(10, "\u00BFEst\u00E1s seguro de que deseas eliminar este insumo?");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(11, "p", 9);
            i0.ɵɵtext(12);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(13, "p", 10);
            i0.ɵɵtext(14, "Esta acci\u00F3n no se puede deshacer.");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(15, "footer", 11)(16, "button", 12);
            i0.ɵɵtext(17, "Cancelar");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(18, "button", 13);
            i0.ɵɵdomListener("click", function EliminarInsumoModalComponent_Template_button_click_18_listener() { return ctx.confirmar.emit(); });
            i0.ɵɵtext(19, "Eliminar");
            i0.ɵɵdomElementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(12);
            i0.ɵɵtextInterpolate(ctx.nombre());
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(EliminarInsumoModalComponent, [{
        type: Component,
        args: [{ selector: 'app-eliminar-insumo-modal', template: "<!-- MODAL: ELIMINAR INSUMO -->\r\n<div class=\"modal fade\" #modalEliminar\r\n     id=\"modal-eliminar-insumo\"\r\n     tabindex=\"-1\"\r\n     aria-labelledby=\"titulo-eliminar\"\r\n     aria-hidden=\"true\">\r\n    <div class=\"modal-dialog modal-dialog-centered modal-eliminar\">\r\n        <article class=\"modal-content modal-vanabby\">\r\n\r\n            <div class=\"modal-body p-4\">\r\n                <span class=\"icono-eliminar mb-3\">\r\n                    <i class=\"bi bi-trash\" aria-hidden=\"true\"></i>\r\n                </span>\r\n                <h2 id=\"titulo-eliminar\" class=\"fs-5 fw-bold mb-2\">Eliminar insumo</h2>\r\n                <p class=\"text-secondary small mb-3\">\u00BFEst\u00E1s seguro de que deseas eliminar este insumo?</p>\r\n                <p id=\"eliminar-nombre\" class=\"bg-body-tertiary rounded-3 p-3 fw-semibold mb-3\">{{ nombre() }}</p>\r\n                <p class=\"text-secondary small mb-0\">Esta acci\u00F3n no se puede deshacer.</p>\r\n            </div>\r\n\r\n            <footer class=\"modal-footer\">\r\n                <button type=\"button\" class=\"btn btn-outline-secondary\" data-bs-dismiss=\"modal\">Cancelar</button>\r\n                <button type=\"button\" class=\"btn btn-danger\" (click)=\"confirmar.emit()\">Eliminar</button>\r\n            </footer>\r\n        </article>\r\n    </div>\r\n</div>\r\n\r\n" }]
    }], null, { nombre: [{ type: i0.Input, args: [{ isSignal: true, alias: "nombre", required: false }] }], confirmar: [{ type: i0.Output, args: ["confirmar"] }], ref: [{ type: i0.ViewChild, args: ['modalEliminar', { isSignal: true }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(EliminarInsumoModalComponent, { className: "EliminarInsumoModalComponent", filePath: "src/app/pages/almacen/components/eliminar-insumo-modal.component.ts", lineNumber: 9 }); })();
