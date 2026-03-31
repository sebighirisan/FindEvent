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
  uploadedById?: string;
  attendingCount: number;
  interestedCount: number;
  isGoing?: boolean;
  isInterested?: boolean;
}

export type EventModerationStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface EventSubmissionDraft {
  name: string;
  type: string;
  location: string;
  startDate: string;
  endDate?: string | null;
  hyperlink: string;
  imageBase64?: string | null;
  description: string;
  uploadedBy: string;
  uploadedById: string;
}

export interface EventSubmission extends EventSubmissionDraft {
  id: string;
  createdAt: string;
  status: EventModerationStatus;
  rejectionReason?: string;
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

