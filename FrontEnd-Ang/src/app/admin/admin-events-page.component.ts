import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EventSubmission } from '../models/event.model';
import { EventModerationService } from 'app/services/event-moderation.service';

@Component({
  selector: 'app-admin-events-page',
  imports: [CommonModule],
  templateUrl: './admin-events-page.component.html',
  styleUrl: './admin-events-page.component.scss',
})
export class AdminEventsPageComponent implements OnInit {
  private readonly moderation = inject(EventModerationService);

  protected pending$!: Observable<EventSubmission[]>;
  protected processed$!: Observable<EventSubmission[]>;

  ngOnInit(): void {
    this.pending$ = this.moderation.pending$;
    this.processed$ = this.moderation.processed$;
  }

  protected approve(submissionId: string): void {
    this.moderation.approve(submissionId);
  }

  protected reject(submissionId: string): void {
    const reason = prompt('Please provide a rejection reason:');
    if (reason === null) return;
    const trimmed = reason.trim();
    if (!trimmed) {
      alert('Rejection reason is required.');
      return;
    }
    this.moderation.reject(submissionId, trimmed);
  }
}

