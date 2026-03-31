import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { EventCardData, EventsListQuery } from '../shared/models/event.model';

interface EventsListResponse {
  items: EventCardData[];
  total: number;
}

@Injectable({ providedIn: 'root' })
export class EventsApiService {
  private allEvents: EventCardData[] = [
    {
      id: 'ev-1',
      name: 'Rock in the City',
      type: 'Concert',
      location: 'Piata Constitutiei, Bucharest',
      startDate: '2026-09-20T22:00:00',
      endDate: '2026-09-21T01:00:00',
      hyperlink: 'https://example.com/events/rock-in-the-city',
      description: 'Open-air concert with multiple bands and visual effects.',
      uploadedBy: 'Alex Popescu',
      uploadedById: 'u-alex',
      attendingCount: 324,
      interestedCount: 871,
    },
    {
      id: 'ev-2',
      name: 'Street Food Marathon',
      type: 'Food Festival',
      location: 'Parcul Izvor, Bucharest',
      startDate: '2026-06-10T12:00:00',
      endDate: '2026-06-12T23:00:00',
      hyperlink: 'https://example.com/events/street-food-marathon',
      description: 'Food trucks, local chefs, craft beverages, and live DJ sets.',
      uploadedBy: 'Mara Ionescu',
      uploadedById: 'u-mara',
      attendingCount: 520,
      interestedCount: 1094,
    },
    {
      id: 'ev-3',
      name: 'Shakespeare Under Lights',
      type: 'Theater Performance',
      location: 'Teatrul National, Cluj-Napoca',
      startDate: '2026-05-08T19:30:00',
      hyperlink: 'https://example.com/events/shakespeare-under-lights',
      description: 'Modern adaptation of a classical Shakespeare play.',
      uploadedBy: 'Ioan Mihail',
      uploadedById: 'u-ioan',
      attendingCount: 112,
      interestedCount: 286,
    },
    {
      id: 'ev-4',
      name: 'Night Run 10K',
      type: 'Racing',
      location: 'Bd. Kiseleff, Bucharest',
      startDate: '2026-04-17T21:00:00',
      hyperlink: 'https://example.com/events/night-run-10k',
      description: 'A 10K race with city lights, music checkpoints, and post-race party.',
      uploadedBy: 'Sports Hub',
      uploadedById: 'u-sports',
      attendingCount: 739,
      interestedCount: 1330,
    },
    {
      id: 'ev-5',
      name: 'Electronic Garden Sessions',
      type: 'Concert',
      location: 'Iulius Park, Timisoara',
      startDate: '2026-07-03T18:00:00',
      endDate: '2026-07-03T23:45:00',
      hyperlink: 'https://example.com/events/electronic-garden',
      description: 'Chill and progressive electronic sets in an open garden setting.',
      uploadedBy: 'Beatline',
      uploadedById: 'u-beatline',
      attendingCount: 210,
      interestedCount: 620,
    },
    {
      id: 'ev-6',
      name: 'Jazz & Wine Evening',
      type: 'Concert',
      location: 'Cetatuia, Brasov',
      startDate: '2026-04-28T20:00:00',
      hyperlink: 'https://example.com/events/jazz-wine',
      description: 'Smooth live jazz paired with curated local wine tasting.',
      uploadedBy: 'Ana Pavel',
      uploadedById: 'u-ana',
      attendingCount: 181,
      interestedCount: 355,
    },
    {
      id: 'ev-7',
      name: 'Contemporary Dance Showcase',
      type: 'Performance',
      location: 'Sala Palatului, Bucharest',
      startDate: '2026-05-02T18:30:00',
      hyperlink: 'https://example.com/events/dance-showcase',
      description: 'A multi-crew dance performance with projection mapping.',
      uploadedBy: 'Move Collective',
      uploadedById: 'u-move',
      attendingCount: 98,
      interestedCount: 290,
    },
    {
      id: 'ev-8',
      name: 'Vintage Market Weekend',
      type: 'Festival',
      location: 'Piata Unirii, Iasi',
      startDate: '2026-06-22T10:00:00',
      endDate: '2026-06-23T20:00:00',
      hyperlink: 'https://example.com/events/vintage-market',
      description: 'Vintage fashion, handmade goods, and retro vinyl stalls.',
      uploadedBy: 'Urban Market',
      uploadedById: 'u-urban',
      attendingCount: 267,
      interestedCount: 489,
    },
  ];

  getTrending(limit = 12): Observable<EventCardData[]> {
    return this.sortedByPopular(this.allEvents).pipe(map((events) => events.slice(0, limit)));
  }

  getRecommended(limit = 12): Observable<EventCardData[]> {
    return this.sortedByRecommended(this.allEvents).pipe(map((events) => events.slice(0, limit)));
  }

  getUpcomingForUser(limit = 12): Observable<EventCardData[]> {
    const seeded = this.allEvents.map((event, idx) => ({
      ...event,
      isGoing: idx % 2 === 0,
    }));
    return of(seeded).pipe(
      map((events) => events.filter((event) => event.isGoing)),
      map((events) => this.sortSoonest(events)),
      map((events) => events.slice(0, limit)),
      delay(250)
    );
  }

  getEventsList(query: EventsListQuery): Observable<EventsListResponse> {
    return of(this.allEvents).pipe(
      map((events) => this.filterEvents(events, query)),
      map((events) => this.sortEvents(events, query.sort)),
      map((events) => {
        const start = (query.page - 1) * query.pageSize;
        const end = start + query.pageSize;
        return { items: events.slice(start, end), total: events.length };
      }),
      delay(280)
    );
  }

  getAllEvents(): Observable<EventCardData[]> {
    return of([...this.allEvents]).pipe(delay(120));
  }

  getEventById(eventId: string): Observable<EventCardData | null> {
    return of(this.allEvents.find((event) => event.id === eventId) ?? null).pipe(delay(100));
  }

  addApprovedEvent(event: EventCardData): void {
    this.allEvents = [event, ...this.allEvents];
  }

  private filterEvents(events: EventCardData[], query: EventsListQuery): EventCardData[] {
    const term = (query.filters.search ?? '').trim().toLowerCase();
    const type = (query.filters.type ?? '').trim().toLowerCase();
    const city = (query.filters.city ?? '').trim().toLowerCase();
    const startFrom = query.filters.startFrom ? new Date(query.filters.startFrom).getTime() : null;
    const startTo = query.filters.startTo ? new Date(query.filters.startTo).getTime() : null;

    return events.filter((event) => {
      const eventStart = new Date(event.startDate).getTime();
      const matchesTerm =
        !term ||
        event.name.toLowerCase().includes(term) ||
        event.description.toLowerCase().includes(term) ||
        event.type.toLowerCase().includes(term);
      const matchesType = !type || event.type.toLowerCase().includes(type);
      const matchesCity = !city || event.location.toLowerCase().includes(city);
      const matchesFrom = startFrom === null || eventStart >= startFrom;
      const matchesTo = startTo === null || eventStart <= startTo;
      return matchesTerm && matchesType && matchesCity && matchesFrom && matchesTo;
    });
  }

  private sortEvents(events: EventCardData[], sort: EventsListQuery['sort']): EventCardData[] {
    switch (sort) {
      case 'popular':
        return [...events].sort(
          (a, b) => b.attendingCount + b.interestedCount - (a.attendingCount + a.interestedCount)
        );
      case 'trending':
        return [...events].sort(
          (a, b) =>
            b.attendingCount * 3 +
            b.interestedCount * 1.5 -
            (a.attendingCount * 3 + a.interestedCount * 1.5)
        );
      case 'newest':
        return [...events].sort(
          (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
        );
      case 'soonest':
      default:
        return this.sortSoonest(events);
    }
  }

  private sortSoonest(events: EventCardData[]): EventCardData[] {
    return [...events].sort(
      (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
  }

  private sortedByPopular(events: EventCardData[]): Observable<EventCardData[]> {
    return of(
      [...events].sort(
        (a, b) => b.attendingCount + b.interestedCount - (a.attendingCount + a.interestedCount)
      )
    ).pipe(delay(200));
  }

  private sortedByRecommended(events: EventCardData[]): Observable<EventCardData[]> {
    return of(
      [...events].sort((a, b) => {
        const scoreA = this.recommendationScore(a);
        const scoreB = this.recommendationScore(b);
        return scoreB - scoreA;
      })
    ).pipe(delay(220));
  }

  private recommendationScore(event: EventCardData): number {
    let score = event.interestedCount + event.attendingCount * 2;
    const profilePreferred = ['concert', 'festival', 'performance'];
    if (profilePreferred.some((x) => event.type.toLowerCase().includes(x))) score += 220;
    if (event.location.toLowerCase().includes('bucharest')) score += 140;
    return score;
  }
}

