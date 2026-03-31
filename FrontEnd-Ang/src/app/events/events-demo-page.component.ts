import { Component } from '@angular/core';
import { EventCardComponent } from './event-card.component';
import { EventCardData } from './event.model';

@Component({
  selector: 'app-events-demo-page',
  standalone: true,
  imports: [EventCardComponent],
  templateUrl: './events-demo-page.component.html',
  styleUrl: './events-demo-page.component.scss',
})
export class EventsDemoPageComponent {
  protected readonly sampleEvent: EventCardData = {
    id: 'demo-sample',
    name: 'Rock in the City',
    type: 'Concert',
    location: 'Piata Constitutiei, Bucharest, Romania',
    startDate: '2026-09-20T22:00:00',
    endDate: '2026-09-21T01:00:00',
    hyperlink: 'https://example.com/events/rock-in-the-city',
    description:
      'An open-air concert with top local and international bands, street food, and live visual effects in the city center.',
    uploadedBy: 'Alex Popescu',
    uploadedById: 'u-alex',
    attendingCount: 324,
    interestedCount: 871,
  };
}

