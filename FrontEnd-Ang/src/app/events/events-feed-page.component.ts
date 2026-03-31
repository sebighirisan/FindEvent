import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { EventCardComponent } from './event-card.component';
import { LoadRecommendedPage, LoadTrendingPage, LoadUpcomingPage } from './state/events.actions';
import { EventsState } from './state/events.state';

type FeedMode = 'trending' | 'upcoming' | 'recommended';

@Component({
  selector: 'app-events-feed-page',
  standalone: true,
  imports: [CommonModule, RouterLink, EventCardComponent],
  templateUrl: './events-feed-page.component.html',
  styleUrl: './events-feed-page.component.scss',
})
export class EventsFeedPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  protected readonly loading$ = this.store.select(EventsState.loading);
  protected readonly trending$ = this.store.select(EventsState.trendingPageItems);
  protected readonly recommended$ = this.store.select(EventsState.recommendedPageItems);
  protected readonly upcoming$ = this.store.select(EventsState.upcomingPageItems);
  protected mode: FeedMode = 'trending';

  protected get pageTitle(): string {
    if (this.mode === 'upcoming') return 'Upcoming Events (Going)';
    if (this.mode === 'recommended') return 'Recommended Events';
    return 'Trending Events';
  }

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.mode = (data['mode'] as FeedMode) ?? 'trending';
      if (this.mode === 'upcoming') this.store.dispatch(new LoadUpcomingPage());
      else if (this.mode === 'recommended') this.store.dispatch(new LoadRecommendedPage());
      else this.store.dispatch(new LoadTrendingPage());
    });
  }
}

