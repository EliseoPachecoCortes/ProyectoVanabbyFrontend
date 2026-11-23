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

  cambiarEstado(p: Pedido, valor: string) {
    this.svc.cambiarEstado(p.id, valor).subscribe({
      next: (n) => this.v.toast(`${n.folio}: estado → ${n.estado}`, 'ok'),
      error: () => this.svc.cargar(),
    });
  }
  cambiarPrioridad(p: Pedido, valor: string) {
    this.svc.cambiarPrioridad(p.id, valor).subscribe({ error: () => this.svc.cargar() });
  }

  guardar(editando: Pedido | null, f: PedidoForm) {
    const peticion = editando ? this.svc.actualizar(editando.id, f) : this.svc.crear(f);
    peticion.subscribe((p) => {
      this.formPedido.set(null);
      this.v.toast(editando ? `${p.folio} actualizado (${this.v.moneda(p.total)})` : `${p.folio} registrado por ${this.v.moneda(p.total)}`, 'ok');
    });
  }

  cancelar(p: Pedido, c: CancelacionForm) {
    this.svc.cancelar(p.id, c).subscribe(() => { this.cancelando.set(null); this.v.toast(`Pedido ${p.folio} cancelado.`); });
  }
}
