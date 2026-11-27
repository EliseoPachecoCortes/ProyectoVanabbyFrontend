import { Component, OnInit, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MonedaPipe } from '../../../core/fecha-actual.pipe';
import { ClientePedido, ItemPedido, ModalidadPedido, Pedido, PedidoForm, ProductoPedido } from '../../../core/models/pedidos.models';
import { aISO } from '../../../core/utils/fechas';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';
import { COSTO_ENVIO } from '../pedidos.service';

const CLIENTE_VACIO: ClientePedido = { id: 0, nombre: '', telefono: '', direccionId: null, calle: '', numExt: '', numInt: '', colonia: '', municipio: '', estado: '', cp: '' };

@Component({
  selector: 'app-pedido-form-modal',
  imports: [FormsModule, MonedaPipe, VbModalComponent],
  templateUrl: './pedido-form-modal.component.html',
})
export class PedidoFormModalComponent implements OnInit {
  pedido = input<Pedido | null>(null);
  clientes = input.required<ClientePedido[]>();
  productos = input.required<ProductoPedido[]>();
  prioridades = input.required<string[]>();
  guardado = output<PedidoForm>();
  cerrar = output<void>();

  buscar = signal('');
  clienteSel = signal('');
  modalidad = '';
  modalidadSig = signal('');
  fecha = '';
  hora = '';
  prioridad = 'Normal';
  prodSel = 0;
  cantidad = 1;
  borrador = signal<ItemPedido[]>([]);
  fechaMin = '';

  /** Siempre vacío: no se usa para bloquear el envío, solo para que el template compile. */
  errores = signal<Record<string, string>>({});

  clientesFiltrados = computed(() => this.clientes().filter((c) => c.nombre.toLowerCase().includes(this.buscar().toLowerCase())));
  clienteActual = computed(() => this.clientes().find((c) => c.id === Number(this.clienteSel())) ?? CLIENTE_VACIO);
  subtotalBorrador = computed(() => this.borrador().reduce((s, i) => s + i.precio * i.cantidad, 0));
  envioBorrador = computed(() => (this.modalidadSig() === 'A domicilio' ? COSTO_ENVIO : 0));
  totalBorrador = computed(() => this.subtotalBorrador() + this.envioBorrador());

  ngOnInit() {
    const p = this.pedido();
    this.clienteSel.set(p ? String(p.clienteId) : '');
    this.modalidad = p?.modalidad ?? '';
    this.modalidadSig.set(this.modalidad);
    this.fecha = p?.fecha ?? '';
    this.hora = p?.hora ?? '';
    this.prioridad = p?.prioridad ?? (this.prioridades().includes('Normal') ? 'Normal' : this.prioridades()[0] ?? '');
    this.prodSel = this.productos()[0]?.id ?? 0;
    this.borrador.set(p ? p.items.map((i) => ({ ...i })) : []);
    this.fechaMin = p ? '' : aISO(new Date());
  }

  producto(id: number) { return this.productos().find((p) => p.id === id); }

  agregarProducto() {
    const prod = this.producto(Number(this.prodSel));
    if (!prod) return;
    const cantidad = Math.max(1, parseInt(String(this.cantidad), 10) || 1);
    const lista = this.borrador().map((i) => ({ ...i }));
    const ex = lista.find((i) => i.productoId === prod.id);
    if (ex) ex.cantidad += cantidad; else lista.push({ productoId: prod.id, cantidad, precio: prod.precio });
    this.borrador.set(lista);
    this.cantidad = 1;
  }
  quitar(idx: number) { this.borrador.update((l) => l.filter((_, i) => i !== idx)); }

  /** Sin validaciones bloqueantes: el JSON se arma y se emite siempre, con o sin datos. */
  guardar() {
    const payload: PedidoForm = {
      clienteId: Number(this.clienteSel()), fecha: this.fecha, hora: this.hora, modalidad: this.modalidad as ModalidadPedido,
      prioridad: this.prioridad, items: this.borrador().map((i) => ({ ...i })),
    };
    console.log('[PEDIDOS] JSON:', JSON.stringify(payload, null, 2));
    this.guardado.emit(payload);
  }
}
