import { Component, ElementRef, OnDestroy, OnInit, ViewEncapsulation, ViewChild, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Carousel } from 'bootstrap';
import { BootstrapCssService } from '../../core/bootstrap-css.service';
import { FechaCortaPipe } from '../../core/fecha-actual.pipe';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, FechaCortaPipe],
  templateUrl: './inicio.page.html',
  styleUrl: './inicio.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class InicioPage implements OnInit, OnDestroy {
  private bs = inject(BootstrapCssService);
  private router = inject(Router);

  @ViewChild('carrusel', { static: true }) carruselEl!: ElementRef<HTMLElement>;

  private carrusel?: Carousel;

  hoy = new Date();

  ngOnInit() {
    this.bs.enable();
    this.carrusel = new Carousel(this.carruselEl.nativeElement, { interval: false, touch: true });
  }

  ngOnDestroy() {
    this.carrusel?.dispose();
    this.bs.disable();
  }

  prev() { this.carrusel?.prev(); }
  next() { this.carrusel?.next(); }

  cerrarSesion(e: Event) {
    e.preventDefault();
    this.router.navigateByUrl('/login');
  }
}
