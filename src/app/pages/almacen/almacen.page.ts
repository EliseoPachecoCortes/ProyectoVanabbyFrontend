import { Component, OnDestroy, OnInit, ViewEncapsulation, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { BootstrapCssService } from '../../core/bootstrap-css.service';
import { Insumo, InsumoForm } from '../../core/models/almacen.models';
import { VanabbyService } from '../../core/vanabby.service';
import { aISO, formatearFecha } from '../../core/utils/fechas';
import { AlmacenService } from './almacen.service';
import { EliminarInsumoModalComponent } from './components/eliminar-insumo-modal.component';
import { InsumoDetalleComponent } from './components/insumo-detalle.component';
import { InsumoFormComponent } from './components/insumo-form.component';
import { InsumosListaComponent } from './components/insumos-lista.component';
import { ResumenAlmacenComponent } from './components/resumen-almacen.component';

type Vista = 'listado' | 'detalle' | 'formulario';

/**
 * CONTROLADOR de Almacén: decide qué vista se muestra y coordina servicio ↔ componentes.
 * No contiene datos ni marcado de tablas/formularios (eso vive en components/ y en el servicio).
 */
@Component({
  selector: 'app-almacen',
  imports: [
    RouterLink, ResumenAlmacenComponent, InsumosListaComponent, InsumoDetalleComponent,
    InsumoFormComponent, EliminarInsumoModalComponent,
  ],
  templateUrl: './almacen.page.html',
  styleUrl: './almacen.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class AlmacenPage implements OnInit, OnDestroy {
  private bootstrapCss = inject(BootstrapCssService);
  private v = inject(VanabbyService);
  readonly auth = inject(AuthService);
  readonly svc = inject(AlmacenService);
  private modalEliminar = viewChild.required(EliminarInsumoModalComponent);

  readonly hoy = new Date();
  readonly fechaISO = aISO(this.hoy);
  readonly fechaActual = formatearFecha(this.hoy);

  vista = signal<Vista>('listado');
  seleccionado = signal<Insumo | null>(null);
  editando = signal(false);
  guardando = signal(false);

  ngOnInit() { this.bootstrapCss.enable(); this.svc.cargar(); }
  ngOnDestroy() { this.bootstrapCss.disable(); }

  cerrarSesion(ev: Event) {
    ev.preventDefault();
    if (confirm('¿Deseas cerrar sesión?')) this.auth.cerrarSesion();
  }

  mostrarVista(v: Vista) { this.vista.set(v); window.scrollTo(0, 0); }

  ver(i: Insumo) { this.seleccionado.set(i); this.mostrarVista('detalle'); }

  abrirFormulario(i?: Insumo) {
    this.editando.set(!!i);
    this.seleccionado.set(i ?? null);
    this.mostrarVista('formulario');
  }

  guardar(f: InsumoForm) {
    const i = this.editando() ? this.seleccionado() : null;
    const peticion = i ? this.svc.actualizar(i.id, f) : this.svc.crear(f);
    this.guardando.set(true);
    peticion.subscribe({
      next: (n) => {
        this.guardando.set(false);
        this.v.toast(i ? `«${n.nombre}» actualizado.` : `«${n.nombre}» agregado al almacén.`, 'ok');
        this.mostrarVista('listado');
      },
      error: () => this.guardando.set(false),
    });
  }

  pedirEliminar(i: Insumo) { this.seleccionado.set(i); this.modalEliminar().abrir(); }

  confirmarEliminar() {
    const i = this.seleccionado();
    if (!i) return;
    this.svc.eliminar(i.id).subscribe(() => {
      this.modalEliminar().cerrar();
      this.v.toast(`«${i.nombre}» eliminado.`, 'ok');
      this.seleccionado.set(null);
    });
  }
}
