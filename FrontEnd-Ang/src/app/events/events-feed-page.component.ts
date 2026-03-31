import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { EventCardComponent } from './event-card.component';
import { EventsActions } from './state/events.actions';
import {
  selectLoading,
  selectRecommendedPageItems,
  selectTrendingPageItems,
  selectUpcomingPageItems,
} from './state/events.selectors';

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

  protected readonly loading$ = this.store.select(selectLoading);
  protected readonly trending$ = this.store.select(selectTrendingPageItems);
  protected readonly recommended$ = this.store.select(selectRecommendedPageItems);
  protected readonly upcoming$ = this.store.select(selectUpcomingPageItems);
  protected mode: FeedMode = 'trending';

  protected get pageTitle(): string {
    if (this.mode === 'upcoming') return 'Upcoming Events (Going)';
    if (this.mode === 'recommended') return 'Recommended Events';
    return 'Trending Events';
  }

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.mode = (data['mode'] as FeedMode) ?? 'trending';
      if (this.mode === 'upcoming') this.store.dispatch(EventsActions.loadUpcomingPage());
      else if (this.mode === 'recommended') this.store.dispatch(EventsActions.loadRecommendedPage());
      else this.store.dispatch(EventsActions.loadTrendingPage());
    });
  }
}

