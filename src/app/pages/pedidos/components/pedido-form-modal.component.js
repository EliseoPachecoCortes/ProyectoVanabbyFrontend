import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MonedaPipe } from '../../../core/fecha-actual.pipe';
import { aISO } from '../../../core/utils/fechas';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';
import { COSTO_ENVIO } from '../pedidos.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.id;
function PedidoFormModalComponent_For_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 14);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", "" + c_r1.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(c_r1.nombre);
} }
function PedidoFormModalComponent_For_72_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const x_r2 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(x_r2);
} }
function PedidoFormModalComponent_For_80_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 37);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "moneda");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const p_r3 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", p_r3.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", p_r3.nombre, " \u2014 ", i0.ɵɵpipeBind1(2, 3, p_r3.precio));
} }
function PedidoFormModalComponent_For_88_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "li")(1, "span", 48);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 49);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "moneda");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 50);
    i0.ɵɵlistener("click", function PedidoFormModalComponent_For_88_Template_button_click_8_listener() { const $index_r5 = i0.ɵɵrestoreView(_r4).$index; const ctx_r5 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r5.quitar($index_r5)); });
    i0.ɵɵelement(9, "i", 51);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const i_r7 = ctx.$implicit;
    const $index_r5 = ctx.$index;
    const ctx_r5 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate($index_r5 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r5.producto(i_r7.productoId)?.nombre, " \u00D7 ", i_r7.cantidad);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 4, i_r7.precio * i_r7.cantidad));
} }
const CLIENTE_VACIO = { id: 0, nombre: '', telefono: '', direccionId: null, calle: '', numExt: '', numInt: '', colonia: '', municipio: '', estado: '', cp: '' };
/** Alta y edición de pedido. Se crea al abrirse, por lo que el formulario siempre parte limpio. */
export class PedidoFormModalComponent {
    /** null = alta; con valor = edición. */
    pedido = input(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pedido" }] : /* istanbul ignore next */ []));
    clientes = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "clientes" }] : /* istanbul ignore next */ []));
    productos = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "productos" }] : /* istanbul ignore next */ []));
    prioridades = input.required(/* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "prioridades" }] : /* istanbul ignore next */ []));
    guardado = output();
    cerrar = output();
    buscar = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "buscar" }] : /* istanbul ignore next */ []));
    clienteSel = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "clienteSel" }] : /* istanbul ignore next */ []));
    modalidad = '';
    modalidadSig = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "modalidadSig" }] : /* istanbul ignore next */ []));
    fecha = '';
    hora = '';
    prioridad = 'Normal';
    prodSel = 0;
    cantidad = 1;
    borrador = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "borrador" }] : /* istanbul ignore next */ []));
    errores = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errores" }] : /* istanbul ignore next */ []));
    fechaMin = '';
    clientesFiltrados = computed(() => this.clientes().filter((c) => c.nombre.toLowerCase().includes(this.buscar().toLowerCase())), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "clientesFiltrados" }] : /* istanbul ignore next */ []));
    clienteActual = computed(() => this.clientes().find((c) => c.id === Number(this.clienteSel())) ?? CLIENTE_VACIO, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "clienteActual" }] : /* istanbul ignore next */ []));
    subtotalBorrador = computed(() => this.borrador().reduce((s, i) => s + i.precio * i.cantidad, 0), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "subtotalBorrador" }] : /* istanbul ignore next */ []));
    envioBorrador = computed(() => (this.modalidadSig() === 'A domicilio' ? COSTO_ENVIO : 0), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "envioBorrador" }] : /* istanbul ignore next */ []));
    totalBorrador = computed(() => this.subtotalBorrador() + this.envioBorrador(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "totalBorrador" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        const p = this.pedido();
        this.clienteSel.set(p ? String(p.clienteId) : '');
        this.modalidad = p?.modalidad ?? '';
        this.modalidadSig.set(this.modalidad);
        this.fecha = p?.fecha ?? '';
        this.hora = p?.hora ?? '';
        this.prioridad = p?.prioridad ?? (this.prioridades().includes('Normal') ? 'Normal' : this.prioridades()[0] ?? '');
        this.prodSel = this.productos()[0]?.id ?? 0;
        this.borrador.set(p ? p.items.map((i) => ({ ...i })) : []);
        this.fechaMin = p ? '' : aISO(new Date());
    }
    producto(id) { return this.productos().find((p) => p.id === id); }
    agregarProducto() {
        const prod = this.producto(Number(this.prodSel));
        if (!prod)
            return;
        const cantidad = Math.max(1, parseInt(String(this.cantidad), 10) || 1);
        const lista = this.borrador().map((i) => ({ ...i }));
        const ex = lista.find((i) => i.productoId === prod.id);
        if (ex)
            ex.cantidad += cantidad;
        else
            lista.push({ productoId: prod.id, cantidad, precio: prod.precio });
        this.borrador.set(lista);
        this.cantidad = 1;
        this.errores.update((e) => ({ ...e, items: '' }));
    }
    quitar(idx) { this.borrador.update((l) => l.filter((_, i) => i !== idx)); }
    guardar() {
        const err = {};
        if (!this.clienteSel())
            err['cliente'] = 'Selecciona un cliente.';
        if (!this.modalidad)
            err['modalidad'] = 'Elige la modalidad.';
        if (!this.fecha)
            err['fecha'] = 'Indica la fecha.';
        if (!this.hora)
            err['hora'] = 'Indica la hora.';
        if (!this.borrador().length)
            err['items'] = 'Agrega al menos un producto.';
        if (this.modalidad === 'A domicilio' && this.clienteSel() && this.clienteActual().direccionId == null)
            err['cliente'] = 'El cliente no tiene dirección registrada para envío.';
        this.errores.set(err);
        if (Object.keys(err).length)
            return;
        this.guardado.emit({
            clienteId: Number(this.clienteSel()), fecha: this.fecha, hora: this.hora, modalidad: this.modalidad,
            prioridad: this.prioridad, items: this.borrador().map((i) => ({ ...i })),
        });
    }
    static ɵfac = function PedidoFormModalComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PedidoFormModalComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PedidoFormModalComponent, selectors: [["app-pedido-form-modal"]], inputs: { pedido: [1, "pedido"], clientes: [1, "clientes"], productos: [1, "productos"], prioridades: [1, "prioridades"] }, outputs: { guardado: "guardado", cerrar: "cerrar" }, decls: 110, vars: 30, consts: [[3, "cerrar"], ["id", "formPedido", "novalidate", "", 1, "modal", "modal--lg", 3, "ngSubmit"], [1, "modal__head"], ["id", "tituloRegistro", 2, "margin", "auto"], ["type", "button", 3, "click"], [1, "modal__body"], [1, "sec"], [1, "form-grid"], [1, "field", "buscador-wrap"], ["aria-hidden", "true", 1, "bi", "bi-search"], ["type", "search", "name", "buscarCliente", "placeholder", "Buscar cliente...", 3, "ngModelChange", "ngModel"], [1, "field"], ["name", "cliente", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], [1, "error"], [1, "muted", "small"], ["aria-hidden", "true", 1, "bi", "bi-lock"], ["placeholder", "Nombre completo", "readonly", "", 3, "value"], ["placeholder", "Tel\u00E9fono", "readonly", "", 3, "value"], ["placeholder", "Colonia", "readonly", "", 3, "value"], ["placeholder", "Calle", "readonly", "", 3, "value"], ["placeholder", "N\u00FAm. exterior", "readonly", "", 3, "value"], ["placeholder", "N\u00FAm. interior", "readonly", "", 3, "value"], ["placeholder", "Municipio", "readonly", "", 3, "value"], ["placeholder", "Estado", "readonly", "", 3, "value"], ["placeholder", "C\u00F3digo postal", "readonly", "", 3, "value"], [1, "entrega"], ["name", "modalidad", 3, "ngModelChange", "ngModel"], [1, "field", "icono-campo"], ["type", "date", "name", "fecha", 3, "ngModelChange", "ngModel", "min"], ["aria-hidden", "true", 1, "bi", "bi-calendar3"], ["type", "time", "name", "hora", 3, "ngModelChange", "ngModel"], ["aria-hidden", "true", 1, "bi", "bi-clock"], ["name", "prioridad", 3, "ngModelChange", "ngModel"], [1, "agregar-prod"], ["name", "prodSel", 3, "ngModelChange", "ngModel"], [3, "ngValue"], ["type", "number", "name", "cantidad", "min", "1", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn", "btn-outline", 3, "click"], [1, "items"], [1, "linea-envio"], [1, "total-box"], [1, "modal__foot"], [1, "muted", "small", 2, "align-self", "center"], ["type", "button", 1, "btn", "btn-salmon", 3, "click"], ["type", "submit", 1, "btn", "btn-green"], ["aria-hidden", "true", 1, "bi", "bi-check-lg"], [1, "n"], [1, "desc"], ["type", "button", "title", "Quitar", 1, "quitar", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-x-lg"]], template: function PedidoFormModalComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "vb-modal", 0);
            i0.ɵɵlistener("cerrar", function PedidoFormModalComponent_Template_vb_modal_cerrar_0_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵelementStart(1, "form", 1);
            i0.ɵɵlistener("ngSubmit", function PedidoFormModalComponent_Template_form_ngSubmit_1_listener() { return ctx.guardar(); });
            i0.ɵɵelementStart(2, "div", 2)(3, "span", 3);
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 4);
            i0.ɵɵlistener("click", function PedidoFormModalComponent_Template_button_click_5_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(6, "\u00D7");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 5)(8, "h3", 6);
            i0.ɵɵtext(9, "Selecci\u00F3n de Cliente");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "div", 7)(11, "div", 8);
            i0.ɵɵelement(12, "i", 9);
            i0.ɵɵelementStart(13, "input", 10);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function PedidoFormModalComponent_Template_input_ngModelChange_13_listener($event) { return ctx.buscar.set($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "div", 11)(15, "select", 12);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function PedidoFormModalComponent_Template_select_ngModelChange_15_listener($event) { return ctx.clienteSel.set($event); });
            i0.ɵɵelementStart(16, "option", 13);
            i0.ɵɵtext(17, "Seleccione al cliente");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(18, PedidoFormModalComponent_For_19_Template, 2, 2, "option", 14, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "span", 15);
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(22, "h3", 6);
            i0.ɵɵtext(23, "Informaci\u00F3n del Cliente ");
            i0.ɵɵelementStart(24, "span", 16);
            i0.ɵɵelement(25, "i", 17);
            i0.ɵɵtext(26, " Solo lectura");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(27, "div", 7)(28, "div", 11);
            i0.ɵɵelement(29, "input", 18);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "div", 11);
            i0.ɵɵelement(31, "input", 19);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "div", 11);
            i0.ɵɵelement(33, "input", 20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "div", 11);
            i0.ɵɵelement(35, "input", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "div", 11);
            i0.ɵɵelement(37, "input", 22);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "div", 11);
            i0.ɵɵelement(39, "input", 23);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "div", 11);
            i0.ɵɵelement(41, "input", 24);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "div", 11);
            i0.ɵɵelement(43, "input", 25);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(44, "div", 11);
            i0.ɵɵelement(45, "input", 26);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(46, "h3", 6);
            i0.ɵɵtext(47, "Entrega");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "div", 27)(49, "div", 11)(50, "select", 28);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function PedidoFormModalComponent_Template_select_ngModelChange_50_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.modalidad, $event) || (ctx.modalidad = $event); return $event; });
            i0.ɵɵlistener("ngModelChange", function PedidoFormModalComponent_Template_select_ngModelChange_50_listener($event) { return ctx.modalidadSig.set($event); });
            i0.ɵɵelementStart(51, "option", 13);
            i0.ɵɵtext(52, "Modalidad");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "option");
            i0.ɵɵtext(54, "A domicilio");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(55, "option");
            i0.ɵɵtext(56, "Recoger en tienda");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(57, "span", 15);
            i0.ɵɵtext(58);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(59, "div", 29)(60, "input", 30);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function PedidoFormModalComponent_Template_input_ngModelChange_60_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.fecha, $event) || (ctx.fecha = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(61, "i", 31);
            i0.ɵɵelementStart(62, "span", 15);
            i0.ɵɵtext(63);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(64, "div", 29)(65, "input", 32);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function PedidoFormModalComponent_Template_input_ngModelChange_65_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.hora, $event) || (ctx.hora = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(66, "i", 33);
            i0.ɵɵelementStart(67, "span", 15);
            i0.ɵɵtext(68);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(69, "div", 11)(70, "select", 34);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function PedidoFormModalComponent_Template_select_ngModelChange_70_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.prioridad, $event) || (ctx.prioridad = $event); return $event; });
            i0.ɵɵrepeaterCreate(71, PedidoFormModalComponent_For_72_Template, 2, 1, "option", null, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(73, "h3", 6);
            i0.ɵɵtext(74, "Resumen del pedido ");
            i0.ɵɵelementStart(75, "span", 16);
            i0.ɵɵtext(76, "Importe");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(77, "div", 35)(78, "select", 36);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function PedidoFormModalComponent_Template_select_ngModelChange_78_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.prodSel, $event) || (ctx.prodSel = $event); return $event; });
            i0.ɵɵrepeaterCreate(79, PedidoFormModalComponent_For_80_Template, 3, 5, "option", 37, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "input", 38);
            i0.ɵɵcontrolCreate();
            i0.ɵɵtwoWayListener("ngModelChange", function PedidoFormModalComponent_Template_input_ngModelChange_81_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.cantidad, $event) || (ctx.cantidad = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(82, "button", 39);
            i0.ɵɵlistener("click", function PedidoFormModalComponent_Template_button_click_82_listener() { return ctx.agregarProducto(); });
            i0.ɵɵtext(83, "Agregar");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(84, "span", 15);
            i0.ɵɵtext(85);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(86, "ul", 40);
            i0.ɵɵrepeaterCreate(87, PedidoFormModalComponent_For_88_Template, 10, 6, "li", null, i0.ɵɵrepeaterTrackByIndex);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(89, "div", 41)(90, "span");
            i0.ɵɵtext(91, "Env\u00EDo (Oaxaca, Oaxaca):");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(92, "span");
            i0.ɵɵtext(93);
            i0.ɵɵpipe(94, "moneda");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(95, "div", 42)(96, "strong");
            i0.ɵɵtext(97, "TOTAL MXN:");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(98, "strong");
            i0.ɵɵtext(99);
            i0.ɵɵpipe(100, "moneda");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(101, "div", 43)(102, "span", 44);
            i0.ɵɵtext(103, "Revisa los datos antes de guardar.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(104, "div")(105, "button", 45);
            i0.ɵɵlistener("click", function PedidoFormModalComponent_Template_button_click_105_listener() { return ctx.cerrar.emit(); });
            i0.ɵɵtext(106, "Cancelar");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(107, "button", 46);
            i0.ɵɵtext(108, "Guardar ");
            i0.ɵɵelement(109, "i", 47);
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.pedido() ? "Editar Pedido #" + ctx.pedido().folio : "Registrar Pedido");
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("ngModel", ctx.buscar());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngModel", ctx.clienteSel());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.clientesFiltrados());
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.errores()["cliente"]);
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("value", ctx.clienteActual().nombre);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", ctx.clienteActual().telefono);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", ctx.clienteActual().colonia);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", ctx.clienteActual().calle);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", ctx.clienteActual().numExt);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", ctx.clienteActual().numInt);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", ctx.clienteActual().municipio);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", ctx.clienteActual().estado);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", ctx.clienteActual().cp);
            i0.ɵɵadvance(5);
            i0.ɵɵtwoWayProperty("ngModel", ctx.modalidad);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate(ctx.errores()["modalidad"]);
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.fecha);
            i0.ɵɵproperty("min", ctx.fechaMin);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.errores()["fecha"]);
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.hora);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.errores()["hora"]);
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.prioridad);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.prioridades());
            i0.ɵɵadvance(7);
            i0.ɵɵtwoWayProperty("ngModel", ctx.prodSel);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.productos());
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.cantidad);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.errores()["items"]);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.borrador());
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(94, 26, ctx.envioBorrador()));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(100, 28, ctx.totalBorrador()));
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.MinValidator, i1.NgModel, i1.NgForm, VbModalComponent, MonedaPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PedidoFormModalComponent, [{
        type: Component,
        args: [{ selector: 'app-pedido-form-modal', imports: [FormsModule, MonedaPipe, VbModalComponent], template: "<vb-modal (cerrar)=\"cerrar.emit()\">\r\n  <form class=\"modal modal--lg\" id=\"formPedido\" novalidate (ngSubmit)=\"guardar()\">\r\n    <div class=\"modal__head\"><span style=\"margin:auto\" id=\"tituloRegistro\">{{ pedido() ? 'Editar Pedido #' + pedido()!.folio : 'Registrar Pedido' }}</span><button type=\"button\" (click)=\"cerrar.emit()\">\u00D7</button></div>\r\n    <div class=\"modal__body\">\r\n      <h3 class=\"sec\">Selecci\u00F3n de Cliente</h3>\r\n      <div class=\"form-grid\">\r\n        <div class=\"field buscador-wrap\"><i class=\"bi bi-search\" aria-hidden=\"true\"></i><input type=\"search\" name=\"buscarCliente\" placeholder=\"Buscar cliente...\" [ngModel]=\"buscar()\" (ngModelChange)=\"buscar.set($event)\"></div>\r\n        <div class=\"field\">\r\n          <select name=\"cliente\" [ngModel]=\"clienteSel()\" (ngModelChange)=\"clienteSel.set($event)\">\r\n            <option value=\"\">Seleccione al cliente</option>\r\n            @for (c of clientesFiltrados(); track c.id) { <option [value]=\"'' + c.id\">{{ c.nombre }}</option> }\r\n          </select>\r\n          <span class=\"error\">{{ errores()['cliente'] }}</span>\r\n        </div>\r\n      </div>\r\n\r\n      <h3 class=\"sec\">Informaci\u00F3n del Cliente <span class=\"muted small\"><i class=\"bi bi-lock\" aria-hidden=\"true\"></i> Solo lectura</span></h3>\r\n      <div class=\"form-grid\">\r\n        <div class=\"field\"><input placeholder=\"Nombre completo\" readonly [value]=\"clienteActual().nombre\"></div>\r\n        <div class=\"field\"><input placeholder=\"Tel\u00E9fono\" readonly [value]=\"clienteActual().telefono\"></div>\r\n        <div class=\"field\"><input placeholder=\"Colonia\" readonly [value]=\"clienteActual().colonia\"></div>\r\n        <div class=\"field\"><input placeholder=\"Calle\" readonly [value]=\"clienteActual().calle\"></div>\r\n        <div class=\"field\"><input placeholder=\"N\u00FAm. exterior\" readonly [value]=\"clienteActual().numExt\"></div>\r\n        <div class=\"field\"><input placeholder=\"N\u00FAm. interior\" readonly [value]=\"clienteActual().numInt\"></div>\r\n        <div class=\"field\"><input placeholder=\"Municipio\" readonly [value]=\"clienteActual().municipio\"></div>\r\n        <div class=\"field\"><input placeholder=\"Estado\" readonly [value]=\"clienteActual().estado\"></div>\r\n        <div class=\"field\"><input placeholder=\"C\u00F3digo postal\" readonly [value]=\"clienteActual().cp\"></div>\r\n      </div>\r\n\r\n      <h3 class=\"sec\">Entrega</h3>\r\n      <div class=\"entrega\">\r\n        <div class=\"field\"><select name=\"modalidad\" [(ngModel)]=\"modalidad\" (ngModelChange)=\"modalidadSig.set($event)\"><option value=\"\">Modalidad</option><option>A domicilio</option><option>Recoger en tienda</option></select><span class=\"error\">{{ errores()['modalidad'] }}</span></div>\r\n        <div class=\"field icono-campo\"><input type=\"date\" name=\"fecha\" [(ngModel)]=\"fecha\" [min]=\"fechaMin\"><i class=\"bi bi-calendar3\" aria-hidden=\"true\"></i><span class=\"error\">{{ errores()['fecha'] }}</span></div>\r\n        <div class=\"field icono-campo\"><input type=\"time\" name=\"hora\" [(ngModel)]=\"hora\"><i class=\"bi bi-clock\" aria-hidden=\"true\"></i><span class=\"error\">{{ errores()['hora'] }}</span></div>\r\n        <div class=\"field\"><select name=\"prioridad\" [(ngModel)]=\"prioridad\">@for (x of prioridades(); track x) { <option>{{ x }}</option> }</select></div>\r\n      </div>\r\n\r\n      <h3 class=\"sec\">Resumen del pedido <span class=\"muted small\">Importe</span></h3>\r\n      <div class=\"agregar-prod\">\r\n        <select name=\"prodSel\" [(ngModel)]=\"prodSel\">\r\n          @for (p of productos(); track p.id) { <option [ngValue]=\"p.id\">{{ p.nombre }} \u2014 {{ p.precio | moneda }}</option> }\r\n        </select>\r\n        <input type=\"number\" name=\"cantidad\" min=\"1\" [(ngModel)]=\"cantidad\">\r\n        <button type=\"button\" class=\"btn btn-outline\" (click)=\"agregarProducto()\">Agregar</button>\r\n      </div>\r\n      <span class=\"error\">{{ errores()['items'] }}</span>\r\n      <ul class=\"items\">\r\n        @for (i of borrador(); track $index) {\r\n          <li><span class=\"n\">{{ $index + 1 }}</span><span class=\"desc\">{{ producto(i.productoId)?.nombre }} \u00D7 {{ i.cantidad }}</span>\r\n            <strong>{{ i.precio * i.cantidad | moneda }}</strong>\r\n            <button type=\"button\" class=\"quitar\" title=\"Quitar\" (click)=\"quitar($index)\"><i class=\"bi bi-x-lg\" aria-hidden=\"true\"></i></button></li>\r\n        }\r\n      </ul>\r\n      <div class=\"linea-envio\"><span>Env\u00EDo (Oaxaca, Oaxaca):</span><span>{{ envioBorrador() | moneda }}</span></div>\r\n      <div class=\"total-box\"><strong>TOTAL MXN:</strong><strong>{{ totalBorrador() | moneda }}</strong></div>\r\n    </div>\r\n    <div class=\"modal__foot\">\r\n      <span class=\"muted small\" style=\"align-self:center\">Revisa los datos antes de guardar.</span>\r\n      <div>\r\n        <button type=\"button\" class=\"btn btn-salmon\" (click)=\"cerrar.emit()\">Cancelar</button>\r\n        <button type=\"submit\" class=\"btn btn-green\">Guardar <i class=\"bi bi-check-lg\" aria-hidden=\"true\"></i></button>\r\n      </div>\r\n    </div>\r\n  </form>\r\n</vb-modal>\r\n" }]
    }], null, { pedido: [{ type: i0.Input, args: [{ isSignal: true, alias: "pedido", required: false }] }], clientes: [{ type: i0.Input, args: [{ isSignal: true, alias: "clientes", required: true }] }], productos: [{ type: i0.Input, args: [{ isSignal: true, alias: "productos", required: true }] }], prioridades: [{ type: i0.Input, args: [{ isSignal: true, alias: "prioridades", required: true }] }], guardado: [{ type: i0.Output, args: ["guardado"] }], cerrar: [{ type: i0.Output, args: ["cerrar"] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PedidoFormModalComponent, { className: "PedidoFormModalComponent", filePath: "src/app/pages/pedidos/components/pedido-form-modal.component.ts", lineNumber: 17 }); })();
