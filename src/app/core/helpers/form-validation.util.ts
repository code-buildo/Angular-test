import { FormControl, FormGroup } from '@angular/forms';

export const validateAllFormFields = (formGroup: FormGroup): void => {
  Object.keys(formGroup.controls).forEach((field: string): void => {
    const control = formGroup.get(field);
    if (control instanceof FormControl) {
      control.markAsTouched({onlySelf: true});
    } else if (control instanceof FormGroup) {
      validateAllFormFields(control);
    }
  });
};
