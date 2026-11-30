import { registrarJsonCifrado } from '../core/utils/cifrado';
import { Component, computed, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PagosModalsComponent, TipoModalPago } from './components/pagos-modals/pagos-modals.component';
import { MetodoPago, Pago, TipoMetodoPago, VentaPago, monedaPago, normalizarPago } from './models/pago.model';

import { mensajeDeErrores, validarImporte } from '../core/utils/validaciones';
import { validarPagoCampos } from './validaciones';

type VistaPago = 'control' | 'nuevo' | 'exito' | 'corte' | 'cerrada';

interface FormularioPago {
  venta_id: FormControl<string>;
  metodo_pago_id: FormControl<string>;
  monto: FormControl<string | number>;
  efectivo_recibido: FormControl<string | number>;
  referencia_transferencia: FormControl<string>;
  requiere_factura: FormControl<boolean>;
  rfc: FormControl<string>;
  razon_social: FormControl<string>;
  uso_cfdi: FormControl<string>;
}

@Component({
  selector: 'app-pagos',
  imports: [ReactiveFormsModule, PagosModalsComponent],
  templateUrl: './pagos.component.html',
  styleUrl: './pagos.component.css',
  host: { class: 'pagina-sistema pagina-pagos' },
})
export class PagosComponent {
  private readonly modales = viewChild.required(PagosModalsComponent);

  // La interfaz fuente no define consultas HTTP para estos catálogos.
  readonly pagos = signal<Pago[]>([]);
  readonly metodosPago = signal<MetodoPago[]>([]);
  readonly ventas = signal<VentaPago[]>([]);
  readonly vista = signal<VistaPago>('control');
  readonly busqueda = signal('');
  readonly filtroMetodo = signal('todos');
  readonly mensajePago = signal('');
  readonly jsonGenerado = signal('');
  readonly metodoTipo = signal<TipoMetodoPago>('');
  readonly requiereFactura = signal(false);
  readonly ventaId = signal('');
  readonly conteoReal = signal<string | number>('');
  readonly efectivoEsperado = signal<number | null>(null);

  readonly fechaActual = new Date();
  readonly fechaIso = this.formatearFechaIso(this.fechaActual);
  readonly fechaTexto = new Intl.DateTimeFormat('es-MX', {
    day: 'numeric', month: 'short', year: 'numeric',
  }).format(this.fechaActual);

  readonly pagosFiltrados = computed(() => {
    const busqueda = normalizarPago(this.busqueda());
    const metodo = this.filtroMetodo();
    return this.pagos().filter((pago) => {
      const contenido = normalizarPago([
        pago.pago_id, pago.venta_id, pago.cliente, pago.fecha_hora, pago.metodo_pago, pago.monto,
      ].join(' '));
      return contenido.includes(busqueda)
        && (metodo === 'todos' || String(pago.metodo_pago_id ?? '') === metodo);
    });
  });
  readonly ventaSeleccionada = computed(() => {
    const id = this.ventaId();
    return this.ventas().find((venta) => String(venta.venta_id) === id) ?? null;
  });

  readonly formulario = new FormGroup<FormularioPago>({
    venta_id: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    metodo_pago_id: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    monto: new FormControl<string | number>('', { nonNullable: true, validators: [Validators.required, Validators.min(0.01)] }),
    efectivo_recibido: new FormControl<string | number>('', { nonNullable: true, validators: [Validators.min(0)] }),
    referencia_transferencia: new FormControl('', { nonNullable: true }),
    requiere_factura: new FormControl(false, { nonNullable: true }),
    rfc: new FormControl('', { nonNullable: true }),
    razon_social: new FormControl('', { nonNullable: true }),
    uso_cfdi: new FormControl('G03', { nonNullable: true }),
  });

  ir(vista: VistaPago): void {
    this.vista.set(vista);
    this.mensajePago.set('');
    if (vista === 'nuevo') {
      this.mensajePago.set('');
      this.metodoTipo.set('');
      this.requiereFactura.set(false);
      this.ventaId.set('');
      this.formulario.reset({
        venta_id: '', metodo_pago_id: '', monto: '', efectivo_recibido: '',
        referencia_transferencia: '', requiere_factura: false, rfc: '',
        razon_social: '', uso_cfdi: 'G03',
      });
    }
  }

  datosCorte(): object {
    const conteo = this.conteoReal();
    const esperado = this.efectivoEsperado();
    const cantidad = conteo === '' ? null : Number(conteo);
    const contado = cantidad !== null && Number.isFinite(cantidad)
      ? cantidad : null;

    return {
      efectivo_contado: contado,
      efectivo_esperado: esperado,
      diferencia: contado !== null && esperado !== null
        ? contado - esperado : null,
    };
  }

  cerrarCaja(): void {
    this.jsonGenerado.set('');

    if (!this.validarConteo()) return;

    this.jsonGenerado.set(JSON.stringify(this.datosCorte(), null, 2));
    void registrarJsonCifrado('[Pagos - Corte de caja] JSON generado:', this.jsonGenerado());
    this.ir('cerrada');
  }

  private validarConteo(): boolean {
    if (!validarImporte(this.conteoReal())) {
      this.mensajePago.set('Introduce un conteo de efectivo válido.');
      return false;
    }

    this.mensajePago.set('');
    return true;
  }

  abrirModal(nombre: TipoModalPago): void {
    if (nombre === 'reporte' && !this.validarConteo()) return;

    const datos = nombre === 'reporte'
      ? this.datosCorte()
      : nombre === 'factura' || nombre === 'ticket'
        ? { venta_id: this.formulario.controls.venta_id.value || null }
        : {};

    this.modales().abrir(nombre, datos);
  }

  actualizarBusqueda(evento: Event): void {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }

  actualizarFiltro(evento: Event): void {
    this.filtroMetodo.set((evento.target as HTMLSelectElement).value);
  }

  seleccionarVenta(evento: Event): void {
    const ventaId = (evento.target as HTMLSelectElement).value;
    this.ventaId.set(ventaId);
    this.formulario.controls.venta_id.setValue(ventaId);
  }

  seleccionarMetodo(metodo: MetodoPago): void {
    this.formulario.controls.metodo_pago_id.setValue(String(metodo.metodo_pago_id));
    this.metodoTipo.set(metodo.tipo);

    this.formulario.controls.efectivo_recibido.setValue('');
    this.formulario.controls.referencia_transferencia.setValue('');
  }

  cambiarFactura(evento: Event): void {
    const requiere = (evento.target as HTMLInputElement).checked;
    this.requiereFactura.set(requiere);
    this.formulario.controls.requiere_factura.setValue(requiere);

    if (!requiere) {
      this.formulario.controls.rfc.setValue('');
      this.formulario.controls.razon_social.setValue('');
      this.formulario.controls.uso_cfdi.setValue('G03');
    }
  }

  generarJson(): void {
    const datos = this.formulario.getRawValue();
    this.jsonGenerado.set(JSON.stringify(datos, null, 2));
  }

  registrarPago(): void {
    this.jsonGenerado.set('');

    const datos = this.formulario.getRawValue();
    const venta = this.ventaSeleccionada();
    const metodo = this.metodosPago().find(
      m => String(m.metodo_pago_id) === datos.metodo_pago_id
    );

    const error = mensajeDeErrores(validarPagoCampos(datos, metodo?.tipo ?? '', venta?.saldo));

    if (error || this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.mensajePago.set(error || 'Revisa los campos del pago.');
      return;
    }

    if (!venta || !metodo || String(venta.venta_id) !== datos.venta_id) {
      this.mensajePago.set('Selecciona una venta y un método de pago existentes.');
      return;
    }

    this.generarJson();
    void registrarJsonCifrado('[Pagos] JSON generado:', this.jsonGenerado());
    this.mensajePago.set('El registro de pagos todavía no está conectado al backend.');
  }

  cambioEfectivo(): string {
    const monto = this.formulario.controls.monto.value;
    const recibido = this.formulario.controls.efectivo_recibido.value;
    if (monto === '' || recibido === '') return '—';
    const pago = Number(monto);
    const efectivo = Number(recibido);
    return Number.isFinite(pago) && Number.isFinite(efectivo) ? monedaPago(efectivo - pago) : '—';
  }

  actualizarConteo(evento: Event): void {
    this.conteoReal.set((evento.target as HTMLInputElement).value);
  }

  diferenciaCaja(): string {
    const conteo = this.conteoReal();
    const esperado = this.efectivoEsperado();
    if (conteo === '' || esperado === null) return '—';
    const cantidad = Number(conteo);
    return Number.isFinite(cantidad) ? monedaPago(cantidad - esperado) : '—';
  }

  moneda(valor: unknown): string {
    return monedaPago(valor);
  }

  private formatearFechaIso(fecha: Date): string {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    return `${anio}-${mes}-${dia}`;
  }
}
