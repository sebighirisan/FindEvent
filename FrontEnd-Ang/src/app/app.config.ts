import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { eventsFeature } from './events/state/events.reducer';
import { EventsEffects } from './events/state/events.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideStore({
      [eventsFeature.name]: eventsFeature.reducer,
    }),
    provideEffects([EventsEffects]),
    provideStoreDevtools({ maxAge: 25 }),
  ],
};
