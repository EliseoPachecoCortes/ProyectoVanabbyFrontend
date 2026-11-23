import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../auth/auth.service';
import { VanabbyService } from '../vanabby.service';

/** Adjunta el token de sesión a cada petición a la API. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  return next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req);
};

/** Muestra un aviso uniforme cuando la API responde con error. */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const v = inject(VanabbyService);
  const auth = inject(AuthService);
  return next(req).pipe(
    catchError((e: HttpErrorResponse) => {
      if (e.status === 401) auth.cerrarSesion();
      else v.toast(e.error?.mensaje ?? (e.status === 0 ? 'No hay conexión con el servidor.' : 'Ocurrió un error en el servidor.'), 'error');
      return throwError(() => e);
    }),
  );
};
