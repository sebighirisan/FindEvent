import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { EventCardData, EventSubmission, EventSubmissionDraft } from '../models/event.model';
import { EventsApiService } from '../services/events-api.service';

@Injectable({ providedIn: 'root' })
export class EventModerationService {
  private readonly submissionsSubject = new BehaviorSubject<EventSubmission[]>([]);

  constructor(private readonly eventsApi: EventsApiService) {}

  get pending$(): Observable<EventSubmission[]> {
    return this.submissionsSubject.asObservable().pipe(
      map((items) => items.filter((item) => item.status === 'PENDING'))
    );
  }

  get processed$(): Observable<EventSubmission[]> {
    return this.submissionsSubject.asObservable().pipe(
      map((items) => items.filter((item) => item.status !== 'PENDING'))
    );
  }

  submit(draft: EventSubmissionDraft): EventSubmission {
    const submission: EventSubmission = {
      ...draft,
      id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      status: 'PENDING',
    };

    this.submissionsSubject.next([submission, ...this.submissionsSubject.value]);
    return submission;
  }

  approve(submissionId: string): void {
    const current = this.submissionsSubject.value;
    const target = current.find((item) => item.id === submissionId);
    if (!target || target.status !== 'PENDING') return;

    this.eventsApi.addApprovedEvent(this.toEventCard(target));
    this.submissionsSubject.next(
      current.map((item) =>
        item.id === submissionId ? { ...item, status: 'APPROVED', rejectionReason: undefined } : item
      )
    );
  }

  reject(submissionId: string, reason: string): void {
    const trimmed = reason.trim();
    if (!trimmed) return;
    this.submissionsSubject.next(
      this.submissionsSubject.value.map((item) =>
        item.id === submissionId ? { ...item, status: 'REJECTED', rejectionReason: trimmed } : item
      )
    );
  }

  private toEventCard(submission: EventSubmission): EventCardData {
    return {
      id: submission.id.replace('sub-', 'ev-'),
      name: submission.name,
      type: submission.type,
      location: submission.location,
      startDate: submission.startDate,
      endDate: submission.endDate ?? null,
      hyperlink: submission.hyperlink,
      imageBase64: submission.imageBase64 ?? null,
      description: submission.description,
      uploadedBy: submission.uploadedBy,
      uploadedById: submission.uploadedById,
      attendingCount: 0,
      interestedCount: 0,
    };
  }
}

