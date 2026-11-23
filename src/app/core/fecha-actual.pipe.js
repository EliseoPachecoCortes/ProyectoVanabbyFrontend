import { Pipe, inject } from '@angular/core';
import { VanabbyService } from './vanabby.service';
import * as i0 from "@angular/core";
export class FechaCortaPipe {
    v = inject(VanabbyService);
    transform(d = new Date()) {
        return this.v.fechaCorta(d ? new Date(d) : new Date());
    }
    static ɵfac = function FechaCortaPipe_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || FechaCortaPipe)(); };
    static ɵpipe = /*@__PURE__*/ i0.ɵɵdefinePipe({ name: "fechaCorta", type: FechaCortaPipe, pure: true });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(FechaCortaPipe, [{
        type: Pipe,
        args: [{ name: 'fechaCorta' }]
    }], null, null); })();
export class MonedaPipe {
    v = inject(VanabbyService);
    transform(n) { return this.v.moneda(n ?? 0); }
    static ɵfac = function MonedaPipe_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MonedaPipe)(); };
    static ɵpipe = /*@__PURE__*/ i0.ɵɵdefinePipe({ name: "moneda", type: MonedaPipe, pure: true });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MonedaPipe, [{
        type: Pipe,
        args: [{ name: 'moneda' }]
    }], null, null); })();
