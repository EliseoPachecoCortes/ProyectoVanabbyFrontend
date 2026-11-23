import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
function InsumoFormComponent_For_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 19);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r1);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(c_r1);
} }
function InsumoFormComponent_For_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 26);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const u_r2 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", u_r2.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", u_r2.descripcion, " (", u_r2.simbolo, ")");
} }
function InsumoFormComponent_Conditional_66_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.error());
} }
/** Formulario compartido de alta/edición. Se crea al abrirse, así que su estado siempre parte limpio. */
export class InsumoFormComponent {
    /** null = alta; con valor = edición. */
    insumo = input(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "insumo" }] : /* istanbul ignore next */ []));
    unidades = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "unidades" }] : /* istanbul ignore next */ []));
    categorias = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "categorias" }] : /* istanbul ignore next */ []));
    guardando = input(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "guardando" }] : /* istanbul ignore next */ []));
    guardado = output();
    cancelar = output();
    editando = computed(() => !!this.insumo(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editando" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    f = { nombre: '', categoria: '', unidadId: null, cantidad: null, minimo: null, costo: null, caducidad: '' };
    ngOnInit() {
        const i = this.insumo();
        if (i)
            this.f = { nombre: i.nombre, categoria: i.categoria, unidadId: i.unidadId, cantidad: i.existencia, minimo: i.minimo, costo: i.costo, caducidad: i.caducidad ?? '' };
    }
    guardar() {
        const f = this.f;
        if (!f.nombre.trim())
            return this.error.set('El nombre es obligatorio.');
        if (!f.categoria)
            return this.error.set('Selecciona una categoría.');
        if (f.unidadId == null)
            return this.error.set('Selecciona la unidad de medida.');
        if (f.cantidad == null || f.cantidad < 0)
            return this.error.set('La cantidad debe ser 0 o mayor.');
        if (f.minimo == null || f.minimo < 0)
            return this.error.set('El stock mínimo debe ser 0 o mayor.');
        this.error.set('');
        this.guardado.emit({ ...f });
    }
    static ɵfac = function InsumoFormComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InsumoFormComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InsumoFormComponent, selectors: [["app-insumo-form"]], inputs: { insumo: [1, "insumo"], unidades: [1, "unidades"], categorias: [1, "categorias"], guardando: [1, "guardando"] }, outputs: { guardado: "guardado", cancelar: "cancelar" }, decls: 72, vars: 15, consts: [["id", "vista-formulario", "aria-labelledby", "titulo-formulario", 1, "vista-almacen"], [1, "mb-4"], ["type", "button", 1, "btn", "btn-link", "boton-volver", "p-0", "mb-2", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-arrow-left"], ["id", "titulo-formulario", 1, "fs-4", "fw-bold", "mb-1"], ["id", "descripcion-formulario", 1, "small", "text-secondary", "mb-0"], ["id", "formulario-insumo", 1, "card", "tarjeta-panel", "formulario-contenedor", "mx-auto", 3, "ngSubmit"], [1, "card-header", "bg-white", "p-4"], ["id", "titulo-datos", 1, "fs-6", "fw-bold", "mb-1"], [1, "small", "text-secondary", "mb-0"], [1, "card-body", "p-4"], [1, "row", "g-3"], [1, "col-sm-6"], ["for", "insumo-nombre", 1, "form-label"], [1, "texto-morado"], ["id", "insumo-nombre", "name", "nombre", "type", "text", "placeholder", "Ej. Harina de trigo", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["for", "insumo-categoria", 1, "form-label"], ["id", "insumo-categoria", "name", "categoria", "required", "", 1, "form-select", 3, "ngModelChange", "ngModel"], ["value", "", "disabled", ""], [3, "value"], ["for", "insumo-cantidad", 1, "form-label"], ["id", "etiqueta-cantidad"], ["id", "insumo-cantidad", "name", "cantidad", "type", "number", "min", "0", "step", "0.01", "placeholder", "0", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["for", "insumo-unidad", 1, "form-label"], ["id", "insumo-unidad", "name", "unidad", "required", "", 1, "form-select", 3, "ngModelChange", "ngModel"], ["disabled", "", 3, "ngValue"], [3, "ngValue"], ["for", "insumo-minimo", 1, "form-label"], ["id", "insumo-minimo", "name", "minimo", "type", "number", "min", "0", "step", "0.01", "placeholder", "0", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["for", "insumo-costo", 1, "form-label"], ["id", "insumo-costo", "name", "costo", "type", "number", "min", "0", "step", "0.01", "placeholder", "0.00", 1, "form-control", 3, "ngModelChange", "ngModel"], ["for", "insumo-caducidad", 1, "form-label"], [1, "text-secondary", "fw-normal"], ["id", "insumo-caducidad", "name", "caducidad", "type", "date", 1, "form-control", 3, "ngModelChange", "ngModel"], ["role", "alert", 1, "text-danger", "small", "px-4", "mb-2"], [1, "card-footer", "bg-white", "d-flex", "justify-content-end", "gap-2", "p-3"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], ["id", "guardar-insumo", "type", "submit", 1, "btn", "boton-morado", 3, "disabled"]], template: function InsumoFormComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "header", 1)(2, "button", 2);
            i0.ɵɵlistener("click", function InsumoFormComponent_Template_button_click_2_listener() { return ctx.cancelar.emit(); });
            i0.ɵɵelement(3, "i", 3);
            i0.ɵɵtext(4, " Volver a almac\u00E9n ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h1", 4);
            i0.ɵɵtext(6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p", 5);
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "form", 6);
            i0.ɵɵlistener("ngSubmit", function InsumoFormComponent_Template_form_ngSubmit_9_listener() { return ctx.guardar(); });
            i0.ɵɵelementStart(10, "header", 7)(11, "h2", 8);
            i0.ɵɵtext(12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "p", 9);
            i0.ɵɵtext(14, "Los campos marcados con * son obligatorios.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "div", 10)(16, "div", 11)(17, "div", 12)(18, "label", 13);
            i0.ɵɵtext(19, " Nombre del insumo ");
            i0.ɵɵelementStart(20, "span", 14);
            i0.ɵɵtext(21, "*");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(22, "input", 15);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function InsumoFormComponent_Template_input_ngModelChange_22_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.nombre, $event) || (ctx.f.nombre = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(23, "div", 12)(24, "label", 16);
            i0.ɵɵtext(25, " Categor\u00EDa ");
            i0.ɵɵelementStart(26, "span", 14);
            i0.ɵɵtext(27, "*");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(28, "select", 17);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function InsumoFormComponent_Template_select_ngModelChange_28_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.categoria, $event) || (ctx.f.categoria = $event); return $event; });
            i0.ɵɵelementStart(29, "option", 18);
            i0.ɵɵtext(30, "Seleccionar categor\u00EDa");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(31, InsumoFormComponent_For_32_Template, 2, 2, "option", 19, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "div", 12)(34, "label", 20)(35, "span", 21);
            i0.ɵɵtext(36);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "span", 14);
            i0.ɵɵtext(38, "*");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "input", 22);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function InsumoFormComponent_Template_input_ngModelChange_39_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.cantidad, $event) || (ctx.f.cantidad = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(40, "div", 12)(41, "label", 23);
            i0.ɵɵtext(42, " Unidad de medida ");
            i0.ɵɵelementStart(43, "span", 14);
            i0.ɵɵtext(44, "*");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(45, "select", 24);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function InsumoFormComponent_Template_select_ngModelChange_45_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.unidadId, $event) || (ctx.f.unidadId = $event); return $event; });
            i0.ɵɵelementStart(46, "option", 25);
            i0.ɵɵtext(47, "Seleccionar unidad");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(48, InsumoFormComponent_For_49_Template, 2, 3, "option", 26, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(50, "div", 12)(51, "label", 27);
            i0.ɵɵtext(52, " Stock m\u00EDnimo ");
            i0.ɵɵelementStart(53, "span", 14);
            i0.ɵɵtext(54, "*");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(55, "input", 28);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function InsumoFormComponent_Template_input_ngModelChange_55_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.minimo, $event) || (ctx.f.minimo = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(56, "div", 12)(57, "label", 29);
            i0.ɵɵtext(58, "Costo por unidad (MXN)");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(59, "input", 30);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function InsumoFormComponent_Template_input_ngModelChange_59_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.costo, $event) || (ctx.f.costo = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(60, "div", 12)(61, "label", 31);
            i0.ɵɵtext(62, " Fecha de caducidad ");
            i0.ɵɵelementStart(63, "span", 32);
            i0.ɵɵtext(64, "(opcional)");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(65, "input", 33);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function InsumoFormComponent_Template_input_ngModelChange_65_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.caducidad, $event) || (ctx.f.caducidad = $event); return $event; });
            i0.ɵɵelementEnd()()()();
            i0.ɵɵconditionalCreate(66, InsumoFormComponent_Conditional_66_Template, 2, 1, "p", 34);
            i0.ɵɵelementStart(67, "footer", 35)(68, "button", 36);
            i0.ɵɵlistener("click", function InsumoFormComponent_Template_button_click_68_listener() { return ctx.cancelar.emit(); });
            i0.ɵɵtext(69, "Cancelar");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(70, "button", 37);
            i0.ɵɵtext(71);
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.editando() ? "Editar insumo" : "Agregar insumo");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.editando() ? "Modificar la informaci\u00F3n del insumo." : "Registrar un nuevo insumo en el almac\u00E9n.", " ");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1(" ", ctx.editando() ? "Actualizar informaci\u00F3n" : "Informaci\u00F3n del insumo", " ");
            i0.ɵɵadvance(10);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.nombre);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(6);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.categoria);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.categorias());
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.editando() ? "Cantidad disponible" : "Cantidad inicial");
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.cantidad);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(6);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.unidadId);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngValue", null);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.unidades());
            i0.ɵɵadvance(7);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.minimo);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.costo);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(6);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.caducidad);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 66 : -1);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("disabled", ctx.guardando());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.editando() ? "Guardar cambios" : "Guardar insumo", " ");
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinValidator, i1.NgModel, i1.NgForm], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InsumoFormComponent, [{
        type: Component,
        args: [{ selector: 'app-insumo-form', imports: [FormsModule], template: "        <section id=\"vista-formulario\" class=\"vista-almacen\" aria-labelledby=\"titulo-formulario\">\r\n\r\n            <header class=\"mb-4\">\r\n                <button type=\"button\" class=\"btn btn-link boton-volver p-0 mb-2\" (click)=\"cancelar.emit()\">\r\n                    <i class=\"bi bi-arrow-left\" aria-hidden=\"true\"></i>\r\n                    Volver a almac\u00E9n\r\n                </button>\r\n                <h1 id=\"titulo-formulario\" class=\"fs-4 fw-bold mb-1\">{{ editando() ? 'Editar insumo' : 'Agregar insumo' }}</h1>\r\n                <p id=\"descripcion-formulario\" class=\"small text-secondary mb-0\">\r\n                    {{ editando() ? 'Modificar la informaci\u00F3n del insumo.' : 'Registrar un nuevo insumo en el almac\u00E9n.' }}\r\n                </p>\r\n            </header>\r\n\r\n            <form id=\"formulario-insumo\" class=\"card tarjeta-panel formulario-contenedor mx-auto\" (ngSubmit)=\"guardar()\">\r\n\r\n                <header class=\"card-header bg-white p-4\">\r\n                    <h2 id=\"titulo-datos\" class=\"fs-6 fw-bold mb-1\">\r\n                        {{ editando() ? 'Actualizar informaci\u00F3n' : 'Informaci\u00F3n del insumo' }}\r\n                    </h2>\r\n                    <p class=\"small text-secondary mb-0\">Los campos marcados con * son obligatorios.</p>\r\n                </header>\r\n\r\n                <div class=\"card-body p-4\">\r\n                    <div class=\"row g-3\">\r\n\r\n                        <!-- Nombre -->\r\n                        <div class=\"col-sm-6\">\r\n                            <label for=\"insumo-nombre\" class=\"form-label\">\r\n                                Nombre del insumo <span class=\"texto-morado\">*</span>\r\n                            </label>\r\n                            <input id=\"insumo-nombre\" name=\"nombre\" type=\"text\" class=\"form-control\"\r\n                                   placeholder=\"Ej. Harina de trigo\" required [(ngModel)]=\"f.nombre\">\r\n                        </div>\r\n\r\n                        <!-- Categor\u00EDa -->\r\n                        <div class=\"col-sm-6\">\r\n                            <label for=\"insumo-categoria\" class=\"form-label\">\r\n                                Categor\u00EDa <span class=\"texto-morado\">*</span>\r\n                            </label>\r\n                            <select id=\"insumo-categoria\" name=\"categoria\" class=\"form-select\" required [(ngModel)]=\"f.categoria\">\r\n                                <option value=\"\" disabled>Seleccionar categor\u00EDa</option>\r\n                                @for (c of categorias(); track c) {\r\n                                    <option [value]=\"c\">{{ c }}</option>\r\n                                }\r\n                            </select>\r\n                        </div>\r\n\r\n                        <!-- Cantidad -->\r\n                        <div class=\"col-sm-6\">\r\n                            <label for=\"insumo-cantidad\" class=\"form-label\">\r\n                                <span id=\"etiqueta-cantidad\">{{ editando() ? 'Cantidad disponible' : 'Cantidad inicial' }}</span>\r\n                                <span class=\"texto-morado\">*</span>\r\n                            </label>\r\n                            <input id=\"insumo-cantidad\" name=\"cantidad\" type=\"number\" class=\"form-control\"\r\n                                   min=\"0\" step=\"0.01\" placeholder=\"0\" required [(ngModel)]=\"f.cantidad\">\r\n                        </div>\r\n\r\n                        <!-- Unidad -->\r\n                        <div class=\"col-sm-6\">\r\n                            <label for=\"insumo-unidad\" class=\"form-label\">\r\n                                Unidad de medida <span class=\"texto-morado\">*</span>\r\n                            </label>\r\n                            <select id=\"insumo-unidad\" name=\"unidad\" class=\"form-select\" required [(ngModel)]=\"f.unidadId\">\r\n                                <option [ngValue]=\"null\" disabled>Seleccionar unidad</option>\r\n                                @for (u of unidades(); track u.id) {\r\n                                    <option [ngValue]=\"u.id\">{{ u.descripcion }} ({{ u.simbolo }})</option>\r\n                                }\r\n                            </select>\r\n                        </div>\r\n\r\n                        <!-- Stock m\u00EDnimo -->\r\n                        <div class=\"col-sm-6\">\r\n                            <label for=\"insumo-minimo\" class=\"form-label\">\r\n                                Stock m\u00EDnimo <span class=\"texto-morado\">*</span>\r\n                            </label>\r\n                            <input id=\"insumo-minimo\" name=\"minimo\" type=\"number\" class=\"form-control\"\r\n                                   min=\"0\" step=\"0.01\" placeholder=\"0\" required [(ngModel)]=\"f.minimo\">\r\n                        </div>\r\n\r\n                        <!-- Costo -->\r\n                        <div class=\"col-sm-6\">\r\n                            <label for=\"insumo-costo\" class=\"form-label\">Costo por unidad (MXN)</label>\r\n                            <input id=\"insumo-costo\" name=\"costo\" type=\"number\" class=\"form-control\"\r\n                                   min=\"0\" step=\"0.01\" placeholder=\"0.00\" [(ngModel)]=\"f.costo\">\r\n                        </div>\r\n\r\n                        <!-- Caducidad -->\r\n                        <div class=\"col-sm-6\">\r\n                            <label for=\"insumo-caducidad\" class=\"form-label\">\r\n                                Fecha de caducidad\r\n                                <span class=\"text-secondary fw-normal\">(opcional)</span>\r\n                            </label>\r\n                            <input id=\"insumo-caducidad\" name=\"caducidad\" type=\"date\" class=\"form-control\" [(ngModel)]=\"f.caducidad\">\r\n                        </div>\r\n\r\n                    </div>\r\n                </div>\r\n\r\n                @if (error()) { <p class=\"text-danger small px-4 mb-2\" role=\"alert\">{{ error() }}</p> }\r\n                <footer class=\"card-footer bg-white d-flex justify-content-end gap-2 p-3\">\r\n                    <button type=\"button\" class=\"btn btn-outline-secondary\" (click)=\"cancelar.emit()\">Cancelar</button>\r\n                    <button id=\"guardar-insumo\" type=\"submit\" class=\"btn boton-morado\" [disabled]=\"guardando()\">\r\n                        {{ editando() ? 'Guardar cambios' : 'Guardar insumo' }}\r\n                    </button>\r\n                </footer>\r\n            </form>\r\n        </section>\r\n" }]
    }], null, { insumo: [{ type: i0.Input, args: [{ isSignal: true, alias: "insumo", required: false }] }], unidades: [{ type: i0.Input, args: [{ isSignal: true, alias: "unidades", required: true }] }], categorias: [{ type: i0.Input, args: [{ isSignal: true, alias: "categorias", required: true }] }], guardando: [{ type: i0.Input, args: [{ isSignal: true, alias: "guardando", required: false }] }], guardado: [{ type: i0.Output, args: ["guardado"] }], cancelar: [{ type: i0.Output, args: ["cancelar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InsumoFormComponent, { className: "InsumoFormComponent", filePath: "src/app/pages/almacen/components/insumo-form.component.ts", lineNumber: 11 }); })();
