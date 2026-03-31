import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EventSubmission } from '../../models/event.model';
import { EventModerationService } from 'app/services/event-moderation.service';

@Component({
  selector: 'app-add-event-page',

  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-event-page.component.html',
  styleUrl: './add-event-page.component.scss',
})
export class AddEventPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly moderation = inject(EventModerationService);

  protected lastSubmission: EventSubmission | null = null;

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    type: ['', [Validators.required]],
    location: ['', [Validators.required, Validators.minLength(3)]],
    startDate: ['', [Validators.required]],
    endDate: [''],
    hyperlink: ['', [Validators.required]],
    imageBase64: [''],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    const submission = this.moderation.submit({
      name: value.name,
      type: value.type,
      location: value.location,
      startDate: value.startDate,
      endDate: value.endDate || null,
      hyperlink: value.hyperlink,
      imageBase64: value.imageBase64 || null,
      description: value.description,
      uploadedBy: 'Alex Popescu',
      uploadedById: 'u-alex',
    });
    this.lastSubmission = submission;
    this.form.reset();
  }
}

