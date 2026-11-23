import { Injectable, inject, signal } from '@angular/core';
import { map, tap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { ingredientesMock } from '../../core/mock/almacen.mock';
import { comprasMock, proveedoresMock } from '../../core/mock/compras.mock';
import { separarNumero, unirNumero } from '../../core/utils/direccion';
import { AlmacenService } from '../almacen/almacen.service';
import * as i0 from "@angular/core";
// ---------- Mapeos API <-> pantalla ----------
export function aProveedor(r) {
    const [numExt, numInt] = separarNumero(r.numero);
    return {
        id: r.proveedor_id, nombre: r.nombre, contacto: r.contacto_nombre ?? '', telefono: r.telefono ?? '', correo: r.correo ?? '',
        notas: r.notas ?? '', calle: r.calle ?? '', numExt, numInt, colonia: r.colonia ?? '', municipio: r.ciudad ?? '',
        estado: r.estado_geo ?? '', cp: r.cp ?? '',
    };
}
const aCuerpoProveedor = (f) => ({
    nombre: f.nombre, contacto_nombre: f.contacto || null, telefono: f.telefono, correo: f.correo, notas: f.notas || null,
    direccion: { calle: f.calle, numero: unirNumero(f.numExt, f.numInt), colonia: f.colonia, ciudad: f.municipio, estado_geo: f.estado, cp: f.cp, es_principal: 1 },
});
export function aCompra(r) {
    return {
        id: r.compra_id, proveedorId: r.proveedor_id, proveedor: r.nombre_proveedor, creadaEn: r.creado_en, fechaEsperada: r.fecha_esperada?.slice(0, 10) ?? null,
        estado: r.nombre_estado, total: Number(r.total),
        detalles: r.detalles.map((d) => ({
            ingredienteId: d.ingrediente_id, nombre: d.nombre_ingrediente, cantidad: Number(d.cantidad),
            precioUnitario: Number(d.precio_unitario), subtotal: Number(d.subtotal),
        })),
    };
}
/** Proveedores, órdenes de compra y recepción de mercancía. El catálogo de insumos viene de AlmacenService. */
export class ComprasService {
    api = inject(ApiService);
    almacen = inject(AlmacenService);
    proveedores = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "proveedores" }] : /* istanbul ignore next */ []));
    compras = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "compras" }] : /* istanbul ignore next */ []));
    cargar() {
        this.almacen.cargar();
        this.api.get('/proveedores', () => proveedoresMock.map((p) => ({ ...p })))
            .subscribe((l) => this.proveedores.set(l.map(aProveedor)));
        this.api.get('/compras', () => comprasMock.map((c) => ({ ...c })))
            .subscribe((l) => this.compras.set(l.map(aCompra).sort((a, b) => b.id - a.id)));
    }
    // ---------- Proveedores ----------
    /** POST /proveedores  |  PUT /proveedores/:id  (proveedor + direccion_proveedor en una transacción). */
    guardarProveedor(id, f) {
        const cuerpo = aCuerpoProveedor(f);
        const mock = (pid) => ({
            proveedor_id: pid, nombre: f.nombre, contacto_nombre: f.contacto || null, telefono: f.telefono, correo: f.correo, notas: f.notas || null,
            calle: f.calle, numero: unirNumero(f.numExt, f.numInt), colonia: f.colonia, ciudad: f.municipio, estado_geo: f.estado, cp: f.cp,
        });
        const peticion = id
            ? this.api.put(`/proveedores/${id}`, cuerpo, () => { const i = proveedoresMock.findIndex((p) => p.proveedor_id === id); return (proveedoresMock[i] = mock(id)); })
            : this.api.post('/proveedores', cuerpo, () => { const n = mock(Math.max(0, ...proveedoresMock.map((p) => p.proveedor_id)) + 1); proveedoresMock.push(n); return n; });
        return peticion.pipe(map(aProveedor), tap((p) => this.proveedores.update((l) => (id ? l.map((x) => (x.id === id ? p : x)) : [...l, p]))));
    }
    /** DELETE /proveedores/:id  (el servidor rechaza si el proveedor ya tiene compras). */
    eliminarProveedor(id) {
        return this.api.delete(`/proveedores/${id}`, () => {
            const i = proveedoresMock.findIndex((p) => p.proveedor_id === id);
            if (i >= 0)
                proveedoresMock.splice(i, 1);
            return null;
        }).pipe(tap(() => this.proveedores.update((l) => l.filter((p) => p.id !== id))));
    }
    // ---------- Compras ----------
    /**
     * POST /compras  -> compra (estado Pendiente) + detalle_compra. NO modifica existencias:
     * éstas aumentan hasta que la compra se recibe (ver recibir()).
     */
    registrar(proveedorId, fechaEsperada, lineas) {
        const insumos = this.almacen.insumos();
        const detalles = lineas.map((l) => {
            const i = insumos.find((x) => x.id === l.ingredienteId);
            return { ingrediente_id: l.ingredienteId, cantidad: l.cantidad, precio_unitario: i.costo };
        });
        const proveedor = this.proveedores().find((p) => p.id === proveedorId);
        return this.api.post('/compras', { proveedor_id: proveedorId, fecha_esperada: fechaEsperada, detalles }, () => {
            const nueva = {
                compra_id: Math.max(0, ...comprasMock.map((c) => c.compra_id)) + 1, proveedor_id: proveedorId, nombre_proveedor: proveedor.nombre,
                creado_en: new Date().toISOString(), fecha_esperada: fechaEsperada, nombre_estado: 'Pendiente',
                total: detalles.reduce((s, d) => s + d.cantidad * d.precio_unitario, 0),
                detalles: detalles.map((d) => ({
                    ingrediente_id: d.ingrediente_id, nombre_ingrediente: insumos.find((x) => x.id === d.ingrediente_id).nombre,
                    cantidad: d.cantidad, precio_unitario: d.precio_unitario, subtotal: d.cantidad * d.precio_unitario,
                })),
            };
            comprasMock.push(nueva);
            return nueva;
        }).pipe(map(aCompra), tap((c) => this.compras.update((l) => [c, ...l])));
    }
    /**
     * POST /compras/:id/recibir  -> en UNA transacción: estado Recibida + un lote_inventario por renglón
     * (numero_lote, cantidad del detalle, fecha_caducidad). Después se recargan las existencias.
     */
    recibir(id, lotes) {
        return this.api.post(`/compras/${id}/recibir`, { lotes: lotes.map((l) => ({ ingrediente_id: l.ingredienteId, numero_lote: l.numeroLote, fecha_caducidad: l.fechaCaducidad || null })) }, () => {
            const c = comprasMock.find((x) => x.compra_id === id);
            c.nombre_estado = 'Recibida';
            for (const d of c.detalles) {
                const ing = ingredientesMock.find((r) => r.ingrediente_id === d.ingrediente_id);
                if (!ing)
                    continue;
                ing.existencia = Number(ing.existencia ?? 0) + Number(d.cantidad);
                const cad = lotes.find((l) => l.ingredienteId === d.ingrediente_id)?.fechaCaducidad;
                if (cad && (!ing.proxima_caducidad || cad < ing.proxima_caducidad))
                    ing.proxima_caducidad = cad;
            }
            return c;
        }).pipe(map(aCompra), tap((c) => { this.cambiarEstadoLocal(c.id, c.estado); this.almacen.cargar(); }));
    }
    /** PATCH /compras/:id  { estado: 'Cancelada' }  (solo si sigue Pendiente). */
    cancelar(id) {
        return this.api.patch(`/compras/${id}`, { estado: 'Cancelada' }, () => { comprasMock.find((c) => c.compra_id === id).nombre_estado = 'Cancelada'; return null; })
            .pipe(tap(() => this.cambiarEstadoLocal(id, 'Cancelada')));
    }
    cambiarEstadoLocal(id, estado) {
        this.compras.update((l) => l.map((c) => (c.id === id ? { ...c, estado } : c)));
    }
    static ɵfac = function ComprasService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ComprasService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: ComprasService, factory: ComprasService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ComprasService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
