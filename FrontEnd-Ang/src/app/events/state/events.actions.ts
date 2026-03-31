import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { EventCardData, EventsListQuery } from '../event.model';

export const EventsActions = createActionGroup({
  source: 'Events',
  events: {
    loadDashboardData: emptyProps(),
    loadDashboardDataSuccess: props<{
      trending: EventCardData[];
      recommended: EventCardData[];
      upcoming: EventCardData[];
    }>(),
    loadDashboardDataFailure: props<{ error: string }>(),

    loadEventsList: props<{ query: EventsListQuery }>(),
    loadEventsListSuccess: props<{ items: EventCardData[]; total: number }>(),
    loadEventsListFailure: props<{ error: string }>(),

    loadTrendingPage: emptyProps(),
    loadTrendingPageSuccess: props<{ items: EventCardData[] }>(),
    loadTrendingPageFailure: props<{ error: string }>(),

    loadRecommendedPage: emptyProps(),
    loadRecommendedPageSuccess: props<{ items: EventCardData[] }>(),
    loadRecommendedPageFailure: props<{ error: string }>(),

    loadUpcomingPage: emptyProps(),
    loadUpcomingPageSuccess: props<{ items: EventCardData[] }>(),
    loadUpcomingPageFailure: props<{ error: string }>(),
  },
});

