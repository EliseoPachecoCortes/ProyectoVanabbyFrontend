import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { Cliente, Identificador } from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClientesService {
  private readonly http = inject(HttpClient);
  private readonly apiClientes = '/api/clientes';

  listar(): Observable<Cliente[]> {
    return this.http.get<unknown>(this.apiClientes, { withCredentials: true }).pipe(
      map((datos) => {
        if (!Array.isArray(datos)) {
          throw new Error('El servidor devolvió datos de clientes inválidos.');
        }

        return datos as Cliente[];
      }),
      catchError((error: unknown) => this.convertirError(error)),
    );
  }

  guardar(datos: FormData, clienteId?: Identificador): Observable<unknown> {
    const opciones = { withCredentials: true };

    if (clienteId !== undefined) {
      const ruta = `${this.apiClientes}/${encodeURIComponent(String(clienteId))}`;
      return this.http.put(ruta, datos, opciones).pipe(
        catchError((error: unknown) => this.convertirError(error)),
      );
    }

    return this.http.post(this.apiClientes, datos, opciones).pipe(
      catchError((error: unknown) => this.convertirError(error)),
    );
  }

  eliminar(clienteId: Identificador): Observable<unknown> {
    const ruta = `${this.apiClientes}/${encodeURIComponent(String(clienteId))}`;
    return this.http.delete(ruta, { withCredentials: true }).pipe(
      catchError((error: unknown) => this.convertirError(error)),
    );
  }

  private convertirError(error: unknown): Observable<never> {
    if (error instanceof HttpErrorResponse) {
      const mensajeBackend = error.error && typeof error.error === 'object'
        ? (error.error as { mensaje?: unknown }).mensaje
        : null;

      const mensaje = typeof mensajeBackend === 'string'
        ? mensajeBackend
        : `El servidor respondió con el código ${error.status}.`;

      return throwError(() => new Error(mensaje));
    }

    return throwError(() => error instanceof Error ? error : new Error('Ocurrió un error inesperado.'));
  }
}
