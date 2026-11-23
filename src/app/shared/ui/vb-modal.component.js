import { Component, HostListener, input, output } from '@angular/core';
import * as i0 from "@angular/core";
const _c0 = ["*"];
/**
 * Superposición de modal reutilizable (clases .modal-overlay / .modal de base.css).
 * El contenido proyectado aporta el elemento `.modal` (div o form).
 * Cierra con clic en el fondo o con Escape.
 */
export class VbModalComponent {
    abierto = input(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "abierto" }] : /* istanbul ignore next */ []));
    cerrar = output();
    fondo(ev) {
        if (ev.target.classList.contains('modal-overlay'))
            this.cerrar.emit();
    }
    onEsc() { if (this.abierto())
        this.cerrar.emit(); }
    static ɵfac = function VbModalComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VbModalComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VbModalComponent, selectors: [["vb-modal"]], hostBindings: function VbModalComponent_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("keydown.escape", function VbModalComponent_keydown_escape_HostBindingHandler() { return ctx.onEsc(); }, i0.ɵɵresolveDocument);
        } }, inputs: { abierto: [1, "abierto"] }, outputs: { cerrar: "cerrar" }, ngContentSelectors: _c0, decls: 2, vars: 1, consts: [[1, "modal-overlay", 3, "click", "hidden"]], template: function VbModalComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵprojectionDef();
            i0.ɵɵdomElementStart(0, "div", 0);
            i0.ɵɵdomListener("click", function VbModalComponent_Template_div_click_0_listener($event) { return ctx.fondo($event); });
            i0.ɵɵprojection(1);
            i0.ɵɵdomElementEnd();
        } if (rf & 2) {
            i0.ɵɵdomProperty("hidden", !ctx.abierto());
        } }, styles: ["[_nghost-%COMP%] { display: contents; }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VbModalComponent, [{
        type: Component,
        args: [{ selector: 'vb-modal', template: `<div class="modal-overlay" [hidden]="!abierto()" (click)="fondo($event)"><ng-content /></div>`, styles: [":host { display: contents; }"] }]
    }], null, { abierto: [{ type: i0.Input, args: [{ isSignal: true, alias: "abierto", required: false }] }], cerrar: [{ type: i0.Output, args: ["cerrar"] }], onEsc: [{
            type: HostListener,
            args: ['document:keydown.escape']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VbModalComponent, { className: "VbModalComponent", filePath: "src/app/shared/ui/vb-modal.component.ts", lineNumber: 13 }); })();
