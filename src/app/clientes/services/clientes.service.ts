import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map } from 'rxjs';
import { OPCIONES_HTTP, OPCIONES_HTTP_ESCRITURA, RUTAS_API, urlApi } from '../../core/api/api.config';
import {
  RespuestaOperacion,
  convertirError,
  extraerLista,
  limpiarFormData,
  normalizarOperacion,
} from '../../core/api/respuesta';
import { Cliente, Identificador } from '../models/cliente.model';

/**
 * Clientes. Las rutas salen de RUTAS_API.clientes (core/api/api.config.ts).
 * Alta y edición se envían como FormData (multipart), igual que antes de esta revisión.
 */
@Injectable({ providedIn: 'root' })
export class ClientesService {
  private readonly http = inject(HttpClient);
  private readonly rutas = RUTAS_API.clientes;

  listar(): Observable<Cliente[]> {
    return this.http.get<unknown>(urlApi(this.rutas.base), OPCIONES_HTTP).pipe(
      map((datos) => extraerLista<Cliente>(datos, 'El servidor devolvió datos de clientes inválidos.')),
      catchError((error: unknown) => convertirError(error)),
    );
  }

  guardar(datos: FormData, clienteId?: Identificador): Observable<RespuestaOperacion> {
    const cuerpo = limpiarFormData(datos);

    const peticion = clienteId !== undefined
      ? this.http.put<unknown>(urlApi(this.rutas.porId(clienteId)), cuerpo, OPCIONES_HTTP_ESCRITURA)
      : this.http.post<unknown>(urlApi(this.rutas.base), cuerpo, OPCIONES_HTTP_ESCRITURA);

    return peticion.pipe(
      map((respuesta) => normalizarOperacion(respuesta)),
      catchError((error: unknown) => convertirError(error)),
    );
  }

  eliminar(clienteId: Identificador): Observable<RespuestaOperacion> {
    return this.http.delete<unknown>(urlApi(this.rutas.porId(clienteId)), OPCIONES_HTTP_ESCRITURA).pipe(
      map((respuesta) => normalizarOperacion(respuesta)),
      catchError((error: unknown) => convertirError(error)),
    );
  }
}
