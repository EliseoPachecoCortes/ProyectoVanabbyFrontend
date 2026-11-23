import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { ingredientesMock, unidadesMock } from '../../core/mock/almacen.mock';
import { IngredienteExistenciaApi, Insumo, InsumoForm, UnidadMedida, UnidadMedidaApi, CATEGORIAS_INSUMO } from '../../core/models/almacen.models';
import { DIAS_POR_CADUCAR, calcularEstado } from '../../core/utils/inventario';
import { diasPara } from '../../core/utils/fechas';

/** Convierte la fila de la API (snake_case / numeric como string) al modelo de pantalla. */
export function aInsumo(r: IngredienteExistenciaApi): Insumo {
  const existencia = Number(r.existencia ?? 0);
  const minimo = Number(r.stock_minimo ?? 0);
  const dias = r.proxima_caducidad ? diasPara(r.proxima_caducidad) : null;
  return {
    id: r.ingrediente_id, nombre: r.nombre, categoria: r.categoria ?? 'Otros',
    unidadId: r.unidad_medida_id, unidad: r.simbolo,
    existencia, minimo, costo: Number(r.costo_por_unidad ?? 0),
    caducidad: r.proxima_caducidad?.slice(0, 10) ?? null,
    estado: calcularEstado(existencia, minimo),
    caducado: dias !== null && dias < 0,
    porCaducar: dias !== null && dias >= 0 && dias <= DIAS_POR_CADUCAR,
  };
}

/** Datos de ingredientes y existencias. También lo consume Compras (catálogo y recepción). */
@Injectable({ providedIn: 'root' })
export class AlmacenService {
  private api = inject(ApiService);

  readonly categorias = CATEGORIAS_INSUMO;
  readonly insumos = signal<Insumo[]>([]);
  readonly unidades = signal<UnidadMedida[]>([]);
  readonly cargando = signal(false);

  readonly resumen = computed(() => {
    const l = this.insumos();
    return {
      total: l.length,
      bajo: l.filter((i) => i.estado !== 'Disponible').length,
      porCaducar: l.filter((i) => i.porCaducar || i.caducado).length,
    };
  });

  /** GET /ingredientes/existencias  (+ GET /unidades-medida la primera vez). */
  cargar(): void {
    this.cargando.set(true);
    this.api.get<IngredienteExistenciaApi[]>('/ingredientes/existencias', () => ingredientesMock.map((r) => ({ ...r })))
      .pipe(map((l) => l.map(aInsumo)))
      .subscribe({ next: (l) => { this.insumos.set(l); this.cargando.set(false); }, error: () => this.cargando.set(false) });
    if (!this.unidades().length) {
      this.api.get<UnidadMedidaApi[]>('/unidades-medida', () => unidadesMock)
        .subscribe((l) => this.unidades.set(l.map((u) => ({ id: u.unidad_medida_id, simbolo: u.simbolo, descripcion: u.descripcion ?? '' }))));
    }
  }

  /** POST /ingredientes  -> crea ingrediente y, si hay cantidad inicial, su primer lote_inventario. */
  crear(f: InsumoForm): Observable<Insumo> {
    const cuerpo = this.aCuerpo(f);
    return this.api.post<IngredienteExistenciaApi>('/ingredientes', cuerpo, () => {
      const fila = this.aFilaMock(Math.max(0, ...ingredientesMock.map((r) => r.ingrediente_id)) + 1, f);
      ingredientesMock.push(fila);
      return fila;
    }).pipe(map(aInsumo), tap((i) => this.insumos.update((l) => [...l, i])));
  }

  /** PUT /ingredientes/:id  (la existencia se ajusta en el servidor como movimiento de lote). */
  actualizar(id: number, f: InsumoForm): Observable<Insumo> {
    return this.api.put<IngredienteExistenciaApi>(`/ingredientes/${id}`, this.aCuerpo(f), () => {
      const i = ingredientesMock.findIndex((r) => r.ingrediente_id === id);
      ingredientesMock[i] = this.aFilaMock(id, f);
      return ingredientesMock[i];
    }).pipe(map(aInsumo), tap((n) => this.insumos.update((l) => l.map((x) => (x.id === id ? n : x)))));
  }

  /** DELETE /ingredientes/:id  (el servidor rechaza si tiene recetas, compras o lotes asociados). */
  eliminar(id: number): Observable<unknown> {
    return this.api.delete(`/ingredientes/${id}`, () => {
      const i = ingredientesMock.findIndex((r) => r.ingrediente_id === id);
      if (i >= 0) ingredientesMock.splice(i, 1);
      return null;
    }).pipe(tap(() => this.insumos.update((l) => l.filter((x) => x.id !== id))));
  }

  private aCuerpo(f: InsumoForm) {
    return {
      nombre: f.nombre.trim(), categoria: f.categoria, unidad_medida_id: f.unidadId, stock_minimo: f.minimo,
      costo_por_unidad: f.costo ?? 0, cantidad: f.cantidad, fecha_caducidad: f.caducidad || null,
    };
  }
  private aFilaMock(id: number, f: InsumoForm): IngredienteExistenciaApi {
    const u = unidadesMock.find((x) => x.unidad_medida_id === f.unidadId)!;
    return {
      ingrediente_id: id, nombre: f.nombre.trim(), categoria: f.categoria, unidad_medida_id: u.unidad_medida_id, simbolo: u.simbolo,
      costo_por_unidad: f.costo ?? 0, stock_minimo: f.minimo, existencia: f.cantidad, proxima_caducidad: f.caducidad || null,
    };
  }
}
