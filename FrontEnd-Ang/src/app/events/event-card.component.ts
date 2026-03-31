import { CommonModule, DatePipe } from '@angular/common';
import { Component, Input, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventCardData } from './event.model';

@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './event-card.component.html',
  styleUrl: './event-card.component.scss',
})
export class EventCardComponent {
  @Input({ required: true }) event!: EventCardData;

  protected readonly isInterested = signal(false);
  protected readonly isGoing = signal(false);

  protected readonly interestedCount = computed(() =>
    this.event ? this.event.interestedCount + (this.isInterested() ? 1 : 0) : 0
  );

  protected readonly attendingCount = computed(() =>
    this.event ? this.event.attendingCount + (this.isGoing() ? 1 : 0) : 0
  );

  protected readonly imageSrc = computed(() => {
    if (!this.event?.imageBase64) return null;
    return `data:image/jpeg;base64,${this.event.imageBase64}`;
  });

  ngOnInit(): void {
    this.isInterested.set(!!this.event.isInterested);
    this.isGoing.set(!!this.event.isGoing);
  }

  protected toggleInterested(): void {
    this.isInterested.update((value) => !value);
  }

  protected toggleGoing(): void {
    this.isGoing.update((value) => !value);
  }

  protected showOnMap(): void {
    const query = encodeURIComponent(this.event.location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank', 'noopener');
  }

  protected openLink(): void {
    window.open(this.event.hyperlink, '_blank', 'noopener');
  }
}

