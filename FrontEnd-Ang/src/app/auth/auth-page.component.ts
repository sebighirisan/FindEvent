import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { map } from 'rxjs';

type AuthMode = 'login' | 'signup';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, RouterLinkActive],
  templateUrl: './auth-page.component.html',
  styleUrl: './auth-page.component.scss',
})
export class AuthPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  protected readonly mode = toSignal(
    this.route.data.pipe(
      map((data) => (data['mode'] === 'signup' ? 'signup' : 'login'))
    ),
    { initialValue: 'login' }
  );

  protected readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected readonly signupForm = this.fb.nonNullable.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(8)]],
    },
    {
      validators: [(group) => this.passwordsMatchValidator(group)],
    }
  );

  protected demoNotice = 'Demo UI only (no backend yet).';

  protected onSubmit(): void {
    if (this.mode() === 'login') {
      this.loginForm.markAllAsTouched();
      if (this.loginForm.invalid) return;
    } else {
      this.signupForm.markAllAsTouched();
      if (this.signupForm.invalid) return;
    }

    // TODO: connect to real authentication when backend is ready.
    // Keeping it non-invasive for now.
    // eslint-disable-next-line no-alert
    alert('Submitted (demo).');
  }

  protected get passwordMismatch(): boolean {
    const error = this.signupForm.errors?.['passwordMismatch'];
    return !!error && this.signupForm.touched;
  }

  private passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value ?? '';
    const confirmPassword = group.get('confirmPassword')?.value ?? '';
    if (!password || !confirmPassword) return null;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }
}

