import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';

import { AuthenticationService } from '../../../../iam/application/services/authentication.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  imports: [
    RouterLink
  ],
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  private  authenticationService = inject(AuthenticationService);
  private router: Router = inject(Router);

  roles = this.authenticationService.getAuthenticatedRoles();
  email = this.authenticationService.getAuthenticatedEmail();


  logout(): void {
    this.authenticationService.logout();
    this.router.navigate(['/login']);
  }
}
