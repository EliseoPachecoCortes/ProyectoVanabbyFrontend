import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { normalizarTexto } from '../../../core/utils/fechas';
import { ESTILO_ESTADO } from '../../../core/utils/inventario';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
function InsumosListaComponent_For_31_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 25);
    i0.ɵɵtext(1, "Caducado");
    i0.ɵɵelementEnd();
} }
function InsumosListaComponent_For_31_Conditional_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 26);
    i0.ɵɵtext(1, "Por caducar");
    i0.ɵɵelementEnd();
} }
function InsumosListaComponent_For_31_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "th", 24);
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
    i0.ɵɵelementStart(9, "td")(10, "span");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(12, InsumosListaComponent_For_31_Conditional_12_Template, 2, 0, "span", 25)(13, InsumosListaComponent_For_31_Conditional_13_Template, 2, 0, "span", 26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "td")(15, "div", 27)(16, "button", 28);
    i0.ɵɵlistener("click", function InsumosListaComponent_For_31_Template_button_click_16_listener() { const i_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.ver.emit(i_r2)); });
    i0.ɵɵelement(17, "i", 29);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "button", 28);
    i0.ɵɵlistener("click", function InsumosListaComponent_For_31_Template_button_click_18_listener() { const i_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.editar.emit(i_r2)); });
    i0.ɵɵelement(19, "i", 30);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "button", 28);
    i0.ɵɵlistener("click", function InsumosListaComponent_For_31_Template_button_click_20_listener() { const i_r2 = i0.ɵɵrestoreView(_r1).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.eliminar.emit(i_r2)); });
    i0.ɵɵelement(21, "i", 31);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const i_r2 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i_r2.nombre);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i_r2.categoria);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i_r2.existencia);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i_r2.unidad);
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap("badge " + ctx_r2.estilosEstado[i_r2.estado]);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i_r2.estado);
    i0.ɵɵadvance();
    i0.ɵɵconditional(i_r2.caducado ? 12 : i_r2.porCaducar ? 13 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵattribute("aria-label", "Ver " + i_r2.nombre.toLowerCase());
    i0.ɵɵadvance(2);
    i0.ɵɵattribute("aria-label", "Editar " + i_r2.nombre.toLowerCase());
    i0.ɵɵadvance(2);
    i0.ɵɵattribute("aria-label", "Eliminar " + i_r2.nombre.toLowerCase());
} }
function InsumosListaComponent_Conditional_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 15);
    i0.ɵɵtext(1, "No se encontraron insumos.");
    i0.ɵɵelementEnd();
} }
function InsumosListaComponent_For_42_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "li", 20)(1, "button", 32);
    i0.ɵɵlistener("click", function InsumosListaComponent_For_42_Template_button_click_1_listener() { const p_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.irA(p_r5)); });
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const p_r5 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("active", p_r5 === ctx_r2.paginaSegura());
    i0.ɵɵattribute("aria-current", p_r5 === ctx_r2.paginaSegura() ? "page" : null);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(p_r5);
} }
const POR_PAGINA = 8;
/** Presentacional: búsqueda, tabla y paginación. No conoce el servicio; emite eventos al controlador. */
export class InsumosListaComponent {
    insumos = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "insumos" }] : /* istanbul ignore next */ []));
    cargando = input(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cargando" }] : /* istanbul ignore next */ []));
    agregar = output();
    ver = output();
    editar = output();
    eliminar = output();
    estilosEstado = ESTILO_ESTADO;
    busqueda = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busqueda" }] : /* istanbul ignore next */ []));
    pagina = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pagina" }] : /* istanbul ignore next */ []));
    visibles = computed(() => {
        const q = normalizarTexto(this.busqueda());
        return this.insumos().filter((i) => normalizarTexto(`${i.nombre} ${i.categoria}`).includes(q));
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visibles" }] : /* istanbul ignore next */ []));
    totalPaginas = computed(() => Math.max(1, Math.ceil(this.visibles().length / POR_PAGINA)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "totalPaginas" }] : /* istanbul ignore next */ []));
    /** Si se elimina el último elemento de la última página, la vista retrocede sola. */
    paginaSegura = computed(() => Math.min(this.pagina(), this.totalPaginas()), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "paginaSegura" }] : /* istanbul ignore next */ []));
    paginas = computed(() => Array.from({ length: this.totalPaginas() }, (_, i) => i + 1), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "paginas" }] : /* istanbul ignore next */ []));
    paginados = computed(() => {
        const ini = (this.paginaSegura() - 1) * POR_PAGINA;
        return this.visibles().slice(ini, ini + POR_PAGINA);
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "paginados" }] : /* istanbul ignore next */ []));
    contador = computed(() => {
        const n = this.visibles().length;
        if (!n)
            return 'Sin resultados';
        const ini = (this.paginaSegura() - 1) * POR_PAGINA + 1;
        return `Mostrando ${ini}–${ini + this.paginados().length - 1} de ${n} insumos`;
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "contador" }] : /* istanbul ignore next */ []));
    buscar(q) { this.busqueda.set(q); this.pagina.set(1); }
    irA(p) { this.pagina.set(Math.min(Math.max(1, p), this.totalPaginas())); }
    static ɵfac = function InsumosListaComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InsumosListaComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InsumosListaComponent, selectors: [["app-insumos-lista"]], inputs: { insumos: [1, "insumos"], cargando: [1, "cargando"] }, outputs: { agregar: "agregar", ver: "ver", editar: "editar", eliminar: "eliminar" }, decls: 46, vars: 7, consts: [[1, "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-3", "mb-3"], ["id", "formulario-busqueda", "role", "search", 1, "input-group", "input-group-sm", "campo-busqueda", 3, "submit"], ["for", "buscar-insumo", 1, "visually-hidden"], [1, "input-group-text", "bg-white", "border-end-0"], ["aria-hidden", "true", 1, "bi", "bi-search", "text-secondary"], ["id", "buscar-insumo", "name", "busqueda", "type", "search", "placeholder", "Buscar insumo...", 1, "form-control", "border-start-0", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn", "boton-morado", "btn-sm", "px-3", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-plus-lg", "me-1"], ["aria-labelledby", "titulo-listado", 1, "card", "tarjeta-panel", "overflow-hidden"], ["id", "titulo-listado", 1, "visually-hidden"], [1, "table-responsive"], [1, "table", "tabla-insumos", "align-middle", "mb-0"], [1, "table-light"], ["scope", "col"], ["id", "tabla-insumos"], ["id", "sin-resultados", 1, "text-secondary", "text-center", "py-4", "mb-0"], [1, "card-footer", "bg-white", "d-flex", "justify-content-between", "align-items-center", "flex-wrap", "gap-3", "py-3"], ["id", "contador-insumos", 1, "text-secondary"], ["aria-label", "Paginaci\u00F3n del almac\u00E9n"], [1, "pagination", "pagination-sm", "mb-0"], [1, "page-item"], ["type", "button", "aria-label", "Anterior", 1, "page-link", 3, "click"], [1, "page-item", 3, "active"], ["type", "button", "aria-label", "Siguiente", 1, "page-link", 3, "click"], ["scope", "row"], ["title", "Lote vencido", 1, "badge", "estado-critico", "ms-1"], ["title", "Caduca en menos de 7 d\u00EDas", 1, "badge", "estado-bajo", "ms-1"], [1, "d-flex", "gap-1"], ["type", "button", 1, "btn", "btn-light", "btn-sm", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-eye"], ["aria-hidden", "true", 1, "bi", "bi-pencil"], ["aria-hidden", "true", 1, "bi", "bi-trash"], ["type", "button", 1, "page-link", 3, "click"]], template: function InsumosListaComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "form", 1);
            i0.ɵɵlistener("submit", function InsumosListaComponent_Template_form_submit_1_listener($event) { return $event.preventDefault(); });
            i0.ɵɵelementStart(2, "label", 2);
            i0.ɵɵtext(3, "Buscar insumo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "span", 3);
            i0.ɵɵelement(5, "i", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "input", 5);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function InsumosListaComponent_Template_input_ngModelChange_6_listener($event) { return ctx.buscar($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "button", 6);
            i0.ɵɵlistener("click", function InsumosListaComponent_Template_button_click_7_listener() { return ctx.agregar.emit(); });
            i0.ɵɵelement(8, "i", 7);
            i0.ɵɵtext(9, " Agregar insumo ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "section", 8)(11, "h2", 9);
            i0.ɵɵtext(12, "Lista de insumos almacenados");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "div", 10)(14, "table", 11)(15, "thead", 12)(16, "tr")(17, "th", 13);
            i0.ɵɵtext(18, "Insumo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "th", 13);
            i0.ɵɵtext(20, "Categor\u00EDa");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "th", 13);
            i0.ɵɵtext(22, "Existencia");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "th", 13);
            i0.ɵɵtext(24, "Unidad");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "th", 13);
            i0.ɵɵtext(26, "Estado");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "th", 13);
            i0.ɵɵtext(28, "Acciones");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(29, "tbody", 14);
            i0.ɵɵrepeaterCreate(30, InsumosListaComponent_For_31_Template, 22, 11, "tr", null, _forTrack0);
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(32, InsumosListaComponent_Conditional_32_Template, 2, 0, "p", 15);
            i0.ɵɵelementStart(33, "footer", 16)(34, "small", 17);
            i0.ɵɵtext(35);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "nav", 18)(37, "ul", 19)(38, "li", 20)(39, "button", 21);
            i0.ɵɵlistener("click", function InsumosListaComponent_Template_button_click_39_listener() { return ctx.irA(ctx.paginaSegura() - 1); });
            i0.ɵɵtext(40, "\u2039");
            i0.ɵɵelementEnd()();
            i0.ɵɵrepeaterCreate(41, InsumosListaComponent_For_42_Template, 3, 4, "li", 22, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementStart(43, "li", 20)(44, "button", 23);
            i0.ɵɵlistener("click", function InsumosListaComponent_Template_button_click_44_listener() { return ctx.irA(ctx.paginaSegura() + 1); });
            i0.ɵɵtext(45, "\u203A");
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngModel", ctx.busqueda());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(24);
            i0.ɵɵrepeater(ctx.paginados());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.visibles().length === 0 && !ctx.cargando() ? 32 : -1);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.contador());
            i0.ɵɵadvance(3);
            i0.ɵɵclassProp("disabled", ctx.paginaSegura() === 1);
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.paginas());
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("disabled", ctx.paginaSegura() === ctx.totalPaginas());
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.NgModel, i1.NgForm], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InsumosListaComponent, [{
        type: Component,
        args: [{ selector: 'app-insumos-lista', imports: [FormsModule], template: "            <!-- B\u00FAsqueda y acceso al registro -->\r\n            <div class=\"d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3\">\r\n                <form id=\"formulario-busqueda\"\r\n                      class=\"input-group input-group-sm campo-busqueda\"\r\n                      role=\"search\" (submit)=\"$event.preventDefault()\">\r\n                    <label for=\"buscar-insumo\" class=\"visually-hidden\">Buscar insumo</label>\r\n                    <span class=\"input-group-text bg-white border-end-0\">\r\n                        <i class=\"bi bi-search text-secondary\" aria-hidden=\"true\"></i>\r\n                    </span>\r\n                    <input id=\"buscar-insumo\" name=\"busqueda\"\r\n                           type=\"search\"\r\n                           class=\"form-control border-start-0\"\r\n                           placeholder=\"Buscar insumo...\"\r\n                           [ngModel]=\"busqueda()\" (ngModelChange)=\"buscar($event)\">\r\n                </form>\r\n\r\n                <button type=\"button\" class=\"btn boton-morado btn-sm px-3\" (click)=\"agregar.emit()\">\r\n                    <i class=\"bi bi-plus-lg me-1\" aria-hidden=\"true\"></i>\r\n                    Agregar insumo\r\n                </button>\r\n            </div>\r\n\r\n            <!-- Tabla de insumos -->\r\n            <section class=\"card tarjeta-panel overflow-hidden\" aria-labelledby=\"titulo-listado\">\r\n                <h2 id=\"titulo-listado\" class=\"visually-hidden\">Lista de insumos almacenados</h2>\r\n\r\n                <div class=\"table-responsive\">\r\n                    <table class=\"table tabla-insumos align-middle mb-0\">\r\n                        <thead class=\"table-light\">\r\n                            <tr>\r\n                                <th scope=\"col\">Insumo</th>\r\n                                <th scope=\"col\">Categor\u00EDa</th>\r\n                                <th scope=\"col\">Existencia</th>\r\n                                <th scope=\"col\">Unidad</th>\r\n                                <th scope=\"col\">Estado</th>\r\n                                <th scope=\"col\">Acciones</th>\r\n                            </tr>\r\n                        </thead>\r\n                        <tbody id=\"tabla-insumos\">\r\n                            @for (i of paginados(); track i.id) {\r\n                                <tr>\r\n                                    <th scope=\"row\">{{ i.nombre }}</th>\r\n                                    <td>{{ i.categoria }}</td>\r\n                                    <td>{{ i.existencia }}</td>\r\n                                    <td>{{ i.unidad }}</td>\r\n                                    <td>\r\n                                        <span [class]=\"'badge ' + estilosEstado[i.estado]\">{{ i.estado }}</span>\r\n                                        @if (i.caducado) { <span class=\"badge estado-critico ms-1\" title=\"Lote vencido\">Caducado</span> }\r\n                                        @else if (i.porCaducar) { <span class=\"badge estado-bajo ms-1\" title=\"Caduca en menos de 7 d\u00EDas\">Por caducar</span> }\r\n                                    </td>\r\n                                    <td>\r\n                                        <div class=\"d-flex gap-1\">\r\n                                            <button type=\"button\" class=\"btn btn-light btn-sm\"\r\n                                                    (click)=\"ver.emit(i)\"\r\n                                                    [attr.aria-label]=\"'Ver ' + i.nombre.toLowerCase()\">\r\n                                                <i class=\"bi bi-eye\" aria-hidden=\"true\"></i>\r\n                                            </button>\r\n                                            <button type=\"button\" class=\"btn btn-light btn-sm\"\r\n                                                    (click)=\"editar.emit(i)\"\r\n                                                    [attr.aria-label]=\"'Editar ' + i.nombre.toLowerCase()\">\r\n                                                <i class=\"bi bi-pencil\" aria-hidden=\"true\"></i>\r\n                                            </button>\r\n                                            <button type=\"button\" class=\"btn btn-light btn-sm\"\r\n                                                    (click)=\"eliminar.emit(i)\"\r\n                                                    [attr.aria-label]=\"'Eliminar ' + i.nombre.toLowerCase()\">\r\n                                                <i class=\"bi bi-trash\" aria-hidden=\"true\"></i>\r\n                                            </button>\r\n                                        </div>\r\n                                    </td>\r\n                                </tr>\r\n                            }\r\n                        </tbody>\r\n                    </table>\r\n                </div>\r\n\r\n                @if (visibles().length === 0 && !cargando()) {\r\n                    <p id=\"sin-resultados\" class=\"text-secondary text-center py-4 mb-0\">No se encontraron insumos.</p>\r\n                }\r\n\r\n                <footer class=\"card-footer bg-white d-flex justify-content-between align-items-center flex-wrap gap-3 py-3\">\r\n                    <small id=\"contador-insumos\" class=\"text-secondary\">{{ contador() }}</small>\r\n\r\n                    <nav aria-label=\"Paginaci\u00F3n del almac\u00E9n\">\r\n                        <ul class=\"pagination pagination-sm mb-0\">\r\n                            <li class=\"page-item\" [class.disabled]=\"paginaSegura() === 1\">\r\n                                <button type=\"button\" class=\"page-link\" (click)=\"irA(paginaSegura() - 1)\" aria-label=\"Anterior\">\u2039</button>\r\n                            </li>\r\n                            @for (p of paginas(); track p) {\r\n                                <li class=\"page-item\" [class.active]=\"p === paginaSegura()\" [attr.aria-current]=\"p === paginaSegura() ? 'page' : null\">\r\n                                    <button type=\"button\" class=\"page-link\" (click)=\"irA(p)\">{{ p }}</button>\r\n                                </li>\r\n                            }\r\n                            <li class=\"page-item\" [class.disabled]=\"paginaSegura() === totalPaginas()\">\r\n                                <button type=\"button\" class=\"page-link\" (click)=\"irA(paginaSegura() + 1)\" aria-label=\"Siguiente\">\u203A</button>\r\n                            </li>\r\n                        </ul>\r\n                    </nav>\r\n                </footer>\r\n            </section>\r\n" }]
    }], null, { insumos: [{ type: i0.Input, args: [{ isSignal: true, alias: "insumos", required: true }] }], cargando: [{ type: i0.Input, args: [{ isSignal: true, alias: "cargando", required: false }] }], agregar: [{ type: i0.Output, args: ["agregar"] }], ver: [{ type: i0.Output, args: ["ver"] }], editar: [{ type: i0.Output, args: ["editar"] }], eliminar: [{ type: i0.Output, args: ["eliminar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InsumosListaComponent, { className: "InsumosListaComponent", filePath: "src/app/pages/almacen/components/insumos-lista.component.ts", lineNumber: 15 }); })();
