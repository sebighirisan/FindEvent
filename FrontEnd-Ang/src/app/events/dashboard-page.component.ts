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

  protected readonly trending$ = this.store.select(EventsState.dashboardTrending);
  protected readonly upcoming$ = this.store.select(EventsState.dashboardUpcoming);
  protected readonly recommended$ = this.store.select(EventsState.dashboardRecommended);
  protected readonly loading$ = this.store.select(EventsState.loading);

  ngOnInit(): void {
    this.store.dispatch(new LoadDashboardData());
  }
}

