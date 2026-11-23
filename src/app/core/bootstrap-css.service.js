import { Injectable } from '@angular/core';
import * as i0 from "@angular/core";
/**
 * Algunas pantallas originales usan Bootstrap 5 y otras (pedidos, compras, monitoreo)
 * usan solo base.css. Para no mezclar ambos sistemas de estilo, la hoja de Bootstrap
 * está en index.html desactivada y cada página la enciende/apaga con este servicio.
 */
export class BootstrapCssService {
    get link() {
        return document.getElementById('bootstrap-css');
    }
    enable() { const l = this.link; if (l)
        l.disabled = false; }
    disable() { const l = this.link; if (l)
        l.disabled = true; }
    static ɵfac = function BootstrapCssService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || BootstrapCssService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: BootstrapCssService, factory: BootstrapCssService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(BootstrapCssService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
