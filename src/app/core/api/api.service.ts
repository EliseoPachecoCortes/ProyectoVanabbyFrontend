import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, defer, of } from 'rxjs';
import { environment } from '../../../environments/environment';

type Params = Record<string, string | number | boolean | undefined | null>;


@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  readonly usaMock = environment.usarMock;

  private url(ruta: string) { return environment.apiUrl + ruta; }

  private params(p?: Params): HttpParams {
    let hp = new HttpParams();
    for (const [k, v] of Object.entries(p ?? {})) if (v !== undefined && v !== null && v !== '') hp = hp.set(k, String(v));
    return hp;
  }

  get<T>(ruta: string, mock: () => T, params?: Params): Observable<T> {
    console.log(`[GET] ${this.url(ruta)}`, JSON.stringify(params ?? {}, null, 2));
    return this.usaMock ? defer(() => of(mock())) : this.http.get<T>(this.url(ruta), { params: this.params(params) });
  }

  post<T>(ruta: string, cuerpo: unknown, mock: () => T): Observable<T> {
    console.log(`[POST] ${this.url(ruta)}`, JSON.stringify(cuerpo, null, 2));
    return this.usaMock ? defer(() => of(mock())) : this.http.post<T>(this.url(ruta), cuerpo);
  }

  put<T>(ruta: string, cuerpo: unknown, mock: () => T): Observable<T> {
    console.log(`[PUT] ${this.url(ruta)}`, JSON.stringify(cuerpo, null, 2));
    return this.usaMock ? defer(() => of(mock())) : this.http.put<T>(this.url(ruta), cuerpo);
  }

  patch<T>(ruta: string, cuerpo: unknown, mock: () => T): Observable<T> {
    console.log(`[PATCH] ${this.url(ruta)}`, JSON.stringify(cuerpo, null, 2));
    return this.usaMock ? defer(() => of(mock())) : this.http.patch<T>(this.url(ruta), cuerpo);
  }

  delete<T>(ruta: string, mock: () => T): Observable<T> {
    console.log(`[DELETE] ${this.url(ruta)}`);
    return this.usaMock ? defer(() => of(mock())) : this.http.delete<T>(this.url(ruta));
  }
}
