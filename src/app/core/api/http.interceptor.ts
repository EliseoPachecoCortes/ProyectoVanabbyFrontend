// K.I.S.S: Keep on simple stupid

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
                    mostrarEstado(error.status);
                }
            }
        })
    );
};
