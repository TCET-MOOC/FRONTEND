import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router, private authService: AuthService) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    if (typeof window !== 'undefined' && window.localStorage) {
      const token = localStorage.getItem('token');
      const role = this.authService.getRole();

      if (token) {
        // Check if the route requires a specific role
        if (route.data && route.data['role'] && route.data['role'] !== role) {
          // If they are not an admin but try to go to /dashboard, send them home
          this.router.navigate(['/']); 
          return false;
        }
        return true;
      }
    }
    this.router.navigate(['/auth/login']);
    return false;
  }
}