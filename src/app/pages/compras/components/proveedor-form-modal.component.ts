// K.I.S.S: Keep on simple stupid
import { registrarJsonCifrado } from '../../../core/utils/cifrado';
import { Component, OnInit, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proveedor, ProveedorForm } from '../../../core/models/compras.models';
import { VbModalComponent } from '../../../shared/ui/vb-modal.component';

import { validarProveedor } from '../validaciones';
import { validarIdentificador } from '../../../core/utils/validaciones';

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
  proveedor = input<Proveedor | null>(null);
  guardado = output<ProveedorForm>();
  cerrar = output<void>();

  f: ProveedorForm = VACIO();
  errores = signal<Record<string, string>>({});

  ngOnInit() {
    const { id, ...resto } = this.proveedor() ?? { id: 0, ...VACIO() };
    void id;
    this.f = { ...resto };
  }

  guardar() {
    const error = validarProveedor(this.f);

    if (error) {
      this.errores.set({ general: error });
      return;
    }

    const actual = this.proveedor();

    if (actual && !validarIdentificador(actual.id)) {
      this.errores.set({ general: 'El identificador del proveedor no es valido.' });
      return;
    }

    this.errores.set({});
    const f = this.f;
    const payload: ProveedorForm = {
      ...f, nombre: f.nombre.trim(), telefono: f.telefono.replace(/\s/g, ''), correo: f.correo.trim(), contacto: f.contacto.trim(),
      notas: f.notas.trim(), calle: f.calle.trim(), numExt: f.numExt.trim(), numInt: f.numInt.trim(), colonia: f.colonia.trim(),
      municipio: f.municipio.trim(), estado: f.estado.trim(), cp: f.cp.trim(),
    };
    void registrarJsonCifrado('[COMPRAS] JSON:', payload);
    this.guardado.emit(payload);
  }
}
