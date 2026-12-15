import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const educadorGuard: CanActivateFn = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);
  if (!isPlatformBrowser(platformId)) return true;

  const email = localStorage.getItem('emailEscolar');
  const perfil = localStorage.getItem('perfilUsuario');
  const token = localStorage.getItem('portalToken');
  return email && token && perfil === 'EDUCADOR' ? true : router.createUrlTree(['/login']);
};
