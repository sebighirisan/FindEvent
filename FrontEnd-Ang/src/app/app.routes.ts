import { Routes } from '@angular/router';
import { AuthPageComponent } from './auth/auth-page.component';
import { DashboardPageComponent } from './events/dashboard-page.component';
import { EventsFeedPageComponent } from './events/events-feed-page.component';
import { EventsPageComponent } from './events/events-page.component';
import { SettingsPageComponent } from './settings/settings-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: AuthPageComponent, data: { mode: 'login' } },
  { path: 'signup', component: AuthPageComponent, data: { mode: 'signup' } },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: 'events', component: EventsPageComponent },
  { path: 'events/trending', component: EventsFeedPageComponent, data: { mode: 'trending' } },
  { path: 'events/upcoming', component: EventsFeedPageComponent, data: { mode: 'upcoming' } },
  { path: 'events/recommended', component: EventsFeedPageComponent, data: { mode: 'recommended' } },
  { path: 'settings', component: SettingsPageComponent },
  { path: '**', redirectTo: 'login' },
];
