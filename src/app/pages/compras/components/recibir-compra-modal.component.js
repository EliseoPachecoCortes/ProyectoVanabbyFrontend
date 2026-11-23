import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.ingredienteId;
function RecibirCompraModalComponent_For_23_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td")(6, "input", 13);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function RecibirCompraModalComponent_For_23_Template_input_ngModelChange_6_listener($event) { const l_r2 = i0.ɵɵrestoreView(_r1).$implicit; i0.ɵɵtwoWayBindingSet(l_r2.numeroLote, $event) || (l_r2.numeroLote = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "td")(8, "input", 14);
    i0.ɵɵcontrolCreate();
    i0.ɵɵtwoWayListener("ngModelChange", function RecibirCompraModalComponent_For_23_Template_input_ngModelChange_8_listener($event) { const l_r2 = i0.ɵɵrestoreView(_r1).$implicit; i0.ɵɵtwoWayBindingSet(l_r2.fechaCaducidad, $event) || (l_r2.fechaCaducidad = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const l_r2 = ctx.$implicit;
    const ɵ$index_38_r3 = ctx.$index;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r3.nombre(l_r2.ingredienteId));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r3.cantidad(l_r2.ingredienteId));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("name", "lote" + ɵ$index_38_r3);
    i0.ɵɵtwoWayProperty("ngModel", l_r2.numeroLote);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("name", "cad" + ɵ$index_38_r3);
    i0.ɵɵtwoWayProperty("ngModel", l_r2.fechaCaducidad);
    i0.ɵɵcontrol();
} }
/** Captura lote y caducidad por renglón; al confirmar se generan los lote_inventario en el servidor. */
export class RecibirCompraModalComponent {
    compra = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "compra" }] : /* istanbul ignore next */ []));
    confirmar = output();
    cerrar = output();
    lineas = [];
    ngOnInit() {
        const c = this.compra();
        this.lineas = c.detalles.map((d) => ({ ingredienteId: d.ingredienteId, numeroLote: `L-${c.id}-${d.ingredienteId}`, fechaCaducidad: '' }));
    }
    nombre(id) { return this.compra().detalles.find((d) => d.ingredienteId === id)?.nombre ?? ''; }
    cantidad(id) { return this.compra().detalles.find((d) => d.ingredienteId === id)?.cantidad ?? 0; }
    static ɵfac = function RecibirCompraModalComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RecibirCompraModalComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: RecibirCompraModalComponent, selectors: [["app-recibir-compra-modal"]], inputs: { compra: [1, "compra"] }, outputs: { confirmar: "confirmar", cerrar: "cerrar" }, decls: 33, vars: 2, consts: [[3, "cerrar"], ["novalidate", "", 1, "modal", "modal--lg", 3, "ngSubmit"], [1, "modal__head"], [2, "margin", "auto"], ["type", "button", 3, "click"], [1, "modal__body"], [1, "muted", "small"], [1, "tabla"], [1, "modal__foot"], [1, "muted", "small", 2, "align-self", "center"], ["type", "button", 1, "btn", "btn-salmon", 3, "click"], ["type", "submit", 1, "btn", "btn-green"], ["aria-hidden", "true", 1, "bi", "bi-check-lg"], ["maxlength", "50", "aria-label", "N\u00FAmero de lote", 3, "ngModelChange", "name", "ngModel"], ["type", "date", "aria-label", "Fecha de caducidad", 3, "ngModelChange", "name", "ngModel"]], template: function RecibirCompraModalComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "vb-modal", 0);
            i0.ɵɵlistener("cerrar", function RecibirCompraModalComponent_Template_vb_modal_cerrar_0_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵelementStart(1, "form", 1);
            i0.ɵɵlistener("ngSubmit", function RecibirCompraModalComponent_Template_form_ngSubmit_1_listener() { return ctx.confirmar.emit(ctx.lineas); });
            i0.ɵɵelementStart(2, "div", 2)(3, "span", 3);
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 4);
            i0.ɵɵlistener("click", function RecibirCompraModalComponent_Template_button_click_5_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(6, "\u00D7");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 5)(8, "p", 6);
            i0.ɵɵtext(9, "Captura el lote y la caducidad de cada insumo recibido. Las existencias del almac\u00E9n aumentan al confirmar.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "table", 7)(11, "thead")(12, "tr")(13, "th");
            i0.ɵɵtext(14, "Insumo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "th");
            i0.ɵɵtext(16, "Cantidad");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "th");
            i0.ɵɵtext(18, "No. de lote");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "th");
            i0.ɵɵtext(20, "Caducidad");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(21, "tbody");
            i0.ɵɵrepeaterCreate(22, RecibirCompraModalComponent_For_23_Template, 9, 6, "tr", null, _forTrack0);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(24, "div", 8)(25, "span", 9);
            i0.ɵɵtext(26, "La caducidad es opcional para insumos que no caducan.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "div")(28, "button", 10);
            i0.ɵɵlistener("click", function RecibirCompraModalComponent_Template_button_click_28_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(29, "Cancelar");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "button", 11);
            i0.ɵɵtext(31, "Confirmar recepci\u00F3n ");
            i0.ɵɵelement(32, "i", 12);
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate2("Recibir compra CMP-", ctx.compra().id, " \u00B7 ", ctx.compra().proveedor);
            i0.ɵɵadvance(18);
            i0.ɵɵrepeater(ctx.lineas);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.MaxLengthValidator, i1.NgModel, i1.NgForm, VbModalComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RecibirCompraModalComponent, [{
        type: Component,
        args: [{
                selector: 'app-recibir-compra-modal',
                imports: [FormsModule, VbModalComponent],
                template: `
    <vb-modal (cerrar)="cerrar.emit()">
      <form class="modal modal--lg" novalidate (ngSubmit)="confirmar.emit(lineas)">
        <div class="modal__head"><span style="margin:auto">Recibir compra CMP-{{ compra().id }} · {{ compra().proveedor }}</span><button type="button" (click)="cerrar.emit()">×</button></div>
        <div class="modal__body">
          <p class="muted small">Captura el lote y la caducidad de cada insumo recibido. Las existencias del almacén aumentan al confirmar.</p>
          <table class="tabla">
            <thead><tr><th>Insumo</th><th>Cantidad</th><th>No. de lote</th><th>Caducidad</th></tr></thead>
            <tbody>
              @for (l of lineas; track l.ingredienteId; let i = $index) {
                <tr>
                  <td>{{ nombre(l.ingredienteId) }}</td>
                  <td>{{ cantidad(l.ingredienteId) }}</td>
                  <td><input [name]="'lote' + i" maxlength="50" [(ngModel)]="l.numeroLote" aria-label="Número de lote"></td>
                  <td><input type="date" [name]="'cad' + i" [(ngModel)]="l.fechaCaducidad" aria-label="Fecha de caducidad"></td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <div class="modal__foot">
          <span class="muted small" style="align-self:center">La caducidad es opcional para insumos que no caducan.</span>
          <div>
            <button type="button" class="btn btn-salmon" (click)="cerrar.emit()">Cancelar</button>
            <button type="submit" class="btn btn-green">Confirmar recepción <i class="bi bi-check-lg" aria-hidden="true"></i></button>
          </div>
        </div>
      </form>
    </vb-modal>`,
            }]
    }], null, { compra: [{ type: i0.Input, args: [{ isSignal: true, alias: "compra", required: true }] }], confirmar: [{ type: i0.Output, args: ["confirmar"] }], cerrar: [{ type: i0.Output, args: ["cerrar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(RecibirCompraModalComponent, { className: "RecibirCompraModalComponent", filePath: "src/app/pages/compras/components/recibir-compra-modal.component.ts", lineNumber: 40 }); })();
