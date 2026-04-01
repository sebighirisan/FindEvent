import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { EventCardComponent } from '../events/event-card/event-card.component';
import { EventsState } from 'app/ngxs/state/events.state';
import { LoadDashboardData } from 'app/ngxs/actions/events.actions';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, EventCardComponent, TranslateModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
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

