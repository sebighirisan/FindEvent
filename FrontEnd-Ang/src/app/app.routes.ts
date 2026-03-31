import { Routes } from '@angular/router';
import { AuthPageComponent } from './auth/auth-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: AuthPageComponent, data: { mode: 'login' } },
  { path: 'signup', component: AuthPageComponent, data: { mode: 'signup' } },
  { path: '**', redirectTo: 'login' },
];
