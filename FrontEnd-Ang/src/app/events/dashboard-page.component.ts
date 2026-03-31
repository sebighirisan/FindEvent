import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { EventCardComponent } from './event-card.component';
import { EventsActions } from './state/events.actions';
import {
  selectDashboardRecommended,
  selectDashboardTrending,
  selectDashboardUpcoming,
  selectLoading,
} from './state/events.selectors';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink, EventCardComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
})
export class DashboardPageComponent implements OnInit {
  private readonly store = inject(Store);

  protected readonly trending$ = this.store.select(selectDashboardTrending);
  protected readonly upcoming$ = this.store.select(selectDashboardUpcoming);
  protected readonly recommended$ = this.store.select(selectDashboardRecommended);
  protected readonly loading$ = this.store.select(selectLoading);

  ngOnInit(): void {
    this.store.dispatch(EventsActions.loadDashboardData());
  }
}

