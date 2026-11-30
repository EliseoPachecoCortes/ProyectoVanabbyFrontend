import { Component, HostListener, OnDestroy, ViewEncapsulation, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BootstrapCssService } from '../../core/bootstrap-css.service';
import { validarCredencialesCampos } from './validaciones';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrl: './login.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class LoginPage implements OnDestroy {
  private bs = inject(BootstrapCssService);
  private router = inject(Router);

  constructor() { this.bs.enable(); }
  ngOnDestroy() { this.bs.disable(); }

  /** Al escribir en un campo se retira su mensaje; si no, el navegador seguiría bloqueando el envío. */
  @HostListener('input', ['$event'])
  limpiarMensaje(ev: Event): void {
    (ev.target as HTMLInputElement).setCustomValidity?.('');
  }

  /**
   * Valida usuario/correo y contraseña. Los mensajes se muestran en el propio campo (validación nativa del
   * navegador), los datos capturados se conservan y solo se navega a /inicio si no hay errores.
   */
  entrar(ev: Event): void {
    ev.preventDefault();

    const formulario = ev.target as HTMLFormElement;
    const usuario = formulario.elements.namedItem('nombre-usuario') as HTMLInputElement;
    const clave = formulario.elements.namedItem('contrasena') as HTMLInputElement;

    const errores = validarCredencialesCampos(usuario.value, clave.value);

    usuario.setCustomValidity(errores['usuario'] ?? '');
    clave.setCustomValidity(errores['clave'] ?? '');

    if (Object.keys(errores).length) {
      formulario.reportValidity();
      return;
    }

    // Inicio de sesión real: pendiente de credenciales y contrato del backend. Para activarlo:
    //   1) private auth = inject(AuthService);   (core/auth/auth.service.ts)
    //   2) reemplazar la navegación de abajo por:
    //        this.auth.iniciarSesion(armarCredenciales(usuario.value, clave.value)).subscribe({
    //          next: () => void this.router.navigateByUrl('/inicio'),
    //          error: (e: unknown) => {
    //            clave.setCustomValidity(e instanceof Error ? e.message : 'No fue posible iniciar sesión.');
    //            formulario.reportValidity();
    //          },
    //        });
    void this.router.navigateByUrl('/inicio');
  }
}
