import { Component, OnInit, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Insumo, InsumoForm, UnidadMedida } from '../../../core/models/almacen.models';

/** Formulario compartido de alta/edición. Se crea al abrirse, así que su estado siempre parte limpio. */
@Component({
  selector: 'app-insumo-form',
  imports: [FormsModule],
  templateUrl: './insumo-form.component.html',
})
export class InsumoFormComponent implements OnInit {
  insumo = input<Insumo | null>(null);
  unidades = input.required<UnidadMedida[]>();
  categorias = input.required<string[]>();
  guardando = input(false);
  guardado = output<InsumoForm>();
  cancelar = output<void>();

  editando = computed(() => !!this.insumo());
  f: InsumoForm = { nombre: '', categoria: '', unidadId: null, cantidad: null, minimo: null, costo: null, caducidad: '' };

  /** Siempre vacío: no se usa para bloquear el guardado, solo para que el template compile. */
  error = signal<string>('');

  ngOnInit() {
    const i = this.insumo();
    if (i) this.f = { nombre: i.nombre, categoria: i.categoria, unidadId: i.unidadId, cantidad: i.existencia, minimo: i.minimo, costo: i.costo, caducidad: i.caducidad ?? '' };
  }

  /** Sin validaciones bloqueantes: el JSON se arma y se emite siempre, con o sin datos. */
  guardar() {
    console.log('[ALMACEN] JSON:', JSON.stringify(this.f, null, 2));
    this.guardado.emit({ ...this.f });
  }
}
