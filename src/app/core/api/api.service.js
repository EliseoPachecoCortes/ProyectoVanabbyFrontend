import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { defer, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import * as i0 from "@angular/core";
/**
 * Único punto de acceso HTTP del frontend.
 * Cada método recibe además un `mock` que se ejecuta cuando `environment.usarMock` es true,
 * de modo que cada servicio de dominio describe una sola vez su endpoint y su dato de ejemplo.
 */
export class ApiService {
    http = inject(HttpClient);
    usaMock = environment.usarMock;
    url(ruta) { return environment.apiUrl + ruta; }
    params(p) {
        let hp = new HttpParams();
        for (const [k, v] of Object.entries(p ?? {}))
            if (v !== undefined && v !== null && v !== '')
                hp = hp.set(k, String(v));
        return hp;
    }
    get(ruta, mock, params) {
        return this.usaMock ? defer(() => of(mock())) : this.http.get(this.url(ruta), { params: this.params(params) });
    }
    post(ruta, cuerpo, mock) {
        return this.usaMock ? defer(() => of(mock())) : this.http.post(this.url(ruta), cuerpo);
    }
    put(ruta, cuerpo, mock) {
        return this.usaMock ? defer(() => of(mock())) : this.http.put(this.url(ruta), cuerpo);
    }
    patch(ruta, cuerpo, mock) {
        return this.usaMock ? defer(() => of(mock())) : this.http.patch(this.url(ruta), cuerpo);
    }
    delete(ruta, mock) {
        return this.usaMock ? defer(() => of(mock())) : this.http.delete(this.url(ruta));
    }
    static ɵfac = function ApiService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ApiService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: ApiService, factory: ApiService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ApiService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
