import { Component, inject } from '@angular/core';
import { MonitoreoStore } from '../monitoreo.store';
import * as i0 from "@angular/core";
function MonInspeccionComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "div", 2)(1, "div", 3)(2, "b");
    i0.ɵɵdomElement(3, "i", 4);
    i0.ɵɵtext(4);
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(5, "div", 5)(6, "h2", 6);
    i0.ɵɵtext(7);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(8, "span", 7);
    i0.ɵɵtext(9, "\u2022 Solo lectura");
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(10, "p", 8);
    i0.ɵɵtext(11);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(12, "div", 9)(13, "div", 10)(14, "small");
    i0.ɵɵtext(15, "Usuario");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(16, "b");
    i0.ɵɵtext(17);
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(18, "div", 10)(19, "small");
    i0.ɵɵtext(20, "Fecha y hora");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(21, "b");
    i0.ɵɵtext(22);
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(23, "div", 10)(24, "small");
    i0.ɵɵtext(25, "IP");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(26, "b");
    i0.ɵɵtext(27);
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(28, "div", 10)(29, "small");
    i0.ɵɵtext(30, "Dispositivo");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(31, "b");
    i0.ɵɵtext(32);
    i0.ɵɵdomElementEnd()()();
    i0.ɵɵdomElementStart(33, "div", 11)(34, "div", 12)(35, "small");
    i0.ɵɵtext(36, "Valor Anterior");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(37, "b");
    i0.ɵɵtext(38);
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(39, "div", 13)(40, "small");
    i0.ɵɵtext(41, "Valor Nuevo");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(42, "b");
    i0.ɵɵtext(43);
    i0.ɵɵdomElementEnd()()();
    i0.ɵɵdomElementStart(44, "div", 5)(45, "div")(46, "b", 14);
    i0.ɵɵtext(47, "Registro protegido e inalterable");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElement(48, "br");
    i0.ɵɵdomElementStart(49, "small", 15);
    i0.ɵɵtext(50, "Conserva el historial completo de la modificaci\u00F3n.");
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(51, "button", 16);
    i0.ɵɵdomListener("click", function MonInspeccionComponent_Conditional_3_Template_button_click_51_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.mon.imprimir()); });
    i0.ɵɵtext(52, "Descargar Reporte PDF");
    i0.ɵɵdomElementEnd()()();
} if (rf & 2) {
    const r_r3 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵdomProperty("hidden", !r_r3.sensible);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" Acci\u00F3n Sensible Registrada: ", r_r3.titulo);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.mon.inspTitulo());
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.mon.inspSub());
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate2("", r_r3.usuario, " - ", r_r3.rol);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("", r_r3.fecha, ", ", r_r3.hora);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(r_r3.ip);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(r_r3.dispositivo);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(r_r3.anterior);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(r_r3.nuevo);
} }
function MonInspeccionComponent_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "div", 2)(1, "p", 17);
    i0.ɵɵtext(2, "Selecciona un registro desde la bit\u00E1cora para inspeccionarlo.");
    i0.ɵɵdomElementEnd()();
} }
/** Vista «inspeccion» del tablero. Presentacional: lee y modifica estado solo a través de MonitoreoStore (mon). */
export class MonInspeccionComponent {
    mon = inject(MonitoreoStore);
    static ɵfac = function MonInspeccionComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MonInspeccionComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: MonInspeccionComponent, selectors: [["app-mon-inspeccion"]], decls: 5, vars: 1, consts: [["id", "v-inspeccion", 1, "view"], [1, "link-back", 3, "click"], [1, "card", "insp"], ["id", "inspAlerta", 1, "alerta", 3, "hidden"], ["aria-hidden", "true", 1, "bi", "bi-shield-check"], [1, "row-between", "mt"], ["id", "inspTitulo"], [1, "badge", "badge-lilac"], ["id", "inspSub", 1, "muted", "small"], ["id", "inspDatos", 1, "form-grid", "mt"], [1, "dato"], ["id", "inspValores", 1, "form-grid", "mt"], [1, "valor", "ant"], [1, "valor", "nue"], [1, "small"], [1, "muted"], ["id", "btnReportePDF", 1, "btn", "btn-primary", 3, "click"], [1, "muted", "small"]], template: function MonInspeccionComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "button", 1);
            i0.ɵɵdomListener("click", function MonInspeccionComponent_Template_button_click_1_listener() { return ctx.mon.ir("v-auditoria"); });
            i0.ɵɵtext(2, "\u2190 Volver a Bit\u00E1cora");
            i0.ɵɵdomElementEnd();
            i0.ɵɵconditionalCreate(3, MonInspeccionComponent_Conditional_3_Template, 53, 12, "div", 2)(4, MonInspeccionComponent_Conditional_4_Template, 3, 0, "div", 2);
            i0.ɵɵdomElementEnd();
        } if (rf & 2) {
            let tmp_0_0;
            i0.ɵɵadvance(3);
            i0.ɵɵconditional((tmp_0_0 = ctx.mon.inspeccion()) ? 3 : 4, tmp_0_0);
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MonInspeccionComponent, [{
        type: Component,
        args: [{ selector: 'app-mon-inspeccion', imports: [], template: "<section class=\"view\" id=\"v-inspeccion\">\r\n  <button class=\"link-back\" (click)=\"mon.ir('v-auditoria')\">\u2190 Volver a Bit\u00E1cora</button>\r\n  @if (mon.inspeccion(); as r) {\r\n  <div class=\"card insp\">\r\n    <div class=\"alerta\" id=\"inspAlerta\" [hidden]=\"!r.sensible\"><b><i class='bi bi-shield-check' aria-hidden='true'></i> Acci\u00F3n Sensible Registrada: {{ r.titulo }}</b></div>\r\n    <div class=\"row-between mt\"><h2 id=\"inspTitulo\">{{ mon.inspTitulo() }}</h2><span class=\"badge badge-lilac\">\u2022 Solo lectura</span></div>\r\n    <p class=\"muted small\" id=\"inspSub\">{{ mon.inspSub() }}</p>\r\n    <div class=\"form-grid mt\" id=\"inspDatos\">\r\n      <div class=\"dato\"><small>Usuario</small><b>{{ r.usuario }} - {{ r.rol }}</b></div>\r\n      <div class=\"dato\"><small>Fecha y hora</small><b>{{ r.fecha }}, {{ r.hora }}</b></div>\r\n      <div class=\"dato\"><small>IP</small><b>{{ r.ip }}</b></div>\r\n      <div class=\"dato\"><small>Dispositivo</small><b>{{ r.dispositivo }}</b></div>\r\n    </div>\r\n    <div class=\"form-grid mt\" id=\"inspValores\">\r\n      <div class=\"valor ant\"><small>Valor Anterior</small><b>{{ r.anterior }}</b></div>\r\n      <div class=\"valor nue\"><small>Valor Nuevo</small><b>{{ r.nuevo }}</b></div>\r\n    </div>\r\n    <div class=\"row-between mt\"><div><b class=\"small\">Registro protegido e inalterable</b><br><small class=\"muted\">Conserva el historial completo de la modificaci\u00F3n.</small></div><button class=\"btn btn-primary\" id=\"btnReportePDF\" (click)=\"mon.imprimir()\">Descargar Reporte PDF</button></div>\r\n  </div>\r\n  } @else {\r\n  <div class=\"card insp\"><p class=\"muted small\">Selecciona un registro desde la bit\u00E1cora para inspeccionarlo.</p></div>\r\n  }\r\n</section>\r\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(MonInspeccionComponent, { className: "MonInspeccionComponent", filePath: "src/app/pages/monitoreo/views/mon-inspeccion.component.ts", lineNumber: 6 }); })();
