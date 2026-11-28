// K.I.S.S: Keep on simple stupid
import { registrarJsonCifrado } from '../../core/utils/cifrado';
import { Component, OnInit, ViewEncapsulation, inject, signal } from '@angular/core';
import { AuthService } from '../../core/auth/auth.service';
import { CancelacionForm, Pedido, PedidoForm } from '../../core/models/pedidos.models';
import { VanabbyService } from '../../core/vanabby.service';
import { VbShellComponent } from '../../shared/ui/vb-shell.component';
import { CancelarPedidoModalComponent } from './components/cancelar-pedido-modal.component';
import { ComprobanteModalComponent } from './components/comprobante-modal.component';
import { PedidoFormModalComponent } from './components/pedido-form-modal.component';
import { PedidosTablaComponent } from './components/pedidos-tabla.component';
import { PedidosService } from './pedidos.service';
import { validarCancelacion, prioridadDisponible, estadoDisponible } from './validaciones';
import { validarIdentificador } from '../../core/utils/validaciones';

/** CONTROLADOR de Pedidos: decide qué modal está abierto y traduce eventos de los componentes a llamadas al servicio. */
@Component({
  selector: 'app-pedidos',
  imports: [VbShellComponent, PedidosTablaComponent, PedidoFormModalComponent, CancelarPedidoModalComponent, ComprobanteModalComponent],
  templateUrl: './pedidos.page.html',
  styleUrl: './pedidos.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class PedidosPage implements OnInit {
  readonly svc = inject(PedidosService);
  readonly auth = inject(AuthService);
  private v = inject(VanabbyService);

  formPedido = signal<{ editando: Pedido | null } | null>(null);
  cancelando = signal<Pedido | null>(null);
  verPedido = signal<Pedido | null>(null);

  ngOnInit() { this.svc.cargar(); }

  abrirRegistro(p: Pedido | null = null) { this.formPedido.set({ editando: p }); }

  consultarPedido(p: Pedido) {
    const datos = {
      pedido: p,
      cliente: this.svc.cliente(p.clienteId) ?? null,
    };

    void registrarJsonCifrado('[PEDIDOS - Comprobante] JSON:', datos);
    this.verPedido.set(p);
    this.v.toast(`Comprobante del pedido ${p.folio} consultado.`, 'consultar');
  }

  filtrarEstado(estado: string) {
    const cantidad = this.svc.pedidos().filter((p) => !estado || p.estado === estado).length;
    this.v.toast(estado
      ? `Filtro aplicado: ${cantidad} pedido(s) con estado «${estado}».`
      : `Filtro aplicado: se muestran los ${cantidad} pedidos.`, 'consultar');
  }

  cambiarEstado(p: Pedido, valor: string) {
    if (!this.auth.tiene('PEDIDOS_GESTIONAR') ||
        !validarIdentificador(p.id) ||
        p.estado === 'Cancelado' ||
        valor === 'Cancelado' ||
        !this.svc.estados().includes(valor) ||
        !estadoDisponible(valor) ||
        !prioridadDisponible(p.prioridad)) {
      this.v.toast('El cambio de estado no es valido.', 'error');
      return;
    }

    this.svc.cambiarEstado(p.id, valor).subscribe({
      next: (n) => this.v.toast(`Estado del pedido ${n.folio} actualizado correctamente a «${n.estado}».`, 'actualizar'),
      error: () => this.svc.cargar(),
    });
  }
  cambiarPrioridad(p: Pedido, valor: string) {
    if (!this.auth.tiene('PEDIDOS_GESTIONAR') ||
        !validarIdentificador(p.id) ||
        p.estado === 'Cancelado' ||
        !this.svc.prioridades().includes(valor) ||
        !prioridadDisponible(valor) ||
        !estadoDisponible(p.estado)) {
      this.v.toast('El cambio de prioridad no es valido.', 'error');
      return;
    }

  this.svc.cambiarPrioridad(p.id, valor).subscribe({
    next: (n) => this.v.toast(`Prioridad del pedido ${n.folio} actualizada correctamente a «${n.prioridad}».`, 'actualizar'),
    error: () => this.svc.cargar(),
  });
}

  guardar(editando: Pedido | null, f: PedidoForm) {
    if (!this.auth.tiene('PEDIDOS_GESTIONAR') ||
        !prioridadDisponible(f.prioridad) ||
        (editando && (!validarIdentificador(editando.id) ||
                      editando.estado === 'Cancelado' ||
                      !estadoDisponible(editando.estado)))) {
      this.v.toast('No es posible guardar el pedido.', 'error');
      return;
    }

    const peticion = editando ? this.svc.actualizar(editando.id, f) : this.svc.crear(f);
    peticion.subscribe((p) => {
      this.formPedido.set(null);
      this.v.toast(editando
        ? `Pedido ${p.folio} actualizado correctamente. Total: ${this.v.moneda(p.total)}.`
        : `Pedido ${p.folio} registrado correctamente. Total: ${this.v.moneda(p.total)}.`, editando ? 'actualizar' : 'crear');
    });
  }

  cancelar(p: Pedido, c: CancelacionForm) {
    const error = validarCancelacion(p, c);

    if (!this.auth.tiene('PEDIDOS_GESTIONAR') || error ||
        !prioridadDisponible(p.prioridad)) {
      this.v.toast(error || 'No es posible cancelar el pedido.', 'error');
      return;
    }

    this.svc.cancelar(p.id, c).subscribe(() => { this.cancelando.set(null); this.v.toast(`Pedido ${p.folio} cancelado correctamente.`, 'eliminar'); });
  }
}
