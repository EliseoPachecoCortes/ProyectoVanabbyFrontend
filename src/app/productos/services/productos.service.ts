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
import { Categoria, Identificador, Producto } from '../models/producto.model';

/**
 * Productos y categorías. Las rutas salen de RUTAS_API.productos (core/api/api.config.ts).
 * Alta y edición se envían como FormData (multipart) porque incluyen la imagen.
 */
@Injectable({ providedIn: 'root' })
export class ProductosService {
  private readonly http = inject(HttpClient);
  private readonly rutas = RUTAS_API.productos;

  listarProductos(): Observable<Producto[]> {
    return this.http.get<unknown>(urlApi(this.rutas.base), OPCIONES_HTTP).pipe(
      map((datos) => extraerLista<Producto>(datos, 'El servidor devolvió un catálogo inválido.')),
      catchError((error: unknown) => convertirError(error)),
    );
  }

  listarCategorias(): Observable<Categoria[]> {
    return this.http.get<unknown>(urlApi(this.rutas.categorias), OPCIONES_HTTP).pipe(
      map((datos) => extraerLista<Categoria>(datos, 'El servidor devolvió categorías inválidas.')),
      catchError((error: unknown) => convertirError(error)),
    );
  }

  guardar(datos: FormData, productoId?: Identificador): Observable<RespuestaOperacion> {
    const cuerpo = limpiarFormData(datos);

    const peticion = productoId !== undefined
      ? this.http.put<unknown>(urlApi(this.rutas.porId(productoId)), cuerpo, OPCIONES_HTTP_ESCRITURA)
      : this.http.post<unknown>(urlApi(this.rutas.base), cuerpo, OPCIONES_HTTP_ESCRITURA);

    return peticion.pipe(
      map((respuesta) => normalizarOperacion(respuesta)),
      catchError((error: unknown) => convertirError(error)),
    );
  }

  eliminar(productoId: Identificador): Observable<RespuestaOperacion> {
    return this.http.delete<unknown>(urlApi(this.rutas.porId(productoId)), OPCIONES_HTTP_ESCRITURA).pipe(
      map((respuesta) => normalizarOperacion(respuesta)),
      catchError((error: unknown) => convertirError(error)),
    );
  }
}
