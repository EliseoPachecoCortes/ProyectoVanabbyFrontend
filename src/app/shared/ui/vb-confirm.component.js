import { Component, input, output } from '@angular/core';
import { VbModalComponent } from './vb-modal.component';
import * as i0 from "@angular/core";
/** Diálogo de confirmación de borrado (reemplaza los modales "Eliminar ..." duplicados). */
export class VbConfirmComponent {
    titulo = input('Eliminar', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "titulo" }] : /* istanbul ignore next */ []));
    mensaje = input('¿Estás seguro de que deseas eliminar este registro?', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "mensaje" }] : /* istanbul ignore next */ []));
    nombre = input('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "nombre" }] : /* istanbul ignore next */ []));
    textoConfirmar = input('Eliminar', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "textoConfirmar" }] : /* istanbul ignore next */ []));
    confirmar = output();
    cancelar = output();
    static ɵfac = function VbConfirmComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VbConfirmComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VbConfirmComponent, selectors: [["vb-confirm"]], inputs: { titulo: [1, "titulo"], mensaje: [1, "mensaje"], nombre: [1, "nombre"], textoConfirmar: [1, "textoConfirmar"] }, outputs: { confirmar: "confirmar", cancelar: "cancelar" }, decls: 18, vars: 4, consts: [[3, "cerrar"], [1, "modal"], [1, "modal__body"], [1, "modal-icon"], ["aria-hidden", "true", 1, "bi", "bi-trash"], [1, "muted", "small"], [1, "chip-nombre"], [1, "modal__foot", "end"], [1, "btn", "btn-light", 3, "click"], [1, "btn", "btn-salmon", 3, "click"]], template: function VbConfirmComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "vb-modal", 0);
            i0.ɵɵlistener("cerrar", function VbConfirmComponent_Template_vb_modal_cerrar_0_listener() { return ctx.cancelar.emit(); });
            i0.ɵɵelementStart(1, "div", 1)(2, "div", 2)(3, "div", 3);
            i0.ɵɵelement(4, "i", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h3");
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p", 5);
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "p", 6);
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "p", 5);
            i0.ɵɵtext(12, "Esta acci\u00F3n no se puede deshacer.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(13, "div", 7)(14, "button", 8);
            i0.ɵɵlistener("click", function VbConfirmComponent_Template_button_click_14_listener() { return ctx.cancelar.emit(); });
            i0.ɵɵtext(15, "Cancelar");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "button", 9);
            i0.ɵɵlistener("click", function VbConfirmComponent_Template_button_click_16_listener() { return ctx.confirmar.emit(); });
            i0.ɵɵtext(17);
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.titulo());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.mensaje());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.nombre());
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(ctx.textoConfirmar());
        } }, dependencies: [VbModalComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VbConfirmComponent, [{
        type: Component,
        args: [{
                selector: 'vb-confirm',
                imports: [VbModalComponent],
                template: `
    <vb-modal (cerrar)="cancelar.emit()">
      <div class="modal">
        <div class="modal__body">
          <div class="modal-icon"><i class="bi bi-trash" aria-hidden="true"></i></div>
          <h3>{{ titulo() }}</h3>
          <p class="muted small">{{ mensaje() }}</p>
          <p class="chip-nombre">{{ nombre() }}</p>
          <p class="muted small">Esta acción no se puede deshacer.</p>
        </div>
        <div class="modal__foot end">
          <button class="btn btn-light" (click)="cancelar.emit()">Cancelar</button>
          <button class="btn btn-salmon" (click)="confirmar.emit()">{{ textoConfirmar() }}</button>
        </div>
      </div>
    </vb-modal>`,
            }]
    }], null, { titulo: [{ type: i0.Input, args: [{ isSignal: true, alias: "titulo", required: false }] }], mensaje: [{ type: i0.Input, args: [{ isSignal: true, alias: "mensaje", required: false }] }], nombre: [{ type: i0.Input, args: [{ isSignal: true, alias: "nombre", required: false }] }], textoConfirmar: [{ type: i0.Input, args: [{ isSignal: true, alias: "textoConfirmar", required: false }] }], confirmar: [{ type: i0.Output, args: ["confirmar"] }], cancelar: [{ type: i0.Output, args: ["cancelar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VbConfirmComponent, { className: "VbConfirmComponent", filePath: "src/app/shared/ui/vb-confirm.component.ts", lineNumber: 25 }); })();
