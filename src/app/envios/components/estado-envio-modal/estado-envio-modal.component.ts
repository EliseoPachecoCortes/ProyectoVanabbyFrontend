import { registrarJsonCifrado } from '../../../core/utils/cifrado';
import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Envio, EstadoEnvio, textoEnvio } from '../../models/envio.model';

import { validarEstadoEnvioCampos } from '../../validaciones';
import { mensajeDeErrores } from '../../../core/utils/validaciones';

interface FormularioEstado {
  estado: FormControl<EstadoEnvio>;
  notas: FormControl<string>;
}

@Component({
  selector: 'app-estado-envio-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './estado-envio-modal.component.html',
  styleUrl: './estado-envio-modal.component.css',
})
export class EstadoEnvioModalComponent {
  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  readonly envio = signal<Envio | null>(null);
  readonly mensaje = signal('');
  readonly jsonGenerado = signal('');
  readonly formulario = new FormGroup<FormularioEstado>({
    estado: new FormControl<EstadoEnvio>('', { nonNullable: true, validators: [Validators.required] }),
    notas: new FormControl('', { nonNullable: true }),
  });

  abrir(envio: Envio): void {
    this.envio.set(envio);
    this.jsonGenerado.set('');
    this.mensaje.set('');
    this.formulario.reset({ estado: '', notas: '' });
    const dialogo = this.dialogo().nativeElement;
    if (!dialogo.open) dialogo.showModal();
  }

  cerrar(): void {
    this.dialogo().nativeElement.close();
  }

  guardar(): void {
    this.jsonGenerado.set('');

    const error = mensajeDeErrores(validarEstadoEnvioCampos(
      this.envio()?.envio_id,
      this.formulario.getRawValue()
    ));

    if (error || this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.mensaje.set(error || 'Revisa los datos del estado.');
      return;
    }

    const envio = this.envio();
    if (!envio) return;

    const datos = {
      envio_id: envio.envio_id,
      ...this.formulario.getRawValue(),
    };

    this.jsonGenerado.set(JSON.stringify(datos, null, 2));
    void registrarJsonCifrado('[Envios - Estado] JSON generado:', this.jsonGenerado());

    this.mensaje.set('La actualización de estado está pendiente de integración con Java.');
  }

  texto(valor: unknown): string {
    return textoEnvio(valor, '—');
  }
}
