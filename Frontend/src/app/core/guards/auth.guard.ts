import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (token && role) {
      return true;
    }

    // Redirect unauthenticated users to login
    alert('Please log in first.');
    return this.router.createUrlTree(['/']);
  }
}
