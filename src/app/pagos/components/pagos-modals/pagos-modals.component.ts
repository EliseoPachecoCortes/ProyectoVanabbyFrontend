import { Component, HostListener, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export type TipoModalPago = 'exportar' | 'factura' | 'ticket' | 'reporte';

interface FormularioExportacion {
  fecha_desde: FormControl<string>;
  fecha_hasta: FormControl<string>;
  formato_exportacion: FormControl<'pdf' | 'xlsx' | 'csv'>;
  cliente: FormControl<boolean>;
  estado_venta: FormControl<boolean>;
  pedido: FormControl<boolean>;
  monto: FormControl<boolean>;
  fecha: FormControl<boolean>;
  indicadores: FormControl<boolean>;
  metodo_pago: FormControl<boolean>;
}

@Component({
  selector: 'app-pagos-modals',
  imports: [ReactiveFormsModule],
  templateUrl: './pagos-modals.component.html',
  styleUrl: './pagos-modals.component.css',
})
export class PagosModalsComponent {
  readonly modalActivo = signal<TipoModalPago | null>(null);
  readonly mensajeExportacion = signal('');
  readonly papel = signal<'58' | '80'>('58');

  readonly formularioExportacion = new FormGroup<FormularioExportacion>({
    fecha_desde: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    fecha_hasta: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    formato_exportacion: new FormControl<'pdf' | 'xlsx' | 'csv'>('xlsx', { nonNullable: true }),
    cliente: new FormControl(true, { nonNullable: true }),
    estado_venta: new FormControl(false, { nonNullable: true }),
    pedido: new FormControl(true, { nonNullable: true }),
    monto: new FormControl(true, { nonNullable: true }),
    fecha: new FormControl(true, { nonNullable: true }),
    indicadores: new FormControl(false, { nonNullable: true }),
    metodo_pago: new FormControl(true, { nonNullable: true }),
  });

  abrir(nombre: TipoModalPago): void {
    this.modalActivo.set(nombre);
    if (nombre === 'exportar') this.mensajeExportacion.set('');
  }

  cerrar(): void {
    this.modalActivo.set(null);
  }

  exportar(): void {
    if (this.formularioExportacion.invalid) {
      this.formularioExportacion.markAllAsTouched();
      return;
    }
    this.mensajeExportacion.set('La generación del reporte está pendiente de implementación.');
  }

  actualizarPapel(evento: Event): void {
    this.papel.set((evento.target as HTMLSelectElement).value as '58' | '80');
  }

  @HostListener('document:keydown.escape')
  cerrarConEscape(): void {
    this.cerrar();
  }
}
