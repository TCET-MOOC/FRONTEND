import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.loggedIn.asObservable();

  // Mock Admin Credentials (matches your backend ENV concept)
  private readonly ADMIN_EMAIL = 'admin@mooc.com';
  private readonly ADMIN_PASS = 'admin123';

  constructor() {}

  private hasToken(): boolean {
    if (typeof window !== 'undefined' && window.localStorage) {
      return !!localStorage.getItem('token');
    }
    return false;
  }

  getRole(): string | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem('userRole');
    }
    return null;
  }

  login(email: string, password: string): Observable<{ role: string }> {
    // 1. Check if it is the Admin Logging in
    if (email === this.ADMIN_EMAIL && password === this.ADMIN_PASS) {
      return of({ role: 'ADMIN' }).pipe(
        delay(500),
        tap(() => this.setSession(email, 'mock-admin-token-999', 'ADMIN'))
      );
    }
    
    // 2. Check for regular Student/Teacher (Mocking a successful login for any other email for now)
    if (email && password.length > 3) {
      return of({ role: 'USER' }).pipe(
        delay(500),
        tap(() => this.setSession(email, 'mock-user-token-123', 'USER'))
      );
    }

    // 3. Failed login
    return throwError(() => new Error('Invalid credentials'));
  }

  private setSession(email: string, token: string, role: string) {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('token', token);
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userRole', role); // Store the role!
      this.loggedIn.next(true);
    }
  }

  logout(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('token');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userRole');
      this.loggedIn.next(false);
    }
  }
}