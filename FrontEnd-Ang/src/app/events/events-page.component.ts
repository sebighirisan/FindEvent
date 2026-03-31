import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest } from 'rxjs';
import { EventCardComponent } from './event-card.component';
import { EventsListQuery, EventsSort } from './event.model';
import { EventsActions } from './state/events.actions';
import { selectListItems, selectListQuery, selectListTotal, selectLoading } from './state/events.selectors';

@Component({
  selector: 'app-events-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, EventCardComponent],
  templateUrl: './events-page.component.html',
  styleUrl: './events-page.component.scss',
})
export class EventsPageComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly items$ = this.store.select(selectListItems);
  protected readonly total$ = this.store.select(selectListTotal);
  protected readonly loading$ = this.store.select(selectLoading);
  protected readonly query$ = this.store.select(selectListQuery);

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
      this.store.dispatch(EventsActions.loadEventsList({ query }));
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
    combineLatest([this.total$, this.query$]).subscribe(([total, query]) => {
      const maxPage = Math.max(1, Math.ceil(total / query.pageSize));
      if (query.page >= maxPage) return;
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { page: query.page + 1 },
        queryParamsHandling: 'merge',
      });
    }).unsubscribe();
  }

  protected prevPage(): void {
    this.query$.subscribe((query) => {
      if (query.page <= 1) return;
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { page: query.page - 1 },
        queryParamsHandling: 'merge',
      });
    }).unsubscribe();
  }
}

