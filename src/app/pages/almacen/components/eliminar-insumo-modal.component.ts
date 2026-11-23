import { AfterViewInit, Component, ElementRef, OnDestroy, input, output, viewChild } from '@angular/core';
import { Modal } from 'bootstrap';

/** Envuelve el modal de Bootstrap; el controlador lo abre/cierra con abrir() / cerrar(). */
@Component({
  selector: 'app-eliminar-insumo-modal',
  templateUrl: './eliminar-insumo-modal.component.html',
})
export class EliminarInsumoModalComponent implements AfterViewInit, OnDestroy {
  nombre = input('');
  confirmar = output<void>();
  private ref = viewChild.required<ElementRef<HTMLElement>>('modalEliminar');
  private modal?: Modal;

  ngAfterViewInit() { this.modal = Modal.getOrCreateInstance(this.ref().nativeElement); }
  abrir() { this.modal?.show(); }
  cerrar() { this.modal?.hide(); }

  ngOnDestroy() {
    this.modal?.dispose();
    document.querySelectorAll('.modal-backdrop').forEach((b) => b.remove());
    document.body.classList.remove('modal-open');
    document.body.style.removeProperty('overflow');
    document.body.style.removeProperty('padding-right');
  }
}
