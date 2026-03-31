import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { EventCardData } from '../../shared/models/event.model';
import { EventsApiService } from '../../services/events-api.service';

@Component({
  selector: 'app-event-details-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './event-details-page.component.html',
  styleUrl: './event-details-page.component.scss',
})
export class EventDetailsPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly eventsApi = inject(EventsApiService);

  protected loading = true;
  protected event: EventCardData | null = null;

  ngOnInit(): void {
    this.route.paramMap
      .pipe(switchMap((params) => this.eventsApi.getEventById(params.get('id') ?? '')))
      .subscribe((event) => {
        this.event = event;
        this.loading = false;
      });
  }

  protected get imageSrc(): string | null {
    if (!this.event?.imageBase64) return null;
    return `data:image/jpeg;base64,${this.event.imageBase64}`;
  }

  protected showOnMap(): void {
    if (!this.event) return;
    const query = encodeURIComponent(this.event.location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank', 'noopener');
  }

  protected openLink(): void {
    if (!this.event) return;
    window.open(this.event.hyperlink, '_blank', 'noopener');
  }
}

