import { registrarJsonCifrado } from '../core/utils/cifrado';
import { Component, computed, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EstadoEnvioModalComponent } from './components/estado-envio-modal/estado-envio-modal.component';
import {
  Envio,
  OpcionRelacionada,
  fechaFormulario,
  monedaEnvio,
  textoEnvio,
} from './models/envio.model';

import { validarEnvioCampos } from './validaciones';
import { mensajeDeErrores } from '../core/utils/validaciones';

type VistaEnvios = 'listado' | 'detalle' | 'formulario';

interface FormularioEnvio {
  envio_id: FormControl<string>;
  pedido_id: FormControl<string>;
  direccion_id: FormControl<string>;
  empleado_id: FormControl<string>;
  costo_envio: FormControl<string | number>;
  fecha_salida: FormControl<string>;
  fecha_entrega_real: FormControl<string>;
  notas: FormControl<string>;
}

@Component({
  selector: 'app-envios',
  imports: [ReactiveFormsModule, EstadoEnvioModalComponent],
  templateUrl: './envios.component.html',
  styleUrl: './envios.component.css',
  host: { class: 'pagina-sistema pagina-envios' },
})
export class EnviosComponent {
  private readonly estadoModal = viewChild.required(EstadoEnvioModalComponent);

  // La interfaz original no contiene una consulta HTTP para poblar estos catálogos.
  readonly envios = signal<Envio[]>([]);
  readonly pedidos = signal<OpcionRelacionada[]>([]);
  readonly direcciones = signal<OpcionRelacionada[]>([]);
  readonly empleados = signal<OpcionRelacionada[]>([]);

  readonly vista = signal<VistaEnvios>('listado');
  readonly envioSeleccionado = signal<Envio | null>(null);
  readonly editando = signal(false);
  readonly jsonGenerado = signal('');
  readonly mensaje = signal('');
  readonly busqueda = signal('');

  readonly fechaActual = new Date();
  readonly fechaIso = this.formatearFechaIso(this.fechaActual);
  readonly fechaTexto = new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(this.fechaActual);

  readonly enviosFiltrados = computed(() => {
    const busqueda = this.busqueda().trim().toLowerCase();
    return this.envios().filter((envio) => [
      envio.envio_id,
      envio.pedido_id,
      envio.cliente,
      envio.direccion,
      envio.empleado,
    ].join(' ').toLowerCase().includes(busqueda));
  });
  readonly totalConSalida = computed(() => this.envios().filter((envio) => Boolean(envio.fecha_salida)).length);
  readonly totalConEntrega = computed(() => this.envios().filter((envio) => Boolean(envio.fecha_entrega_real)).length);

  readonly formulario = new FormGroup<FormularioEnvio>({
    envio_id: new FormControl('', { nonNullable: true }),
    pedido_id: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    direccion_id: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    empleado_id: new FormControl('', { nonNullable: true }),
    costo_envio: new FormControl<string | number>('', { nonNullable: true, validators: [Validators.min(0)] }),
    fecha_salida: new FormControl('', { nonNullable: true }),
    fecha_entrega_real: new FormControl('', { nonNullable: true }),
    notas: new FormControl('', { nonNullable: true }),
  });

  actualizarBusqueda(evento: Event): void {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }

  mostrarListado(): void {
    this.vista.set('listado');
  }

  registrar(): void {
    this.mensaje.set('');
    this.jsonGenerado.set('');
    this.envioSeleccionado.set(null);
    this.editando.set(false);
    this.formulario.reset({
      envio_id: '',
      pedido_id: '',
      direccion_id: '',
      empleado_id: '',
      costo_envio: '',
      fecha_salida: '',
      fecha_entrega_real: '',
      notas: '',
    });
    this.vista.set('formulario');
  }

  verDetalle(envio: Envio): void {
    this.envioSeleccionado.set(envio);
    this.jsonGenerado.set(JSON.stringify(envio, null, 2));
    void registrarJsonCifrado('[Envios - Detalle] JSON generado:', this.jsonGenerado());
    this.vista.set('detalle');
  }

  editar(envio: Envio): void {
    this.mensaje.set('');
    this.jsonGenerado.set('');
    this.envioSeleccionado.set(envio);
    this.editando.set(true);
    this.formulario.reset({
      envio_id: String(envio.envio_id),
      pedido_id: envio.pedido_id == null ? '' : String(envio.pedido_id),
      direccion_id: envio.direccion_id == null ? '' : String(envio.direccion_id),
      empleado_id: envio.empleado_id == null ? '' : String(envio.empleado_id),
      costo_envio: envio.costo_envio ?? '',
      fecha_salida: fechaFormulario(envio.fecha_salida),
      fecha_entrega_real: fechaFormulario(envio.fecha_entrega_real),
      notas: envio.notas ?? '',
    });
    this.vista.set('formulario');
  }

  editarSeleccionado(): void {
    const envio = this.envioSeleccionado();
    if (envio) this.editar(envio);
  }

  generarJson(): void {
    const datos = this.formulario.getRawValue();
    this.jsonGenerado.set(JSON.stringify(datos, null, 2));
  }

  guardarEnvio(): void {
    this.jsonGenerado.set('');

    const error = mensajeDeErrores(validarEnvioCampos(
      this.formulario.getRawValue(),
      this.editando()
    ));

    if (error || this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.mensaje.set(error || 'Revisa los campos del envío.');
      return;
    }

    this.mensaje.set('');
    this.generarJson();
    void registrarJsonCifrado('[Envíos] JSON generado:', this.jsonGenerado());

    console.info('El registro y edición de envíos están pendientes de integración con el backend Java.');
  }

  abrirEstado(envio: Envio): void {
    this.estadoModal().abrir(envio);
  }

  texto(valor: unknown, alternativa = 'No registrado'): string {
    return textoEnvio(valor, alternativa);
  }

  moneda(valor: unknown): string {
    return monedaEnvio(valor);
  }

  direccionEnvio(envio: Envio): string {
    return textoEnvio(envio.direccion || envio.direccion_id);
  }

  empleadoEnvio(envio: Envio): string {
    return textoEnvio(envio.empleado || envio.empleado_id);
  }

  opcionPedidoActual(): OpcionRelacionada | null {
    const envio = this.envioSeleccionado();
    if (!this.editando() || envio?.pedido_id == null) return null;
    return { id: envio.pedido_id, descripcion: `Pedido #${envio.pedido_id}` };
  }

  opcionDireccionActual(): OpcionRelacionada | null {
    const envio = this.envioSeleccionado();
    if (!this.editando() || envio?.direccion_id == null) return null;
    return { id: envio.direccion_id, descripcion: envio.direccion || `Dirección #${envio.direccion_id}` };
  }

  opcionEmpleadoActual(): OpcionRelacionada | null {
    const envio = this.envioSeleccionado();
    if (!this.editando() || envio?.empleado_id == null) return null;
    return { id: envio.empleado_id, descripcion: envio.empleado || `Empleado #${envio.empleado_id}` };
  }

  private formatearFechaIso(fecha: Date): string {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    return `${anio}-${mes}-${dia}`;
  }
}
