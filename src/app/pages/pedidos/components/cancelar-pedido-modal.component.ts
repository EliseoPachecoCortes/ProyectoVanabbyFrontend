import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CancelacionForm, MOTIVOS_CANCELACION, Pedido } from '../../../core/models/pedidos.models';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';

@Component({ selector: 'app-cancelar-pedido-modal', imports: [FormsModule, VbModalComponent], templateUrl: './cancelar-pedido-modal.component.html' })
export class CancelarPedidoModalComponent {
  pedido = input.required<Pedido>();
  confirmado = output<CancelacionForm>();
  cerrar = output<void>();
  readonly motivos = MOTIVOS_CANCELACION;
  motivo = MOTIVOS_CANCELACION[0];
  comentario = '';

  confirmar() { this.confirmado.emit({ motivo: this.motivo, comentario: this.comentario.trim() }); }
}
