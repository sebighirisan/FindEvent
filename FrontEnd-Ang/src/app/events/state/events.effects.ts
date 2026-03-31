import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { forkJoin, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { EventsApiService } from '../events-api.service';
import { EventsActions } from './events.actions';

@Injectable()
export class EventsEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(EventsApiService);

  loadDashboard$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EventsActions.loadDashboardData),
      switchMap(() =>
        forkJoin({
          trending: this.api.getTrending(6),
          recommended: this.api.getRecommended(6),
          upcoming: this.api.getUpcomingForUser(6),
        }).pipe(
          map((payload) => EventsActions.loadDashboardDataSuccess(payload)),
          catchError((error: unknown) =>
            of(
              EventsActions.loadDashboardDataFailure({
                error: this.toErrorMessage(error),
              })
            )
          )
        )
      )
    )
  );

  loadEventsList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EventsActions.loadEventsList),
      switchMap(({ query }) =>
        this.api.getEventsList(query).pipe(
          map((res) => EventsActions.loadEventsListSuccess({ items: res.items, total: res.total })),
          catchError((error: unknown) =>
            of(
              EventsActions.loadEventsListFailure({
                error: this.toErrorMessage(error),
              })
            )
          )
        )
      )
    )
  );

  loadTrendingPage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EventsActions.loadTrendingPage),
      switchMap(() =>
        this.api.getTrending(30).pipe(
          map((items) => EventsActions.loadTrendingPageSuccess({ items })),
          catchError((error: unknown) =>
            of(
              EventsActions.loadTrendingPageFailure({
                error: this.toErrorMessage(error),
              })
            )
          )
        )
      )
    )
  );

  loadRecommendedPage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EventsActions.loadRecommendedPage),
      switchMap(() =>
        this.api.getRecommended(30).pipe(
          map((items) => EventsActions.loadRecommendedPageSuccess({ items })),
          catchError((error: unknown) =>
            of(
              EventsActions.loadRecommendedPageFailure({
                error: this.toErrorMessage(error),
              })
            )
          )
        )
      )
    )
  );

  loadUpcomingPage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EventsActions.loadUpcomingPage),
      switchMap(() =>
        this.api.getUpcomingForUser(30).pipe(
          map((items) => EventsActions.loadUpcomingPageSuccess({ items })),
          catchError((error: unknown) =>
            of(
              EventsActions.loadUpcomingPageFailure({
                error: this.toErrorMessage(error),
              })
            )
          )
        )
      )
    )
  );

  private toErrorMessage(error: unknown): string {
    if (error instanceof Error) return error.message;
    return 'Failed to load events.';
  }
}

