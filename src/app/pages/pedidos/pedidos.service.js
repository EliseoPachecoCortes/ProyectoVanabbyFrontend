import { Injectable, inject, signal } from '@angular/core';
import { forkJoin, map, tap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { clientesMock, estadosPedidoMock, pedidosMock, prioridadesMock, productosMock } from '../../core/mock/pedidos.mock';
import { separarNumero } from '../../core/utils/direccion';
import * as i0 from "@angular/core";
/** Tarifa de envío a domicilio. En BD queda registrada por pedido en envio.costo_envio. */
export const COSTO_ENVIO = 40;
// ---------- Mapeos API -> pantalla ----------
export function aPedido(r) {
    const [fecha, resto] = (r.fecha_entrega_programada ?? r.fecha_pedido).split('T');
    const items = r.detalles.map((d) => ({ productoId: d.producto_id, cantidad: d.cantidad, precio: Number(d.precio_unitario) }));
    const subtotal = items.reduce((s, i) => s + i.precio * i.cantidad, 0);
    const costoEnvio = r.envio ? Number(r.envio.costo_envio) : 0;
    return {
        id: r.pedido_id, folio: 'PED-' + r.pedido_id, clienteId: r.cliente_id, cliente: r.nombre_cliente,
        fecha, hora: (resto ?? '00:00').slice(0, 5),
        modalidad: r.envio ? 'A domicilio' : 'Recoger en tienda', estado: r.estado_pedido, prioridad: r.nombre_prioridad,
        items, subtotal, costoEnvio, total: subtotal + costoEnvio,
        motivoCancelacion: r.motivo_cancelacion ?? undefined, comentario: r.comentario_cancelacion ?? undefined,
    };
}
export function aCliente(r) {
    const [numExt, numInt] = separarNumero(r.numero);
    return {
        id: r.cliente_id, nombre: [r.nombre, r.ap_paterno, r.ap_materno].filter(Boolean).join(' '), telefono: r.telefono ?? '',
        direccionId: r.direccion_id, calle: r.calle ?? '', numExt, numInt, colonia: r.colonia ?? '', municipio: r.ciudad ?? '', estado: r.estado_geo ?? '', cp: r.cp ?? '',
    };
}
/** Pedidos y catálogos que necesita la pantalla. */
export class PedidosService {
    api = inject(ApiService);
    pedidos = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pedidos" }] : /* istanbul ignore next */ []));
    clientes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "clientes" }] : /* istanbul ignore next */ []));
    productos = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "productos" }] : /* istanbul ignore next */ []));
    estados = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "estados" }] : /* istanbul ignore next */ []));
    prioridades = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "prioridades" }] : /* istanbul ignore next */ []));
    cargando = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "cargando" }] : /* istanbul ignore next */ []));
    idEstado = (n) => estadosPedidoMock.find((e) => e.nombre_estado === n).estado_pedido_id;
    idPrioridad = (n) => prioridadesMock.find((p) => p.nombre_prioridad === n).prioridad_id;
    /** GET /pedidos (vista_pedidos + detalle_venta + envio) y los catálogos. */
    cargar() {
        this.cargando.set(true);
        forkJoin({
            pedidos: this.api.get('/pedidos', () => pedidosMock.map((p) => ({ ...p }))),
            clientes: this.api.get('/clientes/con-direccion', () => clientesMock),
            productos: this.api.get('/productos', () => productosMock),
            estados: this.api.get('/catalogos/estados-pedido', () => estadosPedidoMock),
            prioridades: this.api.get('/catalogos/prioridades', () => prioridadesMock),
        }).subscribe({
            next: (d) => {
                this.pedidos.set(d.pedidos.map(aPedido).sort((a, b) => b.id - a.id));
                this.clientes.set(d.clientes.map(aCliente));
                this.productos.set(d.productos.map((p) => ({ id: p.producto_id, nombre: p.nombre, precio: Number(p.precio) })));
                this.estados.set(d.estados.map((e) => e.nombre_estado));
                this.prioridades.set(d.prioridades.map((p) => p.nombre_prioridad));
                this.cargando.set(false);
            },
            error: () => this.cargando.set(false),
        });
    }
    cliente(id) { return this.clientes().find((c) => c.id === id); }
    producto(id) { return this.productos().find((p) => p.id === id); }
    /**
     * POST /pedidos. En UNA transacción el servidor crea: pedido (Pendiente, empleado del token) + venta +
     * detalle_venta (con el precio vigente de producto) + envio si es a domicilio.
     */
    crear(f) {
        return this.api.post('/pedidos', this.aCuerpo(f), () => {
            const n = this.aFilaMock(Math.max(0, ...pedidosMock.map((p) => p.pedido_id)) + 1, f, 'Pendiente');
            pedidosMock.push(n);
            return n;
        }).pipe(map(aPedido), tap((p) => this.pedidos.update((l) => [p, ...l])));
    }
    /** PUT /pedidos/:id  (reemplaza los renglones de detalle_venta y la fila de envio). */
    actualizar(id, f) {
        return this.api.put(`/pedidos/${id}`, this.aCuerpo(f), () => {
            const i = pedidosMock.findIndex((p) => p.pedido_id === id);
            pedidosMock[i] = this.aFilaMock(id, f, pedidosMock[i].estado_pedido);
            return pedidosMock[i];
        }).pipe(map(aPedido), tap((p) => this.reemplazar(p)));
    }
    /** PATCH /pedidos/:id/estado  { estado_pedido_id } */
    cambiarEstado(id, estado) {
        return this.api.patch(`/pedidos/${id}/estado`, { estado_pedido_id: this.idEstado(estado) }, () => {
            const r = pedidosMock.find((p) => p.pedido_id === id);
            r.estado_pedido = estado;
            r.estado_pedido_id = this.idEstado(estado);
            return r;
        }).pipe(map(aPedido), tap((p) => this.reemplazar(p)));
    }
    /** PATCH /pedidos/:id/prioridad  { prioridad_id } */
    cambiarPrioridad(id, prioridad) {
        return this.api.patch(`/pedidos/${id}/prioridad`, { prioridad_id: this.idPrioridad(prioridad) }, () => {
            const r = pedidosMock.find((p) => p.pedido_id === id);
            r.nombre_prioridad = prioridad;
            r.prioridad_id = this.idPrioridad(prioridad);
            return r;
        }).pipe(map(aPedido), tap((p) => this.reemplazar(p)));
    }
    /** POST /pedidos/:id/cancelar  { motivo, comentario }  (requiere la tabla de cancelación: MIGRACION_BD.sql). */
    cancelar(id, c) {
        return this.api.post(`/pedidos/${id}/cancelar`, c, () => {
            const r = pedidosMock.find((p) => p.pedido_id === id);
            r.estado_pedido = 'Cancelado';
            r.estado_pedido_id = this.idEstado('Cancelado');
            r.motivo_cancelacion = c.motivo;
            r.comentario_cancelacion = c.comentario;
            return r;
        }).pipe(map(aPedido), tap((p) => this.reemplazar(p)));
    }
    reemplazar(p) { this.pedidos.update((l) => l.map((x) => (x.id === p.id ? p : x))); }
    aCuerpo(f) {
        const dir = this.cliente(f.clienteId)?.direccionId ?? null;
        return {
            cliente_id: f.clienteId, prioridad_id: this.idPrioridad(f.prioridad), fecha_entrega_programada: `${f.fecha}T${f.hora}`,
            detalles: f.items.map((i) => ({ producto_id: i.productoId, cantidad: i.cantidad })),
            envio: f.modalidad === 'A domicilio' ? { direccion_id: dir, costo_envio: COSTO_ENVIO } : null,
        };
    }
    aFilaMock(id, f, estado) {
        const modalidad = f.modalidad;
        return {
            pedido_id: id, cliente_id: f.clienteId, nombre_cliente: this.cliente(f.clienteId)?.nombre ?? '',
            estado_pedido_id: this.idEstado(estado), estado_pedido: estado, prioridad_id: this.idPrioridad(f.prioridad), nombre_prioridad: f.prioridad,
            fecha_pedido: new Date().toISOString(), fecha_entrega_programada: `${f.fecha}T${f.hora}:00`, venta_id: id,
            detalles: f.items.map((i) => ({ producto_id: i.productoId, cantidad: i.cantidad, precio_unitario: i.precio })),
            envio: modalidad === 'A domicilio' ? { envio_id: id, direccion_id: this.cliente(f.clienteId)?.direccionId ?? 0, costo_envio: COSTO_ENVIO } : null,
        };
    }
    static ɵfac = function PedidosService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PedidosService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: PedidosService, factory: PedidosService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PedidosService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
