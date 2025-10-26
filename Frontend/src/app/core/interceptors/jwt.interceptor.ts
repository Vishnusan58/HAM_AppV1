import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { AuthService } from '../services/auth.service'; // ✅ adjust path if needed

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const router = inject(Router);
  const auth = inject(AuthService);

  // Skip adding token for auth endpoints (login/register)
  const isAuthRoute =
    req.url.includes('/auth/login') || req.url.includes('/auth/register');

  // Clone and add Authorization header if not an auth route
  let authReq = req;

  const token = auth.getToken?.();
  if (token && !isAuthRoute) {
    if (auth.isTokenExpired?.(token)) {
      auth.logout(false);
      router.navigate(['/'], { queryParams: { sessionExpired: true } });
      return throwError(() => new Error('JWT expired'));
    }

    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  // Handle API response errors
  return next(authReq).pipe(
    catchError((err) => {
      if (err?.status === 401 || err?.status === 403) {
        auth.logout(false);
        router.navigate(['/'], { queryParams: { sessionExpired: true } });
      }
      return throwError(() => err);
    })
  );
};
