import { Routes } from '@angular/router';
import { AuthPageComponent } from './auth/auth-page.component';
import { AdminEventsPageComponent } from './admin/admin-events-page.component';
import { AddEventPageComponent } from './events/add-event/add-event-page.component';
import { DashboardPageComponent } from './dashboard/dashboard.component';
import { EventDetailsPageComponent } from './events/event-details/event-details-page.component';
import { EventsFeedPageComponent } from './events/events-feed/events-feed-page.component';
import { EventsPageComponent } from './events/events-page.component';
import { SettingsPageComponent } from './settings/settings-page.component';
import { UserPageComponent } from './users/user-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: AuthPageComponent, data: { mode: 'login' } },
  { path: 'signup', component: AuthPageComponent, data: { mode: 'signup' } },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: 'events/add', component: AddEventPageComponent },
  { path: 'events', component: EventsPageComponent },
  { path: 'events/trending', component: EventsFeedPageComponent, data: { mode: 'trending' } },
  { path: 'events/upcoming', component: EventsFeedPageComponent, data: { mode: 'upcoming' } },
  { path: 'events/recommended', component: EventsFeedPageComponent, data: { mode: 'recommended' } },
  { path: 'events/:id', component: EventDetailsPageComponent },
  { path: 'settings', component: SettingsPageComponent },
  { path: 'admin/events', component: AdminEventsPageComponent },
  { path: 'users/:id', component: UserPageComponent },
  { path: '**', redirectTo: 'login' },
];
