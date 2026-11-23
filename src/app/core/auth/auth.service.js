import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiService } from '../api/api.service';
import { PERMISOS } from '../models/auth.models';
import * as i0 from "@angular/core";
const CLAVE = 'vanabby:sesion';
/** Usuario de demostración mientras `usarMock` esté activo. */
const DEMO = { id: 1, nombre: 'P. M. Ramírez', rol: 'ADMINISTRADOR', permisos: [...PERMISOS] };
export class AuthService {
    api = inject(ApiService);
    router = inject(Router);
    sesion = signal(this.restaurar(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "sesion" }] : /* istanbul ignore next */ []));
    usuario = computed(() => this.sesion()?.usuario ?? (environment.usarMock ? DEMO : null), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "usuario" }] : /* istanbul ignore next */ []));
    rolEtiqueta = computed(() => {
        const r = this.usuario()?.rol ?? '';
        return r.charAt(0) + r.slice(1).toLowerCase();
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "rolEtiqueta" }] : /* istanbul ignore next */ []));
    token() { return this.sesion()?.token ?? null; }
    tiene(permiso) { return !!this.usuario()?.permisos.includes(permiso); }
    tieneAlguno(permisos) { return permisos.some((p) => this.tiene(p)); }
    /** La clave se envía por HTTPS y se compara contra empleado.clave_hash en el servidor. */
    iniciarSesion(nombreUsuario, clave) {
        return this.api.post('/auth/login', { nombre_usuario: nombreUsuario, clave }, () => ({ token: 'demo', usuario: DEMO })).pipe(tap((r) => { this.sesion.set(r); try {
            sessionStorage.setItem(CLAVE, JSON.stringify(r));
        }
        catch { /* sin almacenamiento */ } }));
    }
    cerrarSesion() {
        this.sesion.set(null);
        try {
            sessionStorage.removeItem(CLAVE);
        }
        catch { /* sin almacenamiento */ }
        this.router.navigateByUrl('/login');
    }
    restaurar() {
        try {
            const s = sessionStorage.getItem(CLAVE);
            return s ? JSON.parse(s) : null;
        }
        catch {
            return null;
        }
    }
    static ɵfac = function AuthService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuthService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AuthService, factory: AuthService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuthService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
