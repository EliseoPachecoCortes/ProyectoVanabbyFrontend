import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const VACIO = () => ({
    nombre: '', contacto: '', telefono: '', correo: '', notas: '', calle: '', numExt: '', numInt: '', colonia: '', municipio: '', estado: '', cp: '',
});
export class ProveedorFormModalComponent {
    /** null = alta; con valor = edición. */
    proveedor = input(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "proveedor" }] : /* istanbul ignore next */ []));
    guardado = output();
    cerrar = output();
    f = VACIO();
    errores = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errores" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        const { id, ...resto } = this.proveedor() ?? { id: 0, ...VACIO() };
        void id;
        this.f = { ...resto };
    }
    guardar() {
        const f = this.f;
        const err = {};
        if (!f.nombre.trim())
            err['nombre'] = 'El nombre es obligatorio.';
        if (!/^\d{10}$/.test(f.telefono.replace(/\s/g, '')))
            err['telefono'] = 'Ingresa 10 dígitos.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.correo))
            err['correo'] = 'Correo no válido.';
        this.errores.set(err);
        if (Object.keys(err).length)
            return;
        this.guardado.emit({
            ...f, nombre: f.nombre.trim(), telefono: f.telefono.replace(/\s/g, ''), correo: f.correo.trim(), contacto: f.contacto.trim(),
            notas: f.notas.trim(), calle: f.calle.trim(), numExt: f.numExt.trim(), numInt: f.numInt.trim(), colonia: f.colonia.trim(),
            municipio: f.municipio.trim(), estado: f.estado.trim(), cp: f.cp.trim(),
        });
    }
    static ɵfac = function ProveedorFormModalComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ProveedorFormModalComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ProveedorFormModalComponent, selectors: [["app-proveedor-form-modal"]], inputs: { proveedor: [1, "proveedor"] }, outputs: { guardado: "guardado", cerrar: "cerrar" }, decls: 47, vars: 16, consts: [[3, "cerrar"], ["id", "formProveedor", "novalidate", "", 1, "modal", 3, "ngSubmit"], [1, "modal__head"], ["id", "tituloProveedor"], ["type", "button", 3, "click"], [1, "modal__body"], [1, "form-grid"], [1, "field"], ["name", "nombre", "placeholder", "Nombre", "required", "", 3, "ngModelChange", "ngModel"], [1, "error"], ["name", "telefono", "placeholder", "Tel\u00E9fono", "inputmode", "numeric", 3, "ngModelChange", "ngModel"], ["name", "correo", "type", "email", "placeholder", "Correo", 3, "ngModelChange", "ngModel"], ["name", "colonia", "placeholder", "Colonia", 3, "ngModelChange", "ngModel"], ["name", "calle", "placeholder", "Calle", 3, "ngModelChange", "ngModel"], ["name", "cp", "placeholder", "C\u00F3digo Postal", "maxlength", "5", 3, "ngModelChange", "ngModel"], ["name", "numExt", "placeholder", "N\u00FAmero Exterior", 3, "ngModelChange", "ngModel"], ["name", "municipio", "placeholder", "Municipio", 3, "ngModelChange", "ngModel"], ["name", "numInt", "placeholder", "N\u00FAmero Interior", 3, "ngModelChange", "ngModel"], ["name", "estado", "placeholder", "Estado", 3, "ngModelChange", "ngModel"], [1, "center", "sub"], ["name", "contacto", "placeholder", "Nombre de contacto (opcional)", 3, "ngModelChange", "ngModel"], ["name", "notas", "rows", "3", "placeholder", "Notas (insumos que surte, horarios, condiciones...)", 3, "ngModelChange", "ngModel"], [1, "modal__foot"], ["type", "button", 1, "btn", "btn-salmon", 3, "click"], ["type", "submit", 1, "btn", "btn-green"], ["aria-hidden", "true", 1, "bi", "bi-check-lg"]], template: function ProveedorFormModalComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "vb-modal", 0);
            i0.ɵɵlistener("cerrar", function ProveedorFormModalComponent_Template_vb_modal_cerrar_0_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵelementStart(1, "form", 1);
            i0.ɵɵlistener("ngSubmit", function ProveedorFormModalComponent_Template_form_ngSubmit_1_listener() { return ctx.guardar(); });
            i0.ɵɵelementStart(2, "div", 2)(3, "span", 3);
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 4);
            i0.ɵɵlistener("click", function ProveedorFormModalComponent_Template_button_click_5_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(6, "\u00D7");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 5)(8, "div", 6)(9, "div", 7)(10, "input", 8);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_10_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.nombre, $event) || (ctx.f.nombre = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "span", 9);
            i0.ɵɵtext(12);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(13, "div", 7)(14, "input", 10);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_14_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.telefono, $event) || (ctx.f.telefono = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "span", 9);
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "div", 7)(18, "input", 11);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_18_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.correo, $event) || (ctx.f.correo = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "span", 9);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(21, "div", 7)(22, "input", 12);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_22_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.colonia, $event) || (ctx.f.colonia = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(23, "div", 7)(24, "input", 13);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_24_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.calle, $event) || (ctx.f.calle = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(25, "div", 7)(26, "input", 14);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_26_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.cp, $event) || (ctx.f.cp = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(27, "div", 7)(28, "input", 15);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_28_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.numExt, $event) || (ctx.f.numExt = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(29, "div", 7)(30, "input", 16);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_30_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.municipio, $event) || (ctx.f.municipio = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(31, "div", 7)(32, "input", 17);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_32_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.numInt, $event) || (ctx.f.numInt = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "div", 7)(34, "input", 18);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_34_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.estado, $event) || (ctx.f.estado = $event); return $event; });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(35, "h3", 19);
            i0.ɵɵtext(36, "Contacto y notas");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "div", 7)(38, "input", 20);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_input_ngModelChange_38_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.contacto, $event) || (ctx.f.contacto = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "div", 7)(40, "textarea", 21);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function ProveedorFormModalComponent_Template_textarea_ngModelChange_40_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.f.notas, $event) || (ctx.f.notas = $event); return $event; });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(41, "div", 22)(42, "button", 23);
            i0.ɵɵlistener("click", function ProveedorFormModalComponent_Template_button_click_42_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(43, "Cancelar");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(44, "button", 24);
            i0.ɵɵtext(45, "Guardar ");
            i0.ɵɵelement(46, "i", 25);
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.proveedor() ? "Editar Proveedor" : "Agregar Nuevo Proveedor");
            i0.ɵɵadvance(6);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.nombre);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.errores()["nombre"]);
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.telefono);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.errores()["telefono"]);
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.correo);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.errores()["correo"]);
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.colonia);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.calle);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.cp);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.numExt);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.municipio);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.numInt);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.estado);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.contacto);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.f.notas);
            i0.ɵɵcontrol();
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MaxLengthValidator, i1.NgModel, i1.NgForm, VbModalComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ProveedorFormModalComponent, [{
        type: Component,
        args: [{ selector: 'app-proveedor-form-modal', standalone: true, imports: [FormsModule, VbModalComponent], template: "<vb-modal (cerrar)=\"cerrar.emit()\">\r\n  <form class=\"modal\" id=\"formProveedor\" novalidate (ngSubmit)=\"guardar()\">\r\n    <div class=\"modal__head\"><span id=\"tituloProveedor\">{{ proveedor() ? 'Editar Proveedor' : 'Agregar Nuevo Proveedor' }}</span><button type=\"button\" (click)=\"cerrar.emit()\">\u00D7</button></div>\r\n    <div class=\"modal__body\">\r\n      <div class=\"form-grid\">\r\n        <div class=\"field\"><input name=\"nombre\" placeholder=\"Nombre\" required [(ngModel)]=\"f.nombre\"><span class=\"error\">{{ errores()['nombre'] }}</span></div>\r\n        <div class=\"field\"><input name=\"telefono\" placeholder=\"Tel\u00E9fono\" inputmode=\"numeric\" [(ngModel)]=\"f.telefono\"><span class=\"error\">{{ errores()['telefono'] }}</span></div>\r\n        <div class=\"field\"><input name=\"correo\" type=\"email\" placeholder=\"Correo\" [(ngModel)]=\"f.correo\"><span class=\"error\">{{ errores()['correo'] }}</span></div>\r\n        <div class=\"field\"><input name=\"colonia\" placeholder=\"Colonia\" [(ngModel)]=\"f.colonia\"></div>\r\n        <div class=\"field\"><input name=\"calle\" placeholder=\"Calle\" [(ngModel)]=\"f.calle\"></div>\r\n        <div class=\"field\"><input name=\"cp\" placeholder=\"C\u00F3digo Postal\" maxlength=\"5\" [(ngModel)]=\"f.cp\"></div>\r\n        <div class=\"field\"><input name=\"numExt\" placeholder=\"N\u00FAmero Exterior\" [(ngModel)]=\"f.numExt\"></div>\r\n        <div class=\"field\"><input name=\"municipio\" placeholder=\"Municipio\" [(ngModel)]=\"f.municipio\"></div>\r\n        <div class=\"field\"><input name=\"numInt\" placeholder=\"N\u00FAmero Interior\" [(ngModel)]=\"f.numInt\"></div>\r\n        <div class=\"field\"><input name=\"estado\" placeholder=\"Estado\" [(ngModel)]=\"f.estado\"></div>\r\n      </div>\r\n      <h3 class=\"center sub\">Contacto y notas</h3>\r\n      <div class=\"field\"><input name=\"contacto\" placeholder=\"Nombre de contacto (opcional)\" [(ngModel)]=\"f.contacto\"></div>\r\n      <div class=\"field\"><textarea name=\"notas\" rows=\"3\" placeholder=\"Notas (insumos que surte, horarios, condiciones...)\" [(ngModel)]=\"f.notas\"></textarea></div>\r\n    </div>\r\n    <div class=\"modal__foot\">\r\n      <button type=\"button\" class=\"btn btn-salmon\" (click)=\"cerrar.emit()\">Cancelar</button>\r\n      <button type=\"submit\" class=\"btn btn-green\">Guardar <i class=\"bi bi-check-lg\" aria-hidden=\"true\"></i></button>\r\n    </div>\r\n  </form>\r\n</vb-modal>\r\n" }]
    }], null, { proveedor: [{ type: i0.Input, args: [{ isSignal: true, alias: "proveedor", required: false }] }], guardado: [{ type: i0.Output, args: ["guardado"] }], cerrar: [{ type: i0.Output, args: ["cerrar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ProveedorFormModalComponent, { className: "ProveedorFormModalComponent", filePath: "src/app/pages/compras/components/proveedor-form-modal.component.ts", lineNumber: 16 }); })();
