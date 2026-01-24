import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function minimumAgeValidator(minAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const age = parseInt(control.value, 10);
    return age < minAge ? { minimumAge: { requiredAge: minAge, actualAge: age } } : null;
  };
}
