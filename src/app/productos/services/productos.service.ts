import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { Categoria, Identificador, Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private readonly http = inject(HttpClient);
  private readonly apiProductos = '/api/productos';
  private readonly apiCategorias = '/api/categorias';

  listarProductos(): Observable<Producto[]> {
    return this.http.get<unknown>(this.apiProductos, { withCredentials: true }).pipe(
      map((datos) => {
        if (!Array.isArray(datos)) {
          throw new Error('El servidor devolvió un catálogo inválido.');
        }
        return datos as Producto[];
      }),
      catchError((error: unknown) => this.convertirError(error)),
    );
  }

  listarCategorias(): Observable<Categoria[]> {
    return this.http.get<unknown>(this.apiCategorias, { withCredentials: true }).pipe(
      map((datos) => {
        if (!Array.isArray(datos)) {
          throw new Error('El servidor devolvió categorías inválidas.');
        }
        return datos as Categoria[];
      }),
      catchError((error: unknown) => this.convertirError(error)),
    );
  }

  guardar(datos: FormData, productoId?: Identificador): Observable<unknown> {
    const opciones = { withCredentials: true };
    if (productoId !== undefined) {
      const ruta = `${this.apiProductos}/${encodeURIComponent(String(productoId))}`;
      return this.http.put(ruta, datos, opciones).pipe(
        catchError((error: unknown) => this.convertirError(error)),
      );
    }

    return this.http.post(this.apiProductos, datos, opciones).pipe(
      catchError((error: unknown) => this.convertirError(error)),
    );
  }

  eliminar(productoId: Identificador): Observable<unknown> {
    const ruta = `${this.apiProductos}/${encodeURIComponent(String(productoId))}`;
    return this.http.delete(ruta, { withCredentials: true }).pipe(
      catchError((error: unknown) => this.convertirError(error)),
    );
  }

  private convertirError(error: unknown): Observable<never> {
    if (error instanceof HttpErrorResponse) {
      const mensajeBackend = error.error && typeof error.error === 'object'
        ? (error.error as { mensaje?: unknown }).mensaje
        : null;
      return throwError(() => new Error(
        typeof mensajeBackend === 'string'
          ? mensajeBackend
          : `El servidor respondió con el código ${error.status}.`,
      ));
    }

    return throwError(() => error instanceof Error ? error : new Error('Ocurrió un error inesperado.'));
  }
}
