import { Injectable, computed, inject, signal } from '@angular/core';
import { map, tap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { ingredientesMock, unidadesMock } from '../../core/mock/almacen.mock';
import { CATEGORIAS_INSUMO } from '../../core/models/almacen.models';
import { DIAS_POR_CADUCAR, calcularEstado } from '../../core/utils/inventario';
import { diasPara } from '../../core/utils/fechas';
import * as i0 from "@angular/core";
/** Convierte la fila de la API (snake_case / numeric como string) al modelo de pantalla. */
export function aInsumo(r) {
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
export class AlmacenService {
    api = inject(ApiService);
    categorias = CATEGORIAS_INSUMO;
    insumos = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "insumos" }] : /* istanbul ignore next */ []));
    unidades = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "unidades" }] : /* istanbul ignore next */ []));
    cargando = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cargando" }] : /* istanbul ignore next */ []));
    resumen = computed(() => {
        const l = this.insumos();
        return {
            total: l.length,
            bajo: l.filter((i) => i.estado !== 'Disponible').length,
            porCaducar: l.filter((i) => i.porCaducar || i.caducado).length,
        };
    }, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "resumen" }] : /* istanbul ignore next */ []));
    /** GET /ingredientes/existencias  (+ GET /unidades-medida la primera vez). */
    cargar() {
        this.cargando.set(true);
        this.api.get('/ingredientes/existencias', () => ingredientesMock.map((r) => ({ ...r })))
            .pipe(map((l) => l.map(aInsumo)))
            .subscribe({ next: (l) => { this.insumos.set(l); this.cargando.set(false); }, error: () => this.cargando.set(false) });
        if (!this.unidades().length) {
            this.api.get('/unidades-medida', () => unidadesMock)
                .subscribe((l) => this.unidades.set(l.map((u) => ({ id: u.unidad_medida_id, simbolo: u.simbolo, descripcion: u.descripcion ?? '' }))));
        }
    }
    /** POST /ingredientes  -> crea ingrediente y, si hay cantidad inicial, su primer lote_inventario. */
    crear(f) {
        const cuerpo = this.aCuerpo(f);
        return this.api.post('/ingredientes', cuerpo, () => {
            const fila = this.aFilaMock(Math.max(0, ...ingredientesMock.map((r) => r.ingrediente_id)) + 1, f);
            ingredientesMock.push(fila);
            return fila;
        }).pipe(map(aInsumo), tap((i) => this.insumos.update((l) => [...l, i])));
    }
    /** PUT /ingredientes/:id  (la existencia se ajusta en el servidor como movimiento de lote). */
    actualizar(id, f) {
        return this.api.put(`/ingredientes/${id}`, this.aCuerpo(f), () => {
            const i = ingredientesMock.findIndex((r) => r.ingrediente_id === id);
            ingredientesMock[i] = this.aFilaMock(id, f);
            return ingredientesMock[i];
        }).pipe(map(aInsumo), tap((n) => this.insumos.update((l) => l.map((x) => (x.id === id ? n : x)))));
    }
    /** DELETE /ingredientes/:id  (el servidor rechaza si tiene recetas, compras o lotes asociados). */
    eliminar(id) {
        return this.api.delete(`/ingredientes/${id}`, () => {
            const i = ingredientesMock.findIndex((r) => r.ingrediente_id === id);
            if (i >= 0)
                ingredientesMock.splice(i, 1);
            return null;
        }).pipe(tap(() => this.insumos.update((l) => l.filter((x) => x.id !== id))));
    }
    aCuerpo(f) {
        return {
            nombre: f.nombre.trim(), categoria: f.categoria, unidad_medida_id: f.unidadId, stock_minimo: f.minimo,
            costo_por_unidad: f.costo ?? 0, cantidad: f.cantidad, fecha_caducidad: f.caducidad || null,
        };
    }
    aFilaMock(id, f) {
        const u = unidadesMock.find((x) => x.unidad_medida_id === f.unidadId);
        return {
            ingrediente_id: id, nombre: f.nombre.trim(), categoria: f.categoria, unidad_medida_id: u.unidad_medida_id, simbolo: u.simbolo,
            costo_por_unidad: f.costo ?? 0, stock_minimo: f.minimo, existencia: f.cantidad, proxima_caducidad: f.caducidad || null,
        };
    }
    static ɵfac = function AlmacenService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AlmacenService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AlmacenService, factory: AlmacenService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AlmacenService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
