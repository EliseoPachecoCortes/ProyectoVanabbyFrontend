import { Component, OnInit, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { validarRecepcionCampos } from '../validaciones';
import { mensajeDeErrores } from '../../../core/utils/validaciones';
import { Compra, RecepcionLinea } from '../../../core/models/compras.models';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';

/** Captura lote y caducidad por renglón; al confirmar se generan los lote_inventario en el servidor. */
@Component({
  selector: 'app-recibir-compra-modal',
  imports: [FormsModule, VbModalComponent],
  template: `
    <vb-modal (cerrar)="cerrar.emit()">
      <form class="modal modal--lg" novalidate (ngSubmit)="guardar()">
        <div class="modal__head"><span style="margin:auto">Recibir compra CMP-{{ compra().id }} · {{ compra().proveedor }}</span><button type="button" (click)="cerrar.emit()">×</button></div>
        <div class="modal__body">
          <p class="muted small">Captura el lote y la caducidad de cada insumo recibido. Las existencias del almacén aumentan al confirmar.</p>
          <table class="tabla">
            <thead><tr><th>Insumo</th><th>Cantidad</th><th>No. de lote</th><th>Caducidad</th></tr></thead>
            <tbody>
              @for (l of lineas; track l.ingredienteId; let i = $index) {
                <tr>
                  <td>{{ nombre(l.ingredienteId) }}</td>
                  <td>{{ cantidad(l.ingredienteId) }}</td>
                  <td><input [name]="'lote' + i" maxlength="50" [(ngModel)]="l.numeroLote" aria-label="Número de lote"></td>
                  <td><input type="date" [name]="'cad' + i" [(ngModel)]="l.fechaCaducidad" aria-label="Fecha de caducidad"></td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        @if (error()) {
          <p class="error" role="alert">{{ error() }}</p>
        }

        <div class="modal__foot">
          <span class="muted small" style="align-self:center">La caducidad es opcional para insumos que no caducan.</span>
          <div>
            <button type="button" class="btn btn-salmon" (click)="cerrar.emit()">Cancelar</button>
            <button type="submit" class="btn btn-green">Confirmar recepción <i class="bi bi-check-lg" aria-hidden="true"></i></button>
          </div>
        </div>
      </form>
    </vb-modal>`,
})
export class RecibirCompraModalComponent implements OnInit {
  compra = input.required<Compra>();
  confirmar = output<RecepcionLinea[]>();
  cerrar = output<void>();
  lineas: RecepcionLinea[] = [];
  readonly error = signal('');

  guardar() {
    const error = mensajeDeErrores(validarRecepcionCampos(this.compra(), this.lineas));
    this.error.set(error);

    if (error) return;

    this.confirmar.emit(this.lineas);
  }

  ngOnInit() {
    const c = this.compra();
    this.lineas = c.detalles.map((d) => ({ ingredienteId: d.ingredienteId, numeroLote: `L-${c.id}-${d.ingredienteId}`, fechaCaducidad: '' }));
  }
  nombre(id: number) { return this.compra().detalles.find((d) => d.ingredienteId === id)?.nombre ?? ''; }
  cantidad(id: number) { return this.compra().detalles.find((d) => d.ingredienteId === id)?.cantidad ?? 0; }
}
