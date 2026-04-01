import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Username rules:
 * - 3 to 30 characters
 * - starts with a letter
 * - only letters, numbers, dot, underscore
 */
export function usernameValidator(): ValidatorFn {
  const regex = /^[a-zA-Z][a-zA-Z0-9._]{2,29}$/;

  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string;

    if (!value) return null;

    return regex.test(value)
      ? null
      : { invalidUsername: true };
  };
}
