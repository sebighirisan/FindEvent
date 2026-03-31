export interface EventCardData {
  id: string;
  name: string;
  type: string;
  location: string;
  startDate: string | Date;
  endDate?: string | Date | null;
  hyperlink: string;
  imageBase64?: string | null;
  description: string;
  uploadedBy: string;
  attendingCount: number;
  interestedCount: number;
  isGoing?: boolean;
  isInterested?: boolean;
}

export type EventsSort = 'soonest' | 'popular' | 'trending' | 'newest';

export interface EventsFilters {
  type?: string;
  city?: string;
  search?: string;
  startFrom?: string;
  startTo?: string;
}

export interface EventsListQuery {
  page: number;
  pageSize: number;
  sort: EventsSort;
  filters: EventsFilters;
}

