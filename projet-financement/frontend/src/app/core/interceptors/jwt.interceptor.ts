import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Les endpoints suivants sont publics :
  // aucune authentification JWT ne doit leur être envoyée.
  const publicEndpoints = [
    '/api/auth/login',
    '/api/auth/setup-status',
    '/api/auth/setup-admin'
  ];

  const isPublicEndpoint = publicEndpoints.some(endpoint =>
    req.url.includes(endpoint)
  );

  // Ne pas ajouter le JWT aux endpoints publics
  if (isPublicEndpoint) {
    return next(req);
  }

  // Pour les autres endpoints, ajouter le JWT s'il existe
  const token = authService.getToken();

  const clonedReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  return next(clonedReq).pipe(
    catchError(err => {
      if (err.status === 401) {
        authService.logout();
        router.navigate(['/login']);
      }

      return throwError(() => err);
    })
  );
};