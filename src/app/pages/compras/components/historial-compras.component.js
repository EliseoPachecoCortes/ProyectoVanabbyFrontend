import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FechaCortaPipe, MonedaPipe } from '../../../core/fecha-actual.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
function HistorialComprasComponent_For_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 6);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const e_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", e_r1);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(e_r1);
} }
function HistorialComprasComponent_For_31_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 9);
    i0.ɵɵlistener("click", function HistorialComprasComponent_For_31_Conditional_20_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r2); const c_r3 = i0.ɵɵnextContext().$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.recibir.emit(c_r3)); });
    i0.ɵɵelement(1, "i", 10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 11);
    i0.ɵɵlistener("click", function HistorialComprasComponent_For_31_Conditional_20_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r2); const c_r3 = i0.ɵɵnextContext().$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.cancelar.emit(c_r3)); });
    i0.ɵɵelement(3, "i", 12);
    i0.ɵɵelementEnd();
} }
function HistorialComprasComponent_For_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "td");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "fechaCorta");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "td");
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "fechaCorta");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "td")(13, "strong");
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "moneda");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "td")(17, "span");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "td", 8);
    i0.ɵɵconditionalCreate(20, HistorialComprasComponent_For_31_Conditional_20_Template, 4, 0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const c_r3 = ctx.$implicit;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("CMP-", c_r3.id);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(c_r3.proveedor);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 9, c_r3.creadaEn.slice(0, 10)));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(c_r3.fechaEsperada ? i0.ɵɵpipeBind1(11, 11, c_r3.fechaEsperada) : "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 13, c_r3.total));
    i0.ɵɵadvance(3);
    i0.ɵɵclassMap("badge " + ctx_r3.clase[c_r3.estado]);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(c_r3.estado);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(c_r3.estado === "Pendiente" ? 20 : -1);
} }
function HistorialComprasComponent_ForEmpty_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 13);
    i0.ɵɵtext(2, "Sin compras para este filtro.");
    i0.ɵɵelementEnd()();
} }
export class HistorialComprasComponent {
    compras = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "compras" }] : /* istanbul ignore next */ []));
    recibir = output();
    cancelar = output();
    estados = ['Pendiente', 'Recibida', 'Cancelada'];
    clase = { Pendiente: 'badge-orange', Recibida: 'badge-green', Cancelada: 'badge-red' };
    filtro = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filtro" }] : /* istanbul ignore next */ []));
    visibles = computed(() => this.compras().filter((c) => !this.filtro() || c.estado === this.filtro()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visibles" }] : /* istanbul ignore next */ []));
    static ɵfac = function HistorialComprasComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || HistorialComprasComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: HistorialComprasComponent, selectors: [["app-historial-compras"]], inputs: { compras: [1, "compras"] }, outputs: { recibir: "recibir", cancelar: "cancelar" }, decls: 33, vars: 3, consts: [[1, "card", "tabla-card"], [1, "tabla-head"], [1, "badge", "badge-lilac"], [1, "tabla-head__tools"], ["aria-label", "Filtrar por estado", 1, "mini-select", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], [1, "tabla"], [1, "acciones"], ["title", "Recibir mercanc\u00EDa", 1, "btn-icon", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-box-arrow-in-down"], ["title", "Cancelar compra", 1, "btn-icon", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-x-circle"], ["colspan", "7", 1, "muted", 2, "text-align", "center", "padding", "24px"]], template: function HistorialComprasComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1)(2, "h2");
            i0.ɵɵtext(3, "Compras recientes ");
            i0.ɵɵelementStart(4, "span", 2);
            i0.ɵɵtext(5);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "div", 3)(7, "select", 4);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function HistorialComprasComponent_Template_select_ngModelChange_7_listener($event) { return ctx.filtro.set($event); });
            i0.ɵɵelementStart(8, "option", 5);
            i0.ɵɵtext(9, "Todos los estados");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(10, HistorialComprasComponent_For_11_Template, 2, 2, "option", 6, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(12, "table", 7)(13, "thead")(14, "tr")(15, "th");
            i0.ɵɵtext(16, "Folio");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "th");
            i0.ɵɵtext(18, "Proveedor");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "th");
            i0.ɵɵtext(20, "Registrada");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "th");
            i0.ɵɵtext(22, "Entrega esperada");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "th");
            i0.ɵɵtext(24, "Total");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "th");
            i0.ɵɵtext(26, "Estado");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "th");
            i0.ɵɵtext(28, "Acciones");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(29, "tbody");
            i0.ɵɵrepeaterCreate(30, HistorialComprasComponent_For_31_Template, 21, 15, "tr", null, _forTrack0, false, HistorialComprasComponent_ForEmpty_32_Template, 3, 0, "tr");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.compras().length);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngModel", ctx.filtro());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.estados);
            i0.ɵɵadvance(20);
            i0.ɵɵrepeater(ctx.visibles());
        } }, dependencies: [FormsModule, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgModel, FechaCortaPipe, MonedaPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(HistorialComprasComponent, [{
        type: Component,
        args: [{
                selector: 'app-historial-compras',
                imports: [FormsModule, FechaCortaPipe, MonedaPipe],
                template: `
    <section class="card tabla-card">
      <div class="tabla-head">
        <h2>Compras recientes <span class="badge badge-lilac">{{ compras().length }}</span></h2>
        <div class="tabla-head__tools">
          <select class="mini-select" aria-label="Filtrar por estado" [ngModel]="filtro()" (ngModelChange)="filtro.set($event)">
            <option value="">Todos los estados</option>
            @for (e of estados; track e) { <option [value]="e">{{ e }}</option> }
          </select>
        </div>
      </div>
      <table class="tabla">
        <thead><tr><th>Folio</th><th>Proveedor</th><th>Registrada</th><th>Entrega esperada</th><th>Total</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          @for (c of visibles(); track c.id) {
            <tr>
              <td><strong>CMP-{{ c.id }}</strong></td>
              <td>{{ c.proveedor }}</td>
              <td>{{ c.creadaEn.slice(0, 10) | fechaCorta }}</td>
              <td>{{ c.fechaEsperada ? (c.fechaEsperada | fechaCorta) : '—' }}</td>
              <td><strong>{{ c.total | moneda }}</strong></td>
              <td><span [class]="'badge ' + clase[c.estado]">{{ c.estado }}</span></td>
              <td class="acciones">
                @if (c.estado === 'Pendiente') {
                  <button class="btn-icon" title="Recibir mercancía" (click)="recibir.emit(c)"><i class="bi bi-box-arrow-in-down" aria-hidden="true"></i></button>
                  <button class="btn-icon" title="Cancelar compra" (click)="cancelar.emit(c)"><i class="bi bi-x-circle" aria-hidden="true"></i></button>
                }
              </td>
            </tr>
          } @empty {
            <tr><td colspan="7" class="muted" style="text-align:center;padding:24px">Sin compras para este filtro.</td></tr>
          }
        </tbody>
      </table>
    </section>`,
            }]
    }], null, { compras: [{ type: i0.Input, args: [{ isSignal: true, alias: "compras", required: true }] }], recibir: [{ type: i0.Output, args: ["recibir"] }], cancelar: [{ type: i0.Output, args: ["cancelar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(HistorialComprasComponent, { className: "HistorialComprasComponent", filePath: "src/app/pages/compras/components/historial-compras.component.ts", lineNumber: 45 }); })();
