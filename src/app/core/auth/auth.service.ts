import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RUTAS_API } from '../api/api.config';
import { ApiService } from '../api/api.service';
import {
  CredencialesLogin,
  LoginRespuesta,
  ModuloRuta,
  Permiso,
  ROLES_SISTEMA,
  RolCodigo,
  Usuario,
  resolverRolCodigo,
} from '../models/auth.models';

const CLAVE = 'vanabby:sesion';

const USUARIOS_MOCK: Record<string, { clave: string; rol: RolCodigo; nombre: string; id: number }> = {
  admin: { id: 1, nombre: 'Administrador', rol: 'ADMIN', clave: '123456' },
  gerente: { id: 2, nombre: 'Gerente General', rol: 'GERENTE', clave: '123456' },
  repostero: { id: 3, nombre: 'Repostero Producción', rol: 'REPOSTERO', clave: '123456' },
  cajero: { id: 4, nombre: 'Cajero Caja 1', rol: 'CAJERO', clave: '123456' },
  supervisor: { id: 5, nombre: 'Supervisor Operación', rol: 'SUPERVISOR', clave: '123456' },
  marketing: { id: 6, nombre: 'Marketing Vanabby', rol: 'MARKETING', clave: '123456' },
  repartidor: { id: 7, nombre: 'Repartidor Ruta', rol: 'REPARTIDOR', clave: '123456' },
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService);
  private router = inject(Router);

  private sesion = signal<LoginRespuesta | null>(this.restaurar());

  readonly usuario = computed<Usuario | null>(() => this.sesion()?.usuario ?? null);
  readonly autenticado = computed(() => !!this.sesion()?.token && !!this.usuario());

  readonly rolActual = computed<RolCodigo | null>(() => {
    const u = this.usuario();
    return u ? resolverRolCodigo(u.rol, u.id_rol) : null;
  });

  readonly rolEtiqueta = computed(() => {
    const r = this.rolActual() ?? '';
    return r ? r.charAt(0) + r.slice(1).toLowerCase() : '';
  });

  readonly modulosPermitidos = computed<readonly ModuloRuta[]>(() => {
    const rol = this.rolActual();
    if (!rol) return [];
    const custom = this.usuario()?.modulos;
    return custom?.length ? custom : ROLES_SISTEMA[rol].modulos;
  });

  token(): string | null {
    return this.sesion()?.token ?? null;
  }

  esAdmin(): boolean {
    return this.rolActual() === 'ADMIN';
  }

  puedeEliminar(): boolean {
    const rol = this.rolActual();
    return !!rol && ROLES_SISTEMA[rol].puedeEliminar;
  }

  puedeAccederModulo(ruta: string): boolean {
    if (!this.autenticado()) return false;
    if (this.esAdmin()) return true;
    const limpio = ruta.replace(/^\/+/, '').split('/')[0] as ModuloRuta;
    return this.modulosPermitidos().includes(limpio);
  }

  puedeGestionar(permiso: Permiso | string): boolean {
    if (!this.autenticado()) return false;
    if (this.esAdmin()) return true;
    return !!this.usuario()?.permisos.includes(permiso);
  }

  tiene(permiso: string): boolean {
    return this.puedeGestionar(permiso);
  }

  tieneAlguno(permisos: string[]): boolean {
    return permisos.some((p) => this.puedeGestionar(p));
  }

  iniciarSesion(credenciales: CredencialesLogin): Observable<LoginRespuesta> {
    if (environment.usarMock) {
      const key = credenciales.nombre_usuario.trim().toLowerCase();
      const encontrado = USUARIOS_MOCK[key];
      if (!encontrado || credenciales.clave !== encontrado.clave) {
        return throwError(() => ({ status: 401, error: { mensaje: 'Usuario o contraseña incorrectos (mock)' } }));
      }
      const def = ROLES_SISTEMA[encontrado.rol];
      const resp: LoginRespuesta = {
        token: `mock-${encontrado.rol.toLowerCase()}`,
        usuario: {
          id: encontrado.id,
          nombre: encontrado.nombre,
          id_rol: def.id_rol,
          rol: def.codigo,
          permisos: [...def.permisos],
          modulos: [...def.modulos],
        },
      };
      this.guardarSesion(resp);
      return new Observable((sub) => {
        sub.next(resp);
        sub.complete();
      });
    }

    return this.api
      .post<LoginRespuesta>(RUTAS_API.auth.login, credenciales, () => {
        throw new Error('Mock deshabilitado en producción');
      })
      .pipe(
        map((r) => this.normalizarRespuesta(r)),
        tap((r) => this.guardarSesion(r)),
      );
  }

  cerrarSesion(): void {
    this.sesion.set(null);
    try {
      sessionStorage.removeItem(CLAVE);
    } catch {
      /* sin almacenamiento */
    }
    void this.router.navigateByUrl('/login');
  }

  private normalizarRespuesta(raw: LoginRespuesta): LoginRespuesta {
    const rolCodigo = resolverRolCodigo(raw?.usuario?.rol, raw?.usuario?.id_rol);
    const def = ROLES_SISTEMA[rolCodigo];
    const permisosServidor = Array.isArray(raw?.usuario?.permisos) ? raw.usuario.permisos : [];
    const permisosFinales =
      rolCodigo === 'ADMIN'
        ? [...def.permisos]
        : permisosServidor.length
          ? permisosServidor.filter((p) => (def.permisos as readonly string[]).includes(p))
          : [...def.permisos];

    return {
      token: raw.token,
      usuario: {
        id: raw.usuario.id,
        nombre: raw.usuario.nombre,
        id_rol: raw.usuario.id_rol ?? def.id_rol,
        rol: rolCodigo,
        permisos: permisosFinales,
        modulos: [...def.modulos],
      },
    };
  }

  private guardarSesion(r: LoginRespuesta): void {
    this.sesion.set(r);
    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(r));
    } catch {
      /* sin almacenamiento */
    }
  }

  private restaurar(): LoginRespuesta | null {
    try {
      const s = sessionStorage.getItem(CLAVE);
      if (!s) return null;
      const parsed = JSON.parse(s) as LoginRespuesta;
      return parsed?.token && parsed?.usuario ? this.normalizarRespuesta(parsed) : null;
    } catch {
      return null;
    }
  }
}
