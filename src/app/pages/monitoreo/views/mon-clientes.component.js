import { Component, inject } from '@angular/core';
import { MonitoreoStore } from '../monitoreo.store';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.nombre;
function MonClientesComponent_For_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "div", 21)(1, "div", 34);
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(3, "div")(4, "b");
    i0.ɵɵtext(5);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(6, "span", 35);
    i0.ɵɵtext(7, "\u2605\u2605\u2605\u2605\u2605");
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(8, "small", 36);
    i0.ɵɵtext(9);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElement(10, "br");
    i0.ɵɵdomElementStart(11, "span", 37);
    i0.ɵɵtext(12);
    i0.ɵɵdomElementEnd()()();
} if (rf & 2) {
    const r_r1 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(r_r1.ini);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(r_r1.nombre);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(r_r1.tiempo);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(r_r1.texto);
} }
function MonClientesComponent_For_75_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "div", 38)(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElement(3, "i");
    i0.ɵɵdomElementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵdomElementEnd()();
} if (rf & 2) {
    const c_r2 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("hoy", c_r2.hoy);
    i0.ɵɵdomProperty("title", c_r2.etiqueta + ": " + ctx_r2.mon.moneda(c_r2.valor));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(c_r2.k);
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("height", c_r2.alto, "%");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(c_r2.etiqueta);
} }
function MonClientesComponent_For_90_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "span", 31);
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const h_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(h_r4);
} }
function MonClientesComponent_For_92_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElement(0, "div", 40);
} if (rf & 2) {
    const n_r5 = ctx.$implicit;
    const ɵ$index_183_r6 = ctx.$index;
    const ɵ$index_179_r7 = i0.ɵɵnextContext().$index;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵstyleProp("background", ctx_r2.mon.coloresCalor[n_r5]);
    i0.ɵɵdomProperty("title", ctx_r2.mon.dias[ɵ$index_179_r7] + " " + ctx_r2.mon.horas[ɵ$index_183_r6] + ": nivel " + n_r5 + "/4");
} }
function MonClientesComponent_For_92_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
    i0.ɵɵrepeaterCreate(2, MonClientesComponent_For_92_For_3_Template, 1, 3, "div", 39, i0.ɵɵrepeaterTrackByIndex);
} if (rf & 2) {
    const fila_r8 = ctx.$implicit;
    const ɵ$index_179_r7 = ctx.$index;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.mon.dias[ɵ$index_179_r7]);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(fila_r8);
} }
function MonClientesComponent_For_96_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElement(0, "i");
} if (rf & 2) {
    const c_r9 = ctx.$implicit;
    i0.ɵɵstyleProp("background", c_r9);
} }
/** Vista «clientes» del tablero. Presentacional: lee y modifica estado solo a través de MonitoreoStore (mon). */
export class MonClientesComponent {
    mon = inject(MonitoreoStore);
    static ɵfac = function MonClientesComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MonClientesComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: MonClientesComponent, selectors: [["app-mon-clientes"]], decls: 98, vars: 10, consts: [["id", "v-clientes", 1, "view"], [1, "row-between"], [1, "link-back", 3, "click"], [1, "muted", "small"], [1, "tabs"], [3, "click"], [1, "two-col", "rev"], [1, "card"], [1, "mini-stats", "three"], [1, "bar"], [2, "width", "64.2%"], [1, "badge", "badge-lilac", "mt"], ["aria-hidden", "true", 1, "bi", "bi-arrow-repeat"], [1, "chip-activos"], [1, "badge", "badge-lilac"], [1, "rating"], [1, "sent", "small"], [1, "g"], [1, "o"], [1, "r"], ["id", "listaResenas"], [1, "resena"], ["aria-hidden", "true", 1, "bi", "bi-chevron-down"], ["id", "ventasTotal", 1, "muted", "small"], ["id", "chartVentas", 1, "bars"], [1, "col", 3, "hoy", "title"], [1, "row-between", "small", "mt"], ["id", "ventasHoy"], [1, "ok-dot"], ["id", "heatmap"], [1, "heat"], [2, "text-align", "center"], [1, "heat-leyenda"], [3, "background"], [1, "avatar-sm"], [1, "stars"], [1, "muted"], [1, "small"], [1, "col", 3, "title"], [1, "c", 3, "background", "title"], [1, "c", 3, "title"]], template: function MonClientesComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "div", 1)(2, "button", 2);
            i0.ɵɵdomListener("click", function MonClientesComponent_Template_button_click_2_listener() { return ctx.mon.ir("v-hub"); });
            i0.ɵɵtext(3, "\u2190 Volver al Hub Principal");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(4, "span", 3);
            i0.ɵɵtext(5, "Relaci\u00F3n con clientes \u00B7 \u00DAltimos 7 d\u00EDas");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(6, "div", 4)(7, "button", 5);
            i0.ɵɵdomListener("click", function MonClientesComponent_Template_button_click_7_listener() { return ctx.mon.setPeriodo("clientes", "hoy"); });
            i0.ɵɵtext(8, "Hoy");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(9, "button", 5);
            i0.ɵɵdomListener("click", function MonClientesComponent_Template_button_click_9_listener() { return ctx.mon.setPeriodo("clientes", "semana"); });
            i0.ɵɵtext(10, "Semana");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(11, "button", 5);
            i0.ɵɵdomListener("click", function MonClientesComponent_Template_button_click_11_listener() { return ctx.mon.setPeriodo("clientes", "mes"); });
            i0.ɵɵtext(12, "Mes");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(13, "button", 5);
            i0.ɵɵdomListener("click", function MonClientesComponent_Template_button_click_13_listener() { return ctx.mon.setPeriodo("clientes", "custom"); });
            i0.ɵɵtext(14, "Personalizado");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(15, "div", 6)(16, "div", 7)(17, "h3");
            i0.ɵɵtext(18, "Resumen de Clientes");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(19, "div", 8)(20, "div")(21, "b");
            i0.ɵɵtext(22, "18");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(23, "small");
            i0.ɵɵtext(24, "Recurrentes");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(25, "div")(26, "b");
            i0.ɵɵtext(27, "10");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(28, "small");
            i0.ɵɵtext(29, "Nuevos");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(30, "div")(31, "b");
            i0.ɵɵtext(32, "28");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(33, "small");
            i0.ɵɵtext(34, "Total");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵdomElementStart(35, "div", 9);
            i0.ɵɵdomElement(36, "i", 10);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(37, "p", 11);
            i0.ɵɵdomElement(38, "i", 12);
            i0.ɵɵtext(39, " 64.2% tasa de retorno");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(40, "p", 13)(41, "span", 14);
            i0.ɵɵtext(42, "\u2022 Clientes activos");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(43, "span", 3);
            i0.ɵɵtext(44, "64.2% retorno \u00B7 35.8% nuevo");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵdomElementStart(45, "div", 7)(46, "div", 1)(47, "h3");
            i0.ɵɵtext(48, "An\u00E1lisis de Sentimiento y Rese\u00F1as Recientes");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(49, "b", 15);
            i0.ɵɵtext(50, "\u2605 5.0");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(51, "div", 16)(52, "span", 17);
            i0.ɵɵtext(53, "\u25CF Positivo 94%");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(54, "span", 18);
            i0.ɵɵtext(55, "\u25CF Neutro 4%");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(56, "span", 19);
            i0.ɵɵtext(57, "\u25CF Negativo 2%");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(58, "div", 20);
            i0.ɵɵrepeaterCreate(59, MonClientesComponent_For_60_Template, 13, 4, "div", 21, _forTrack0);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(61, "button", 2);
            i0.ɵɵdomListener("click", function MonClientesComponent_Template_button_click_61_listener() { return ctx.mon.ir("v-cliente-detalle"); });
            i0.ɵɵtext(62, "Ver Perfil de Cliente \u2192");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵdomElementStart(63, "div", 6)(64, "div", 7)(65, "div", 1)(66, "h3");
            i0.ɵɵtext(67, "Ventas por Per\u00EDodo");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(68, "span", 3);
            i0.ɵɵtext(69, "Semana ");
            i0.ɵɵdomElement(70, "i", 22);
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(71, "p", 23);
            i0.ɵɵtext(72);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(73, "div", 24);
            i0.ɵɵrepeaterCreate(74, MonClientesComponent_For_75_Template, 6, 7, "div", 25, i0.ɵɵrepeaterTrackByIndex);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(76, "div", 26)(77, "span", 27);
            i0.ɵɵtext(78);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(79, "span", 28);
            i0.ɵɵtext(80, "\u25B2 8.3% vs ayer");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵdomElementStart(81, "div", 7)(82, "h3");
            i0.ɵɵtext(83, "Horas y D\u00EDas de Mayor Demanda");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(84, "p", 3);
            i0.ɵɵtext(85, "Patr\u00F3n semanal \u00B7 \u00FAltimas 4 semanas");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(86, "div", 29)(87, "div", 30);
            i0.ɵɵdomElement(88, "span");
            i0.ɵɵrepeaterCreate(89, MonClientesComponent_For_90_Template, 2, 1, "span", 31, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵrepeaterCreate(91, MonClientesComponent_For_92_Template, 4, 1, null, null, i0.ɵɵrepeaterTrackByIndex);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(93, "div", 32);
            i0.ɵɵtext(94, "Menor ");
            i0.ɵɵrepeaterCreate(95, MonClientesComponent_For_96_Template, 1, 2, "i", 33, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵtext(97, " Mayor");
            i0.ɵɵdomElementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵclassProp("active", ctx.mon.periodoClientes() === "hoy");
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("active", ctx.mon.periodoClientes() === "semana");
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("active", ctx.mon.periodoClientes() === "mes");
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("active", ctx.mon.periodoClientes() === "custom");
            i0.ɵɵadvance(46);
            i0.ɵɵrepeater(ctx.mon.resenas());
            i0.ɵɵadvance(13);
            i0.ɵɵtextInterpolate(ctx.mon.ventasTotal());
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.mon.ventas().cols);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.mon.ventasHoy());
            i0.ɵɵadvance(11);
            i0.ɵɵrepeater(ctx.mon.horas);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.mon.demanda());
            i0.ɵɵadvance(4);
            i0.ɵɵrepeater(ctx.mon.coloresCalor);
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MonClientesComponent, [{
        type: Component,
        args: [{ selector: 'app-mon-clientes', imports: [], template: "<section class=\"view\" id=\"v-clientes\">\r\n  <div class=\"row-between\"><button class=\"link-back\" (click)=\"mon.ir('v-hub')\">\u2190 Volver al Hub Principal</button><span class=\"muted small\">Relaci\u00F3n con clientes \u00B7 \u00DAltimos 7 d\u00EDas</span></div>\r\n  <div class=\"tabs\">\r\n    <button [class.active]=\"mon.periodoClientes() === 'hoy'\" (click)=\"mon.setPeriodo('clientes', 'hoy')\">Hoy</button>\r\n    <button [class.active]=\"mon.periodoClientes() === 'semana'\" (click)=\"mon.setPeriodo('clientes', 'semana')\">Semana</button>\r\n    <button [class.active]=\"mon.periodoClientes() === 'mes'\" (click)=\"mon.setPeriodo('clientes', 'mes')\">Mes</button>\r\n    <button [class.active]=\"mon.periodoClientes() === 'custom'\" (click)=\"mon.setPeriodo('clientes', 'custom')\">Personalizado</button>\r\n  </div>\r\n  <div class=\"two-col rev\">\r\n    <div class=\"card\">\r\n      <h3>Resumen de Clientes</h3>\r\n      <div class=\"mini-stats three\"><div><b>18</b><small>Recurrentes</small></div><div><b>10</b><small>Nuevos</small></div><div><b>28</b><small>Total</small></div></div>\r\n      <div class=\"bar\"><i style=\"width:64.2%\"></i></div>\r\n      <p class=\"badge badge-lilac mt\"><i class='bi bi-arrow-repeat' aria-hidden='true'></i> 64.2% tasa de retorno</p>\r\n      <p class=\"chip-activos\"><span class=\"badge badge-lilac\">\u2022 Clientes activos</span> <span class=\"muted small\">64.2% retorno \u00B7 35.8% nuevo</span></p>\r\n    </div>\r\n    <div class=\"card\">\r\n      <div class=\"row-between\"><h3>An\u00E1lisis de Sentimiento y Rese\u00F1as Recientes</h3><b class=\"rating\">\u2605 5.0</b></div>\r\n      <div class=\"sent small\"><span class=\"g\">\u25CF Positivo 94%</span><span class=\"o\">\u25CF Neutro 4%</span><span class=\"r\">\u25CF Negativo 2%</span></div>\r\n      <div id=\"listaResenas\">\r\n        @for (r of mon.resenas(); track r.nombre) {\r\n        <div class=\"resena\"><div class=\"avatar-sm\">{{ r.ini }}</div>\r\n          <div><b>{{ r.nombre }}</b> <span class=\"stars\">\u2605\u2605\u2605\u2605\u2605</span> <small class=\"muted\">{{ r.tiempo }}</small><br><span class=\"small\">{{ r.texto }}</span></div></div>\r\n        }\r\n      </div>\r\n      <button class=\"link-back\" (click)=\"mon.ir('v-cliente-detalle')\">Ver Perfil de Cliente \u2192</button>\r\n    </div>\r\n  </div>\r\n  <div class=\"two-col rev\">\r\n    <div class=\"card\"><div class=\"row-between\"><h3>Ventas por Per\u00EDodo</h3><span class=\"muted small\">Semana <i class='bi bi-chevron-down' aria-hidden='true'></i></span></div>\r\n      <p class=\"muted small\" id=\"ventasTotal\">{{ mon.ventasTotal() }}</p>\r\n      <div class=\"bars\" id=\"chartVentas\">\r\n        @for (c of mon.ventas().cols; track $index) {\r\n        <div class=\"col\" [class.hoy]=\"c.hoy\" [title]=\"c.etiqueta + ': ' + mon.moneda(c.valor)\">\r\n          <span>{{ c.k }}</span><i [style.height.%]=\"c.alto\"></i><span>{{ c.etiqueta }}</span></div>\r\n        }\r\n      </div>\r\n      <div class=\"row-between small mt\"><span id=\"ventasHoy\">{{ mon.ventasHoy() }}</span><span class=\"ok-dot\">\u25B2 8.3% vs ayer</span></div></div>\r\n    <div class=\"card\"><h3>Horas y D\u00EDas de Mayor Demanda</h3><p class=\"muted small\">Patr\u00F3n semanal \u00B7 \u00FAltimas 4 semanas</p>\r\n      <div id=\"heatmap\">\r\n        <div class=\"heat\"><span></span>\r\n          @for (h of mon.horas; track h) { <span style=\"text-align:center\">{{ h }}</span> }\r\n          @for (fila of mon.demanda(); track $index; let i = $index) {\r\n            <span>{{ mon.dias[i] }}</span>\r\n            @for (n of fila; track $index; let j = $index) {\r\n              <div class=\"c\" [style.background]=\"mon.coloresCalor[n]\" [title]=\"mon.dias[i] + ' ' + mon.horas[j] + ': nivel ' + n + '/4'\"></div>\r\n            }\r\n          }\r\n        </div>\r\n        <div class=\"heat-leyenda\">Menor @for (c of mon.coloresCalor; track c) { <i [style.background]=\"c\"></i> } Mayor</div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</section>\r\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(MonClientesComponent, { className: "MonClientesComponent", filePath: "src/app/pages/monitoreo/views/mon-clientes.component.ts", lineNumber: 6 }); })();
