import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { VanabbyService } from '../vanabby.service';
import { AuthService } from './auth.service';

/** Uso: { canActivate: [permisoGuard], data: { permisos: ['COMPRAS_CONSULTAR'] } } (basta con tener uno). */
export const permisoGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.usuario()) return router.createUrlTree(['/login']);
  const req = (route.data['permisos'] as string[] | undefined) ?? [];
  if (req.length && !auth.tieneAlguno(req)) {
    inject(VanabbyService).toast('Tu rol no tiene permiso para este módulo.', 'error');
    return router.createUrlTree(['/inicio']);
  }
  return true;
};
