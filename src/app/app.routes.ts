import { Routes } from '@angular/router';
import { LoginComponent } from './iam/presentation/pages/login/login.component';
import { DashboardComponent } from './dashboard/presentation/pages/dashboard/dashboard.component';
import { authGuard } from './iam/infrastructure/guards/auth.guard';

export const routes: Routes = [
  { path: 'login',
    loadComponent: () =>
    import('./iam/presentation/pages/login/login.component')
        .then(m => m.LoginComponent)
},
{
  path: 'dashboard',
      canActivate: [authGuard],
    loadComponent: () =>
    import('./dashboard/presentation/pages/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
},
{
  path: 'students',
      canActivate: [authGuard],
    loadComponent: () =>
    import('./student/presentation/components/student-list/student-list.component')
        .then(m => m.StudentListComponent)
},
{
  path: '',
      redirectTo: 'login',
    pathMatch: 'full'
}
];
