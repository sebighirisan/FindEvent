import { EventsListQuery } from "../../shared/models/event.model";

export class LoadDashboardData {
  static readonly type = '[Events] Load Dashboard Data';
}

export class LoadEventsList {
  static readonly type = '[Events] Load Events List';

  constructor(public query: EventsListQuery) {}
}

export class LoadTrendingPage {
  static readonly type = '[Events] Load Trending Page';
}

export class LoadRecommendedPage {
  static readonly type = '[Events] Load Recommended Page';
}

export class LoadUpcomingPage {
  static readonly type = '[Events] Load Upcoming Page';
}

export type EventsStateActions =
  | LoadDashboardData
  | LoadEventsList
  | LoadTrendingPage
  | LoadRecommendedPage
  | LoadUpcomingPage;

