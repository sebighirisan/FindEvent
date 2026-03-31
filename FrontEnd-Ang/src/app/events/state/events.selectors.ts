import { createSelector } from '@ngrx/store';
import { eventsFeature } from './events.reducer';

export const selectDashboardTrending = createSelector(
  eventsFeature.selectDashboardTrending,
  (items) => items.slice(0, 6)
);

export const selectDashboardRecommended = createSelector(
  eventsFeature.selectDashboardRecommended,
  (items) => items.slice(0, 6)
);

export const selectDashboardUpcoming = createSelector(
  eventsFeature.selectDashboardUpcoming,
  (items) => items.slice(0, 6)
);

export const selectListItems = eventsFeature.selectListItems;
export const selectListTotal = eventsFeature.selectListTotal;
export const selectListQuery = eventsFeature.selectListQuery;
export const selectLoading = eventsFeature.selectLoading;
export const selectError = eventsFeature.selectError;

export const selectTrendingPageItems = eventsFeature.selectTrendingPageItems;
export const selectRecommendedPageItems = eventsFeature.selectRecommendedPageItems;
export const selectUpcomingPageItems = eventsFeature.selectUpcomingPageItems;

