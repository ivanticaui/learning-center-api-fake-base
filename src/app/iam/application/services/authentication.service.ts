import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { User } from '../../domain/model/user.entity';
import { AuthenticationRepository } from '../../domain/ports/authentication.repository';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  currentUser = signal<User | null>(null);

  constructor(private authenticationRepository: AuthenticationRepository) {}

  login(email: string, password: string): Observable<User> {
    return this.authenticationRepository.login(email, password).pipe(
      tap(user => {
        this.currentUser.set(user);
        localStorage.setItem('token', user.getToken());
        localStorage.setItem('email', user.email);
        localStorage.setItem('roles', JSON.stringify(user.getRoles()));
      })
    );
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    localStorage.removeItem('roles');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getAuthenticatedEmail(): string {
    return localStorage.getItem('email') ?? 'Unknown user';
  }

  getAuthenticatedRoles(): string[] {
    const roles = localStorage.getItem('roles');
    return roles ? JSON.parse(roles) as string[] : [];
  }
}
