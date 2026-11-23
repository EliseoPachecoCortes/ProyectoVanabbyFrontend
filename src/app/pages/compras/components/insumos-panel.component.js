import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MonedaPipe } from '../../../core/fecha-actual.pipe';
import { normalizarTexto } from '../../../core/utils/fechas';
import { claseStock, iconoInsumo } from '../../../core/utils/inventario';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
function InsumosPanelComponent_For_12_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 8)(1, "div", 12);
    i0.ɵɵelement(2, "i");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "div", 13);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 14);
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "moneda");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 15);
    i0.ɵɵlistener("click", function InsumosPanelComponent_For_12_Template_button_click_11_listener() { const i_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.agregar.emit(i_r2.id)); });
    i0.ɵɵtext(12, "+");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const i_r2 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap("bi " + ctx_r2.icono(i_r2));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i_r2.nombre);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(8, 9, i_r2.costo), " / ", i_r2.unidad);
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap("badge " + ctx_r2.claseStock(i_r2) + " insumo__stock");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("Stock: ", i_r2.existencia, " ", i_r2.unidad);
} }
function InsumosPanelComponent_ForEmpty_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 9);
    i0.ɵɵtext(1, "No se encontraron insumos.");
    i0.ɵɵelementEnd();
} }
/** Presentacional: catálogo de insumos con buscador; emite el id del insumo a agregar. */
export class InsumosPanelComponent {
    insumos = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "insumos" }] : /* istanbul ignore next */ []));
    agregar = output();
    busqueda = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busqueda" }] : /* istanbul ignore next */ []));
    filtrados = computed(() => this.insumos().filter((i) => normalizarTexto(i.nombre).includes(normalizarTexto(this.busqueda()))), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "filtrados" }] : /* istanbul ignore next */ []));
    icono = iconoInsumo;
    claseStock = claseStock;
    static ɵfac = function InsumosPanelComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InsumosPanelComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InsumosPanelComponent, selectors: [["app-insumos-panel"]], inputs: { insumos: [1, "insumos"] }, outputs: { agregar: "agregar" }, decls: 17, vars: 3, consts: [[1, "card", "panel-insumos"], [1, "panel-head"], ["aria-hidden", "true", 1, "bi", "bi-box-seam"], ["id", "contadorInsumos", 1, "muted", "small"], [1, "buscador-wrap"], ["aria-hidden", "true", 1, "bi", "bi-search"], ["type", "search", "id", "buscarInsumo", "placeholder", "Buscar insumo o Ingrediente...", 1, "buscador", 3, "ngModelChange", "ngModel"], ["id", "listaInsumos", 1, "insumos-grid"], [1, "insumo"], [1, "muted", "small"], [1, "muted", "small", "nota"], ["aria-hidden", "true", 1, "bi", "bi-info-circle"], [1, "insumo__icono"], [1, "insumo__nombre"], [1, "insumo__sub"], ["title", "Agregar a la orden", 1, "btn-add", 2, "grid-column", "3", "grid-row", "2", "justify-self", "end", 3, "click"]], template: function InsumosPanelComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1)(2, "h2");
            i0.ɵɵelement(3, "i", 2);
            i0.ɵɵtext(4, " Almac\u00E9n de Insumos");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "span", 3);
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 4);
            i0.ɵɵelement(8, "i", 5);
            i0.ɵɵelementStart(9, "input", 6);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function InsumosPanelComponent_Template_input_ngModelChange_9_listener($event) { return ctx.busqueda.set($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "div", 7);
            i0.ɵɵrepeaterCreate(11, InsumosPanelComponent_For_12_Template, 13, 11, "article", 8, _forTrack0, false, InsumosPanelComponent_ForEmpty_13_Template, 2, 0, "p", 9);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "p", 10);
            i0.ɵɵelement(15, "i", 11);
            i0.ɵɵtext(16, " Agrega los insumos que necesites a tu orden de compra.");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1("", ctx.filtrados().length, " insumos");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngModel", ctx.busqueda());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.filtrados());
        } }, dependencies: [FormsModule, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgModel, MonedaPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InsumosPanelComponent, [{
        type: Component,
        args: [{ selector: 'app-insumos-panel', imports: [FormsModule, MonedaPipe], template: "<section class=\"card panel-insumos\">\r\n          <div class=\"panel-head\">\r\n            <h2><i class=\"bi bi-box-seam\" aria-hidden=\"true\"></i> Almac\u00E9n de Insumos</h2>\r\n            <span class=\"muted small\" id=\"contadorInsumos\">{{ filtrados().length }} insumos</span>\r\n          </div>\r\n          <div class=\"buscador-wrap\"><i class=\"bi bi-search\" aria-hidden=\"true\"></i><input type=\"search\" id=\"buscarInsumo\" class=\"buscador\" placeholder=\"Buscar insumo o Ingrediente...\" [ngModel]=\"busqueda()\" (ngModelChange)=\"busqueda.set($event)\"></div>\r\n          <div class=\"insumos-grid\" id=\"listaInsumos\">\r\n            @for (i of filtrados(); track i.id) {\r\n              <article class=\"insumo\">\r\n                <div class=\"insumo__icono\"><i [class]=\"'bi ' + icono(i)\"></i></div>\r\n                <div>\r\n                  <div class=\"insumo__nombre\">{{ i.nombre }}</div>\r\n                  <div class=\"insumo__sub\">{{ i.costo | moneda }} / {{ i.unidad }}</div>\r\n                </div>\r\n                <span [class]=\"'badge ' + claseStock(i) + ' insumo__stock'\">Stock: {{ i.existencia }} {{ i.unidad }}</span>\r\n                <button class=\"btn-add\" title=\"Agregar a la orden\" style=\"grid-column:3;grid-row:2;justify-self:end\" (click)=\"agregar.emit(i.id)\">+</button>\r\n              </article>\r\n            } @empty {\r\n              <p class=\"muted small\">No se encontraron insumos.</p>\r\n            }\r\n          </div>\r\n          <p class=\"muted small nota\"><i class=\"bi bi-info-circle\" aria-hidden=\"true\"></i> Agrega los insumos que necesites a tu orden de compra.</p>\r\n        </section>\r\n" }]
    }], null, { insumos: [{ type: i0.Input, args: [{ isSignal: true, alias: "insumos", required: true }] }], agregar: [{ type: i0.Output, args: ["agregar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InsumosPanelComponent, { className: "InsumosPanelComponent", filePath: "src/app/pages/compras/components/insumos-panel.component.ts", lineNumber: 10 }); })();
