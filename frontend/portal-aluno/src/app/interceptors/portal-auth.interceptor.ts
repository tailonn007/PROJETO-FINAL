import { HttpInterceptorFn } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';

export const portalAuthInterceptor: HttpInterceptorFn = (request, next) => {
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return next(request);
  if (request.url.endsWith('/auth/login') || request.url.endsWith('/auth/educadores/primeiro-acesso')) {
    return next(request);
  }

  const token = localStorage.getItem('portalToken');
  return token
    ? next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }))
    : next(request);
};
