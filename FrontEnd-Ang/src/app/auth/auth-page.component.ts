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
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { noWhitespaceValidator } from 'app/shared/validators/no-whitespace.validator';
import { passwordValidator } from 'app/shared/validators/password.validator';
import { usernameValidator } from 'app/shared/validators/username.validator';
import { customEmailValidator } from 'app/shared/validators/email.validator';

@Component({
  selector: 'app-auth-page',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, TranslateModule],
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
    email: ['', [Validators.required, noWhitespaceValidator()]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected readonly signupForm = this.fb.nonNullable.group(
    {
      firstName: ['', [Validators.required, noWhitespaceValidator()]],
      lastName: ['', [Validators.required, noWhitespaceValidator()]],
      userName: ['', [Validators.required, usernameValidator()]],
      email: ['', [Validators.required, customEmailValidator]],
      password: ['', [Validators.required, passwordValidator()]],
      confirmPassword: ['', [Validators.required, passwordValidator()]],
    },
    {
      validators: [(group) => this.passwordsMatchValidator(group)],
    }
  );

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

