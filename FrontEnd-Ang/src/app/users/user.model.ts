import { EventCardData } from '../events/event.model';

export interface UserProfileData {
  id: string;
  name: string;
  isPrivate: boolean;
  bio?: string;
  location?: string;
  friends?: { id: string; name: string }[];
}

export interface UserProfileViewData {
  profile: UserProfileData | null;
  publishedEvents: EventCardData[];
  pastEvents: EventCardData[];
  futureEvents: EventCardData[];
}

export interface UserRelationData {
  isSelf: boolean;
  isFollowing: boolean;
  isFriend: boolean;
  blockedByMe: boolean;
  blockedByThem: boolean;
}

