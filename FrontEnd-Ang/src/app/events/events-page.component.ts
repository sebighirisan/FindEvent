import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { combineLatest, map } from 'rxjs';
import { EventCardComponent } from './event-card/event-card.component';
import { EventsListQuery, EventsSort } from '../shared/models/event.model';
import { EventsState } from 'app/ngxs/state/events.state';
import { LoadEventsList } from 'app/ngxs/actions/events.actions';

@Component({
  selector: 'app-events-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, EventCardComponent],
  templateUrl: './events-page.component.html',
  styleUrl: './events-page.component.scss',
})
export class EventsPageComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly items$ = this.store.select(EventsState.listItems);
  protected readonly total$ = this.store.select(EventsState.listTotal);
  protected readonly loading$ = this.store.select(EventsState.loading);
  protected readonly query$ = this.store.select(EventsState.listQuery);
  protected readonly pager = toSignal(
    combineLatest([this.total$, this.query$]).pipe(
      map(([total, query]) => {
        const maxPage = Math.max(1, Math.ceil(total / query.pageSize));
        return { currentPage: query.page, maxPage };
      })
    ),
    { initialValue: { currentPage: 1, maxPage: 1 } }
  );

  protected readonly form = this.fb.nonNullable.group({
    search: [''],
    type: [''],
    city: [''],
    startFrom: [''],
    startTo: [''],
    sort: ['soonest' as EventsSort],
  });

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const query: EventsListQuery = {
        page: Number(params.get('page') ?? 1),
        pageSize: Number(params.get('pageSize') ?? 6),
        sort: (params.get('sort') as EventsSort) ?? 'soonest',
        filters: {
          search: params.get('search') ?? '',
          type: params.get('type') ?? '',
          city: params.get('city') ?? '',
          startFrom: params.get('startFrom') ?? '',
          startTo: params.get('startTo') ?? '',
        },
      };
      this.form.patchValue(
        {
          search: query.filters.search ?? '',
          type: query.filters.type ?? '',
          city: query.filters.city ?? '',
          startFrom: query.filters.startFrom ?? '',
          startTo: query.filters.startTo ?? '',
          sort: query.sort,
        },
        { emitEvent: false }
      );
      this.store.dispatch(new LoadEventsList(query));
    });
  }

  protected applyFilters(): void {
    const value = this.form.getRawValue();
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        page: 1,
        pageSize: 6,
        search: value.search || null,
        type: value.type || null,
        city: value.city || null,
        startFrom: value.startFrom || null,
        startTo: value.startTo || null,
        sort: value.sort,
      },
      queryParamsHandling: 'merge',
    });
  }

  protected nextPage(): void {
    const { currentPage, maxPage } = this.pager();
    if (currentPage >= maxPage) return;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: currentPage + 1 },
      queryParamsHandling: 'merge',
    });
  }

  protected prevPage(): void {
    const { currentPage } = this.pager();
    if (currentPage <= 1) return;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: currentPage - 1 },
      queryParamsHandling: 'merge',
    });
  }
}

