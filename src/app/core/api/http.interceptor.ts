import {
    HttpContextToken,
    HttpErrorResponse,
    HttpInterceptorFn,
    HttpResponse
} from '@angular/common/http';

import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

export const MOSTRAR_EXITO_HTTP =
    new HttpContextToken<boolean>(() => false);

/**
 * Las peticiones que lo activen (ver OPCIONES_HTTP_ESCRITURA) no navegan a /http/:codigo ante errores
 * recuperables: el componente muestra el mensaje y conserva los datos. 401, 403, 404, 405 y 5xx siguen navegando.
 */
export const OMITIR_PANTALLA_HTTP =
    new HttpContextToken<boolean>(() => false);

const ERRORES_RECUPERABLES = [400, 409, 422];

export const httpInterceptor: HttpInterceptorFn = (solicitud, siguiente) => {
    const router = inject(Router);

    function mostrarEstado(codigo: number): void {
        const destino = `/http/${codigo}`;

        if (router.url !== destino) {
            void router.navigate(['/http', codigo]);
        }
    }

    return siguiente(solicitud).pipe(
        tap({
            next: (respuesta) => {
                if (
                    respuesta instanceof HttpResponse &&
                    respuesta.status >= 200 &&
                    respuesta.status <= 299 &&
                    solicitud.context.get(MOSTRAR_EXITO_HTTP)
                ) {
                    mostrarEstado(respuesta.status);
                }
            },

            error: (error: unknown) => {
                if (
                    error instanceof HttpErrorResponse &&
                    error.status >= 400 &&
                    error.status <= 599
                ) {
                    const recuperable =
                        solicitud.context.get(OMITIR_PANTALLA_HTTP) &&
                        ERRORES_RECUPERABLES.includes(error.status);

                    if (!recuperable) {
                        mostrarEstado(error.status);
                    }
                }
            }
        })
    );
};
