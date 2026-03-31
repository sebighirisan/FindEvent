import { Injectable, inject } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { catchError, forkJoin, tap, throwError } from 'rxjs';
import {
  LoadDashboardData,
  LoadEventsList,
  LoadRecommendedPage,
  LoadTrendingPage,
  LoadUpcomingPage,
} from '../actions/events.actions';
import { EventCardData, EventsListQuery } from '../../shared/models/event.model';
import { EventsApiService } from '../../services/events-api.service';

export interface EventsStateModel {
  dashboardTrending: EventCardData[];
  dashboardRecommended: EventCardData[];
  dashboardUpcoming: EventCardData[];
  listItems: EventCardData[];
  listTotal: number;
  listQuery: EventsListQuery;
  trendingPageItems: EventCardData[];
  recommendedPageItems: EventCardData[];
  upcomingPageItems: EventCardData[];
  loading: {
    dashboard: boolean;
    list: boolean;
    trending: boolean;
    recommended: boolean;
    upcoming: boolean;
  };
  error: string | null;
}

@State<EventsStateModel>({
  name: 'events',
  defaults: {
    dashboardTrending: [],
    dashboardRecommended: [],
    dashboardUpcoming: [],
    listItems: [],
    listTotal: 0,
    listQuery: {
      page: 1,
      pageSize: 6,
      sort: 'soonest',
      filters: {},
    },
    trendingPageItems: [],
    recommendedPageItems: [],
    upcomingPageItems: [],
    loading: {
      dashboard: false,
      list: false,
      trending: false,
      recommended: false,
      upcoming: false,
    },
    error: null,
  },
})
@Injectable()
export class EventsState {
  private readonly api = inject(EventsApiService);

  @Selector()
  static dashboardTrending(state: EventsStateModel): EventCardData[] {
    return state.dashboardTrending;
  }

  @Selector()
  static dashboardRecommended(state: EventsStateModel): EventCardData[] {
    return state.dashboardRecommended;
  }

  @Selector()
  static dashboardUpcoming(state: EventsStateModel): EventCardData[] {
    return state.dashboardUpcoming;
  }

  @Selector()
  static listItems(state: EventsStateModel): EventCardData[] {
    return state.listItems;
  }

  @Selector()
  static listTotal(state: EventsStateModel): number {
    return state.listTotal;
  }

  @Selector()
  static listQuery(state: EventsStateModel): EventsListQuery {
    return state.listQuery;
  }

  @Selector()
  static loading(state: EventsStateModel): EventsStateModel['loading'] {
    return state.loading;
  }

  @Selector()
  static trendingPageItems(state: EventsStateModel): EventCardData[] {
    return state.trendingPageItems;
  }

  @Selector()
  static recommendedPageItems(state: EventsStateModel): EventCardData[] {
    return state.recommendedPageItems;
  }

  @Selector()
  static upcomingPageItems(state: EventsStateModel): EventCardData[] {
    return state.upcomingPageItems;
  }

  @Action(LoadDashboardData)
  loadDashboardData(ctx: StateContext<EventsStateModel>) {
    const state = ctx.getState();
    ctx.patchState({
      loading: { ...state.loading, dashboard: true },
      error: null,
    });

    return forkJoin({
      trending: this.api.getTrending(6),
      recommended: this.api.getRecommended(6),
      upcoming: this.api.getUpcomingForUser(6),
    }).pipe(
      tap((payload) => {
        const latest = ctx.getState();
        ctx.patchState({
          dashboardTrending: payload.trending,
          dashboardRecommended: payload.recommended,
          dashboardUpcoming: payload.upcoming,
          loading: { ...latest.loading, dashboard: false },
        });
      }),
      catchError((error: unknown) => {
        const latest = ctx.getState();
        ctx.patchState({
          loading: { ...latest.loading, dashboard: false },
          error: this.toErrorMessage(error),
        });
        return throwError(() => error);
      })
    );
  }

  @Action(LoadEventsList)
  loadEventsList(ctx: StateContext<EventsStateModel>, action: LoadEventsList) {
    const state = ctx.getState();
    ctx.patchState({
      listQuery: action.query,
      loading: { ...state.loading, list: true },
      error: null,
    });

    return this.api.getEventsList(action.query).pipe(
      tap((res) => {
        const latest = ctx.getState();
        ctx.patchState({
          listItems: res.items,
          listTotal: res.total,
          loading: { ...latest.loading, list: false },
        });
      }),
      catchError((error: unknown) => {
        const latest = ctx.getState();
        ctx.patchState({
          loading: { ...latest.loading, list: false },
          error: this.toErrorMessage(error),
        });
        return throwError(() => error);
      })
    );
  }

  @Action(LoadTrendingPage)
  loadTrendingPage(ctx: StateContext<EventsStateModel>) {
    const state = ctx.getState();
    ctx.patchState({
      loading: { ...state.loading, trending: true },
      error: null,
    });

    return this.api.getTrending(30).pipe(
      tap((items) => {
        const latest = ctx.getState();
        ctx.patchState({
          trendingPageItems: items,
          loading: { ...latest.loading, trending: false },
        });
      }),
      catchError((error: unknown) => {
        const latest = ctx.getState();
        ctx.patchState({
          loading: { ...latest.loading, trending: false },
          error: this.toErrorMessage(error),
        });
        return throwError(() => error);
      })
    );
  }

  @Action(LoadRecommendedPage)
  loadRecommendedPage(ctx: StateContext<EventsStateModel>) {
    const state = ctx.getState();
    ctx.patchState({
      loading: { ...state.loading, recommended: true },
      error: null,
    });

    return this.api.getRecommended(30).pipe(
      tap((items) => {
        const latest = ctx.getState();
        ctx.patchState({
          recommendedPageItems: items,
          loading: { ...latest.loading, recommended: false },
        });
      }),
      catchError((error: unknown) => {
        const latest = ctx.getState();
        ctx.patchState({
          loading: { ...latest.loading, recommended: false },
          error: this.toErrorMessage(error),
        });
        return throwError(() => error);
      })
    );
  }

  @Action(LoadUpcomingPage)
  loadUpcomingPage(ctx: StateContext<EventsStateModel>) {
    const state = ctx.getState();
    ctx.patchState({
      loading: { ...state.loading, upcoming: true },
      error: null,
    });

    return this.api.getUpcomingForUser(30).pipe(
      tap((items) => {
        const latest = ctx.getState();
        ctx.patchState({
          upcomingPageItems: items,
          loading: { ...latest.loading, upcoming: false },
        });
      }),
      catchError((error: unknown) => {
        const latest = ctx.getState();
        ctx.patchState({
          loading: { ...latest.loading, upcoming: false },
          error: this.toErrorMessage(error),
        });
        return throwError(() => error);
      })
    );
  }

  private toErrorMessage(error: unknown): string {
    if (error instanceof Error) return error.message;
    return 'Failed to load events.';
  }
}

