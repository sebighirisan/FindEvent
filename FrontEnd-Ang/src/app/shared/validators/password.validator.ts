import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Password rules:
 * - 10 to 128 characters
 * - at least 1 lowercase, 1 uppercase, 1 number, 1 special char
 */
export function passwordValidator(): ValidatorFn {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,128}$/;

  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string;

    if (!value) return null;

    return regex.test(value)
      ? null
      : { invalidPassword: true };
  };
}
