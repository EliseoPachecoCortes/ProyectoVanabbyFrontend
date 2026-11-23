import { Component, input } from '@angular/core';
import * as i0 from "@angular/core";
/** Presentacional: tarjetas de indicadores del almacén. */
export class ResumenAlmacenComponent {
    total = input(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    bajo = input(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "bajo" }] : /* istanbul ignore next */ []));
    porCaducar = input(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "porCaducar" }] : /* istanbul ignore next */ []));
    static ɵfac = function ResumenAlmacenComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ResumenAlmacenComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ResumenAlmacenComponent, selectors: [["app-resumen-almacen"]], inputs: { total: [1, "total"], bajo: [1, "bajo"], porCaducar: [1, "porCaducar"] }, decls: 31, vars: 3, consts: [["aria-label", "Resumen del almac\u00E9n", 1, "row", "g-3", "mb-3"], [1, "col-md-4"], [1, "card", "tarjeta-panel", "h-100"], [1, "card-body", "d-flex", "align-items-center", "gap-3"], [1, "icono-indicador"], ["aria-hidden", "true", 1, "bi", "bi-box-seam"], [1, "small", "text-secondary", "fw-normal", "mb-1"], [1, "fs-4"], ["aria-hidden", "true", 1, "bi", "bi-exclamation-triangle"], ["aria-hidden", "true", 1, "bi", "bi-clock-history"]], template: function ResumenAlmacenComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "div", 1)(2, "article", 2)(3, "div", 3)(4, "span", 4);
            i0.ɵɵdomElement(5, "i", 5);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(6, "div")(7, "h2", 6);
            i0.ɵɵtext(8, "Insumos totales");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(9, "strong", 7);
            i0.ɵɵtext(10);
            i0.ɵɵdomElementEnd()()()()();
            i0.ɵɵdomElementStart(11, "div", 1)(12, "article", 2)(13, "div", 3)(14, "span", 4);
            i0.ɵɵdomElement(15, "i", 8);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(16, "div")(17, "h2", 6);
            i0.ɵɵtext(18, "Stock bajo");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(19, "strong", 7);
            i0.ɵɵtext(20);
            i0.ɵɵdomElementEnd()()()()();
            i0.ɵɵdomElementStart(21, "div", 1)(22, "article", 2)(23, "div", 3)(24, "span", 4);
            i0.ɵɵdomElement(25, "i", 9);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(26, "div")(27, "h2", 6);
            i0.ɵɵtext(28, "Por caducar");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(29, "strong", 7);
            i0.ɵɵtext(30);
            i0.ɵɵdomElementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate(ctx.total());
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate(ctx.bajo());
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate(ctx.porCaducar());
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ResumenAlmacenComponent, [{
        type: Component,
        args: [{ selector: 'app-resumen-almacen', template: "            <!-- Indicadores -->\r\n            <section class=\"row g-3 mb-3\" aria-label=\"Resumen del almac\u00E9n\">\r\n\r\n                <div class=\"col-md-4\">\r\n                    <article class=\"card tarjeta-panel h-100\">\r\n                        <div class=\"card-body d-flex align-items-center gap-3\">\r\n                            <span class=\"icono-indicador\">\r\n                                <i class=\"bi bi-box-seam\" aria-hidden=\"true\"></i>\r\n                            </span>\r\n                            <div>\r\n                                <h2 class=\"small text-secondary fw-normal mb-1\">Insumos totales</h2>\r\n                                <strong class=\"fs-4\">{{ total() }}</strong>\r\n                            </div>\r\n                        </div>\r\n                    </article>\r\n                </div>\r\n\r\n                <div class=\"col-md-4\">\r\n                    <article class=\"card tarjeta-panel h-100\">\r\n                        <div class=\"card-body d-flex align-items-center gap-3\">\r\n                            <span class=\"icono-indicador\">\r\n                                <i class=\"bi bi-exclamation-triangle\" aria-hidden=\"true\"></i>\r\n                            </span>\r\n                            <div>\r\n                                <h2 class=\"small text-secondary fw-normal mb-1\">Stock bajo</h2>\r\n                                <strong class=\"fs-4\">{{ bajo() }}</strong>\r\n                            </div>\r\n                        </div>\r\n                    </article>\r\n                </div>\r\n\r\n                <div class=\"col-md-4\">\r\n                    <article class=\"card tarjeta-panel h-100\">\r\n                        <div class=\"card-body d-flex align-items-center gap-3\">\r\n                            <span class=\"icono-indicador\">\r\n                                <i class=\"bi bi-clock-history\" aria-hidden=\"true\"></i>\r\n                            </span>\r\n                            <div>\r\n                                <h2 class=\"small text-secondary fw-normal mb-1\">Por caducar</h2>\r\n                                <strong class=\"fs-4\">{{ porCaducar() }}</strong>\r\n                            </div>\r\n                        </div>\r\n                    </article>\r\n                </div>\r\n\r\n            </section>\r\n" }]
    }], null, { total: [{ type: i0.Input, args: [{ isSignal: true, alias: "total", required: false }] }], bajo: [{ type: i0.Input, args: [{ isSignal: true, alias: "bajo", required: false }] }], porCaducar: [{ type: i0.Input, args: [{ isSignal: true, alias: "porCaducar", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ResumenAlmacenComponent, { className: "ResumenAlmacenComponent", filePath: "src/app/pages/almacen/components/resumen-almacen.component.ts", lineNumber: 8 }); })();
