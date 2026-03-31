import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { EventCardComponent } from './event-card.component';
import { LoadDashboardData } from './state/events.actions';
import { EventsState } from './state/events.state';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink, EventCardComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
})
export class DashboardPageComponent implements OnInit {
  private readonly store = inject(Store);
  protected readonly pageSize = 2;
  protected trendingPage = 1;
  protected upcomingPage = 1;
  protected recommendedPage = 1;

  protected readonly trending$ = this.store.select(EventsState.dashboardTrending);
  protected readonly upcoming$ = this.store.select(EventsState.dashboardUpcoming);
  protected readonly recommended$ = this.store.select(EventsState.dashboardRecommended);
  protected readonly loading$ = this.store.select(EventsState.loading);

  ngOnInit(): void {
    this.store.dispatch(new LoadDashboardData());
  }

  protected pageCount(total: number): number {
    return Math.max(1, Math.ceil(total / this.pageSize));
  }

  protected next(section: 'trending' | 'upcoming' | 'recommended', total: number): void {
    const max = this.pageCount(total);
    if (section === 'trending') this.trendingPage = Math.min(this.trendingPage + 1, max);
    if (section === 'upcoming') this.upcomingPage = Math.min(this.upcomingPage + 1, max);
    if (section === 'recommended') this.recommendedPage = Math.min(this.recommendedPage + 1, max);
  }

  protected prev(section: 'trending' | 'upcoming' | 'recommended'): void {
    if (section === 'trending') this.trendingPage = Math.max(this.trendingPage - 1, 1);
    if (section === 'upcoming') this.upcomingPage = Math.max(this.upcomingPage - 1, 1);
    if (section === 'recommended') this.recommendedPage = Math.max(this.recommendedPage - 1, 1);
  }
}

