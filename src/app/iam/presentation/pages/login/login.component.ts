import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthenticationService } from '../../../application/services/authentication.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = 'admin@test.com';
  password = '123456';

  loading = signal(false);
  error = signal('');

  constructor(
    private authenticationService: AuthenticationService,
    private router: Router
  ) {}

  login(): void {
    this.loading.set(true);
    this.error.set('');

    this.authenticationService.login(this.email, this.password).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Credenciales inválidas.');
      }
    });
  }
}
