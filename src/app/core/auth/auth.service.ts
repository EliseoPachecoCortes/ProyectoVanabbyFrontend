import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiService } from '../api/api.service';
import { LoginRespuesta, PERMISOS, Usuario } from '../models/auth.models';

const CLAVE = 'vanabby:sesion';
/** Identidad neutral mientras `usarMock` esté activo y no exista autenticación definitiva. */
const DEMO: Usuario = { id: 1, nombre: 'Usuario', rol: 'ACCESO PROVISIONAL', permisos: [...PERMISOS] };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService);
  private router = inject(Router);

  private sesion = signal<LoginRespuesta | null>(this.restaurar());
  readonly usuario = computed<Usuario | null>(() => this.sesion()?.usuario ?? (environment.usarMock ? DEMO : null));
  readonly rolEtiqueta = computed(() => {
    const r = this.usuario()?.rol ?? '';
    return r.charAt(0) + r.slice(1).toLowerCase();
  });

  token(): string | null { return this.sesion()?.token ?? null; }
  tiene(permiso: string): boolean { return !!this.usuario()?.permisos.includes(permiso); }
  tieneAlguno(permisos: string[]): boolean { return permisos.some((p) => this.tiene(p)); }

  /** La clave se envía por HTTPS y se compara contra empleado.clave_hash en el servidor. */
  iniciarSesion(nombreUsuario: string, clave: string): Observable<LoginRespuesta> {
    return this.api.post<LoginRespuesta>('/auth/login', { nombre_usuario: nombreUsuario, clave }, () => ({ token: 'demo', usuario: DEMO })).pipe(
      tap((r) => { this.sesion.set(r); try { sessionStorage.setItem(CLAVE, JSON.stringify(r)); } catch { /* sin almacenamiento */ } }),
    );
  }

  cerrarSesion(): void {
    this.sesion.set(null);
    try { sessionStorage.removeItem(CLAVE); } catch { /* sin almacenamiento */ }
    this.router.navigateByUrl('/login');
  }

  private restaurar(): LoginRespuesta | null {
    try { const s = sessionStorage.getItem(CLAVE); return s ? (JSON.parse(s) as LoginRespuesta) : null; } catch { return null; }
  }
}
