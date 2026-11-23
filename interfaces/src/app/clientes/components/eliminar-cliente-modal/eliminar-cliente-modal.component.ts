import { Component, ElementRef, inject, output, signal, viewChild } from '@angular/core';
import { finalize } from 'rxjs';
import { Cliente, nombreCliente, texto } from '../../models/cliente.model';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-eliminar-cliente-modal',
  templateUrl: './eliminar-cliente-modal.component.html',
})
export class EliminarClienteModalComponent {
  private readonly clientesService = inject(ClientesService);
  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  readonly eliminado = output<void>();
  readonly cliente = signal<Cliente | null>(null);
  readonly mensaje = signal('');
  readonly eliminando = signal(false);

  abrir(cliente: Cliente): void {
    this.cliente.set(cliente);
    this.mensaje.set('');
    const elemento = this.dialogo().nativeElement;
    if (!elemento.open) {
      elemento.showModal();
    }
  }

  cerrar(): void {
    this.dialogo().nativeElement.close();
  }

  confirmar(): void {
    const cliente = this.cliente();
    if (!cliente) {
      return;
    }

    this.eliminando.set(true);
    this.mensaje.set('');
    this.clientesService.eliminar(cliente.cliente_id).pipe(
      finalize(() => this.eliminando.set(false)),
    ).subscribe({
      next: () => {
        this.cerrar();
        this.cliente.set(null);
        this.eliminado.emit();
      },
      error: (error: Error) => this.mensaje.set(error.message),
    });
  }

  nombre(cliente: Cliente): string {
    return nombreCliente(cliente);
  }

  valor(valor: unknown): string {
    return texto(valor);
  }
}
