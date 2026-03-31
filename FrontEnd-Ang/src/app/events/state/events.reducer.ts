import { createFeature, createReducer, on } from '@ngrx/store';
import { EventCardData, EventsListQuery } from '../event.model';
import { EventsActions } from './events.actions';

export interface EventsState {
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

const initialState: EventsState = {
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
};

export const eventsFeature = createFeature({
  name: 'events',
  reducer: createReducer(
    initialState,
    on(EventsActions.loadDashboardData, (state) => ({
      ...state,
      loading: { ...state.loading, dashboard: true },
      error: null,
    })),
    on(EventsActions.loadDashboardDataSuccess, (state, payload) => ({
      ...state,
      dashboardTrending: payload.trending,
      dashboardRecommended: payload.recommended,
      dashboardUpcoming: payload.upcoming,
      loading: { ...state.loading, dashboard: false },
    })),
    on(EventsActions.loadDashboardDataFailure, (state, payload) => ({
      ...state,
      loading: { ...state.loading, dashboard: false },
      error: payload.error,
    })),

    on(EventsActions.loadEventsList, (state, payload) => ({
      ...state,
      listQuery: payload.query,
      loading: { ...state.loading, list: true },
      error: null,
    })),
    on(EventsActions.loadEventsListSuccess, (state, payload) => ({
      ...state,
      listItems: payload.items,
      listTotal: payload.total,
      loading: { ...state.loading, list: false },
    })),
    on(EventsActions.loadEventsListFailure, (state, payload) => ({
      ...state,
      loading: { ...state.loading, list: false },
      error: payload.error,
    })),

    on(EventsActions.loadTrendingPage, (state) => ({
      ...state,
      loading: { ...state.loading, trending: true },
      error: null,
    })),
    on(EventsActions.loadTrendingPageSuccess, (state, payload) => ({
      ...state,
      trendingPageItems: payload.items,
      loading: { ...state.loading, trending: false },
    })),
    on(EventsActions.loadTrendingPageFailure, (state, payload) => ({
      ...state,
      loading: { ...state.loading, trending: false },
      error: payload.error,
    })),

    on(EventsActions.loadRecommendedPage, (state) => ({
      ...state,
      loading: { ...state.loading, recommended: true },
      error: null,
    })),
    on(EventsActions.loadRecommendedPageSuccess, (state, payload) => ({
      ...state,
      recommendedPageItems: payload.items,
      loading: { ...state.loading, recommended: false },
    })),
    on(EventsActions.loadRecommendedPageFailure, (state, payload) => ({
      ...state,
      loading: { ...state.loading, recommended: false },
      error: payload.error,
    })),

    on(EventsActions.loadUpcomingPage, (state) => ({
      ...state,
      loading: { ...state.loading, upcoming: true },
      error: null,
    })),
    on(EventsActions.loadUpcomingPageSuccess, (state, payload) => ({
      ...state,
      upcomingPageItems: payload.items,
      loading: { ...state.loading, upcoming: false },
    })),
    on(EventsActions.loadUpcomingPageFailure, (state, payload) => ({
      ...state,
      loading: { ...state.loading, upcoming: false },
      error: payload.error,
    }))
  ),
});

