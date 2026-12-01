import {
  HttpContextToken,
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpResponse,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { AuthService } from '../auth/auth.service';

export const MOSTRAR_EXITO_HTTP = new HttpContextToken<boolean>(() => false);

/**
 * Las peticiones que lo activen (ver OPCIONES_HTTP_ESCRITURA) no navegan a /http/:codigo ante errores
 * recuperables: el componente muestra el mensaje y conserva los datos. 401, 403, 404, 405 y 5xx siguen navegando.
 */
export const OMITIR_PANTALLA_HTTP = new HttpContextToken<boolean>(() => false);

const ERRORES_RECUPERABLES = [400, 409, 422];

export const httpInterceptor: HttpInterceptorFn = (solicitud, siguiente) => {
  const router = inject(Router);
  const auth = inject(AuthService);

  const token = auth.token();
  const reqConAuth =
    token && !solicitud.headers.has('Authorization')
      ? solicitud.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : solicitud;

  function mostrarEstado(codigo: number): void {
    const destino = `/http/${codigo}`;
    if (router.url !== destino) {
      void router.navigate(['/http', codigo]);
    }
  }

  return siguiente(reqConAuth).pipe(
    tap({
      next: (respuesta) => {
        if (
          respuesta instanceof HttpResponse &&
          respuesta.status >= 200 &&
          respuesta.status <= 299 &&
          reqConAuth.context.get(MOSTRAR_EXITO_HTTP)
        ) {
          mostrarEstado(respuesta.status);
        }
      },
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status >= 400 && error.status <= 599) {
          const esLogin = reqConAuth.url.includes('/auth/login');
          const recuperable =
            (reqConAuth.context.get(OMITIR_PANTALLA_HTTP) &&
              ERRORES_RECUPERABLES.includes(error.status)) ||
            (esLogin && (error.status === 401 || error.status === 403));

          if (!recuperable) {
            mostrarEstado(error.status);
          }
        }
      },
    }),
  );
};
