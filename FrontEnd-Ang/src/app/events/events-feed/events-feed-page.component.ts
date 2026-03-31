import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { EventCardComponent } from '../event-card/event-card.component';
import { EventsState } from 'app/ngxs/state/events.state';
import { LoadRecommendedPage, LoadTrendingPage, LoadUpcomingPage } from 'app/ngxs/actions/events.actions';

type FeedMode = 'trending' | 'upcoming' | 'recommended';

@Component({
  selector: 'app-events-feed-page',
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
  protected page = 1;
  protected readonly pageSize = 4;

  protected get pageTitle(): string {
    if (this.mode === 'upcoming') return 'Upcoming Events (Going)';
    if (this.mode === 'recommended') return 'Recommended Events';
    return 'Trending Events';
  }

  protected get pageIcon(): string {
    if (this.mode === 'upcoming') return 'bi-calendar-check';
    if (this.mode === 'recommended') return 'bi-stars';
    return 'bi-fire';
  }

  protected get pageAccentClass(): string {
    if (this.mode === 'upcoming') return 'accent-upcoming';
    if (this.mode === 'recommended') return 'accent-recommended';
    return 'accent-trending';
  }

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.mode = (data['mode'] as FeedMode) ?? 'trending';
      this.page = 1;
      if (this.mode === 'upcoming') this.store.dispatch(new LoadUpcomingPage());
      else if (this.mode === 'recommended') this.store.dispatch(new LoadRecommendedPage());
      else this.store.dispatch(new LoadTrendingPage());
    });
  }

  protected pageCount(total: number): number {
    return Math.max(1, Math.ceil(total / this.pageSize));
  }

  protected next(total: number): void {
    this.page = Math.min(this.page + 1, this.pageCount(total));
  }

  protected prev(): void {
    this.page = Math.max(this.page - 1, 1);
  }
}

