import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppTheme, ThemeService } from '../core/theme.service';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings-page.component.html',
  styleUrl: './settings-page.component.scss',
})
export class SettingsPageComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly themeService = inject(ThemeService);

  protected readonly preferencesForm = this.fb.nonNullable.group({
    language: ['en'],
    theme: ['system' as AppTheme],
    pushNotifications: [true],
    emailNotifications: [true],
  });

  protected readonly accountForm = this.fb.nonNullable.group(
    {
      email: ['user@example.com', [Validators.required, Validators.email]],
      currentPassword: ['', [Validators.required, Validators.minLength(8)]],
      newPassword: ['', [Validators.minLength(8)]],
      confirmPassword: ['', [Validators.minLength(8)]],
    },
    {
      validators: (control) => {
        const newPassword = control.get('newPassword')?.value ?? '';
        const confirmPassword = control.get('confirmPassword')?.value ?? '';
        if (!newPassword && !confirmPassword) return null;
        return newPassword === confirmPassword ? null : { passwordMismatch: true };
      },
    }
  );

  protected preferencesSaved = false;
  protected accountSaved = false;

  ngOnInit(): void {
    this.preferencesForm.patchValue(
      {
        theme: this.themeService.getTheme(),
      },
      { emitEvent: false }
    );
  }

  protected savePreferences(): void {
    const selectedTheme = this.preferencesForm.controls.theme.value as AppTheme;
    this.themeService.applyTheme(selectedTheme);
    this.preferencesSaved = true;
    setTimeout(() => {
      this.preferencesSaved = false;
    }, 2500);
  }

  protected saveAccount(): void {
    this.accountForm.markAllAsTouched();
    if (this.accountForm.invalid) return;

    this.accountSaved = true;
    setTimeout(() => {
      this.accountSaved = false;
    }, 2500);
  }

  protected get passwordMismatch(): boolean {
    return !!this.accountForm.errors?.['passwordMismatch'] && this.accountForm.touched;
  }
}

