import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map, switchMap } from 'rxjs/operators';
import { EventsApiService } from '../services/events-api.service';
import { UserProfileData, UserProfileViewData, UserRelationData } from 'app/shared/models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersApiService {
  private readonly currentUserId = 'u-alex';
  private readonly users: UserProfileData[] = [
    {
      id: 'u-alex',
      name: 'Alex Popescu',
      isPrivate: false,
      bio: 'Concert organizer and community builder.',
      location: 'Bucharest, Romania',
      friends: [
        { id: 'u-mara', name: 'Mara Ionescu' },
        { id: 'u-ioan', name: 'Ioan Mihail' },
      ],
    },
    {
      id: 'u-mara',
      name: 'Mara Ionescu',
      isPrivate: false,
      bio: 'Food festival enthusiast and event curator.',
      location: 'Bucharest, Romania',
      friends: [{ id: 'u-alex', name: 'Alex Popescu' }],
    },
    {
      id: 'u-ana',
      name: 'Ana Pavel',
      isPrivate: true,
      location: 'Brasov, Romania',
    },
    {
      id: 'u-ioan',
      name: 'Ioan Mihail',
      isPrivate: false,
      bio: 'Theater producer and script editor.',
      location: 'Cluj-Napoca, Romania',
      friends: [],
    },
  ];

  private readonly follows = new Set<string>(['u-mara']);
  private readonly blocksByCurrentUser = new Set<string>();
  private readonly usersBlockingCurrent = new Set<string>(['u-ioan']);

  constructor(private readonly eventsApi: EventsApiService) {}

  getUserProfileView(userId: string): Observable<UserProfileViewData> {
    return this.getUserProfile(userId).pipe(
      switchMap((profile) => {
        if (!profile) {
          return of({
            profile: null,
            publishedEvents: [],
            pastEvents: [],
            futureEvents: [],
          } as UserProfileViewData);
        }

        if (profile.isPrivate) {
          return of({
            profile,
            publishedEvents: [],
            pastEvents: [],
            futureEvents: [],
          } as UserProfileViewData);
        }

        return this.eventsApi.getAllEvents().pipe(
          map((events) => events.filter((event) => event.uploadedById === userId)),
          map((events) => {
            const now = Date.now();
            const pastEvents = events.filter((event) => new Date(event.startDate).getTime() < now);
            const futureEvents = events.filter((event) => new Date(event.startDate).getTime() >= now);
            return {
              profile,
              publishedEvents: events,
              pastEvents,
              futureEvents,
            } as UserProfileViewData;
          })
        );
      }),
      delay(120)
    );
  }

  getUserRelation(userId: string): Observable<UserRelationData> {
    return of(userId).pipe(
      map((id) => {
        const isSelf = id === this.currentUserId;
        const blockedByThem = this.usersBlockingCurrent.has(id);
        const blockedByMe = this.blocksByCurrentUser.has(id);
        const isFriend = !!this.findUser(this.currentUserId)?.friends?.some((f) => f.id === id);
        const isFollowing = this.follows.has(id);
        return {
          isSelf,
          blockedByThem,
          blockedByMe,
          isFriend,
          isFollowing,
        };
      }),
      delay(60)
    );
  }

  toggleFollow(userId: string): Observable<UserRelationData> {
    if (this.isActionForbidden(userId)) return this.getUserRelation(userId);
    if (this.follows.has(userId)) this.follows.delete(userId);
    else this.follows.add(userId);
    return this.getUserRelation(userId);
  }

  addFriend(userId: string): Observable<UserRelationData> {
    if (this.isActionForbidden(userId)) return this.getUserRelation(userId);
    const current = this.findUser(this.currentUserId);
    const target = this.findUser(userId);
    if (!current || !target) return this.getUserRelation(userId);

    current.friends = current.friends ?? [];
    target.friends = target.friends ?? [];

    if (!current.friends.some((f) => f.id === target.id)) {
      current.friends.push({ id: target.id, name: target.name });
    }
    if (!target.friends.some((f) => f.id === current.id)) {
      target.friends.push({ id: current.id, name: current.name });
    }
    return this.getUserRelation(userId);
  }

  toggleBlock(userId: string): Observable<UserRelationData> {
    if (userId === this.currentUserId) return this.getUserRelation(userId);

    if (this.blocksByCurrentUser.has(userId)) {
      this.blocksByCurrentUser.delete(userId);
      return this.getUserRelation(userId);
    }

    this.blocksByCurrentUser.add(userId);
    this.follows.delete(userId);
    const current = this.findUser(this.currentUserId);
    const target = this.findUser(userId);
    if (current?.friends) current.friends = current.friends.filter((f) => f.id !== userId);
    if (target?.friends) target.friends = target.friends.filter((f) => f.id !== this.currentUserId);
    return this.getUserRelation(userId);
  }

  private getUserProfile(userId: string): Observable<UserProfileData | null> {
    return of(this.users.find((user) => user.id === userId) ?? null).pipe(delay(80));
  }

  private findUser(userId: string): UserProfileData | undefined {
    return this.users.find((user) => user.id === userId);
  }

  private isActionForbidden(userId: string): boolean {
    return (
      userId === this.currentUserId ||
      this.blocksByCurrentUser.has(userId) ||
      this.usersBlockingCurrent.has(userId)
    );
  }
}

