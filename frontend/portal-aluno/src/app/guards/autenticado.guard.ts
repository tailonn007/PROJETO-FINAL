import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const autenticadoGuard: CanActivateFn = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) return true;

  const email = localStorage.getItem('emailEscolar');
  const perfil = localStorage.getItem('perfilUsuario');
  const token = localStorage.getItem('portalToken');
  return email && token && perfil === 'ALUNO' ? true : router.createUrlTree(['/login']);
};
