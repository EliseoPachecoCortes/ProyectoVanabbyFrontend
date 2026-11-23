import { Component, OnInit, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proveedor, ProveedorForm } from '../../../core/models/compras.models';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';

const VACIO = (): ProveedorForm => ({
  nombre: '', contacto: '', telefono: '', correo: '', notas: '', calle: '', numExt: '', numInt: '', colonia: '', municipio: '', estado: '', cp: '',
});

@Component({
  selector: 'app-proveedor-form-modal',
  standalone: true,
  imports: [FormsModule, VbModalComponent],
  templateUrl: './proveedor-form-modal.component.html',
})
export class ProveedorFormModalComponent implements OnInit {
  /** null = alta; con valor = edición. */
  proveedor = input<Proveedor | null>(null);
  guardado = output<ProveedorForm>();
  cerrar = output<void>();

  f: ProveedorForm = VACIO();
  errores = signal<Partial<Record<'nombre' | 'telefono' | 'correo', string>>>({});

  ngOnInit() {
    const { id, ...resto } = this.proveedor() ?? { id: 0, ...VACIO() };
    void id;
    this.f = { ...resto };
  }

  guardar() {
    const f = this.f;
    const err: Record<string, string> = {};
    if (!f.nombre.trim()) err['nombre'] = 'El nombre es obligatorio.';
    if (!/^\d{10}$/.test(f.telefono.replace(/\s/g, ''))) err['telefono'] = 'Ingresa 10 dígitos.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.correo)) err['correo'] = 'Correo no válido.';
    this.errores.set(err);
    if (Object.keys(err).length) return;
    this.guardado.emit({
      ...f, nombre: f.nombre.trim(), telefono: f.telefono.replace(/\s/g, ''), correo: f.correo.trim(), contacto: f.contacto.trim(),
      notas: f.notas.trim(), calle: f.calle.trim(), numExt: f.numExt.trim(), numInt: f.numInt.trim(), colonia: f.colonia.trim(),
      municipio: f.municipio.trim(), estado: f.estado.trim(), cp: f.cp.trim(),
    });
  }
}
