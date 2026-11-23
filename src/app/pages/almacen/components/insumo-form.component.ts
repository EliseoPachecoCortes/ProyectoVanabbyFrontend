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
  /** null = alta; con valor = edición. */
  insumo = input<Insumo | null>(null);
  unidades = input.required<UnidadMedida[]>();
  categorias = input.required<string[]>();
  guardando = input(false);
  guardado = output<InsumoForm>();
  cancelar = output<void>();

  editando = computed(() => !!this.insumo());
  error = signal('');
  f: InsumoForm = { nombre: '', categoria: '', unidadId: null, cantidad: null, minimo: null, costo: null, caducidad: '' };

  ngOnInit() {
    const i = this.insumo();
    if (i) this.f = { nombre: i.nombre, categoria: i.categoria, unidadId: i.unidadId, cantidad: i.existencia, minimo: i.minimo, costo: i.costo, caducidad: i.caducidad ?? '' };
  }

  guardar() {
    const f = this.f;
    if (!f.nombre.trim()) return this.error.set('El nombre es obligatorio.');
    if (!f.categoria) return this.error.set('Selecciona una categoría.');
    if (f.unidadId == null) return this.error.set('Selecciona la unidad de medida.');
    if (f.cantidad == null || f.cantidad < 0) return this.error.set('La cantidad debe ser 0 o mayor.');
    if (f.minimo == null || f.minimo < 0) return this.error.set('El stock mínimo debe ser 0 o mayor.');
    this.error.set('');
    this.guardado.emit({ ...f });
  }
}
