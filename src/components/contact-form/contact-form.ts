import { Component, inject, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { minimumAgeValidator } from '../../validators/minimunAge.validator';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm implements OnInit {
  searchCtrl = new FormControl('', [Validators.required, Validators.email]);
  // userForm = new FormGroup({
  //   firstName: new FormControl('joe', [Validators.required, Validators.min(4)]),
  //   lastName: new FormControl('jill', Validators.required),
  // });

  fb = inject(FormBuilder);
  userForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
  });

  contactForm!: FormGroup;

  ngOnInit(): void {
    this.buildForm();
    console.log(this.contactForm.value);
    this.listenToSearch();
  }

  buildForm() {
    this.contactForm = this.fb.group(
      {
        name: ['', Validators.required],
        email: ['', [Validators.email, Validators.required]],
        age: [null, [Validators.required, minimumAgeValidator(20)]],
        phoneNumbers: this.fb.array([]),
      },
      { validators: [] },
    );
  }

  get contactFormControls() {
    return this.contactForm.controls;
  }

  listenToSearch() {
    this.searchCtrl.valueChanges.subscribe((data) => {
      console.log(data);
    });
  }

  submitForm() {
    if (this.contactForm.valid) console.log(this.contactForm.value);
  }

  get disabled() {
    return this.contactForm.invalid;
  }

  get phoneNumbersArray() {
    return this.contactForm.get('phoneNumbers') as FormArray;
  }

  addPhoneNumber() {
    const phoneGroup = this.fb.group({
      number: ['', Validators.required],
      type: ['mobile', Validators.required],
    });
    this.phoneNumbersArray.push(phoneGroup);
    const fg = [
      {
        number: 1,
        type: 'lop',
      },
      {
        number: 20,
        type: 'jill',
      },
    ];
  }

  removePhoneNumber(index: number) {
    this.phoneNumbersArray.removeAt(index);
  }

  searchProduct() {
    if (this.searchCtrl.valid) {
      /////search
    }
  }

  test() {
    const myObj = {
      name: 'john',
      race: 'african',
    };

    console.log(myObj['name']);
    console.log(myObj.name);

    //  const controls = {
    //   name: {errors: {}, valid: true, invalid: true, dirty: false},
    //   email: {errors: {required: true, email: true}, valid: true, invalid: true, dirty: false},
    //   age: {errors: {}, valid: true, invalid: true, dirty: false}
    //  }
    //  controls['email']?.dirty && controls['email']?.errors?.['email']

    // const arrayOfControls = [
    //   {
    //     name: { errors: {}, valid: true, invalid: true, dirty: false },
    //     email: {
    //       errors: { required: true, email: true },
    //       valid: true,
    //       invalid: true,
    //       dirty: false,
    //     },
    //     age: { errors: {}, valid: true, invalid: true, dirty: false },
    //   },
    //   {
    //     name: { errors: {}, valid: true, invalid: true, dirty: false },
    //     email: {
    //       errors: { required: true, email: true },
    //       valid: true,
    //       invalid: true,
    //       dirty: false,
    //     },
    //     age: { errors: {}, valid: true, invalid: true, dirty: false },
    //   },
    // ];
  }

  get isSearchInvalid() {
    return this.searchCtrl.invalid;
  }

  update() {
    //updating an existing form values
    this.userForm.setValue({
      firstName: 'jooo',
      lastName: 'sdd',
    });
    //updating an item in a form array
    this.phoneNumbersArray.at(1).patchValue({ type: '', number: '' });
  }

  getMessage(formInputName: string) {
    const control = this.contactForm.get(formInputName);
    let error = '';
    if (control?.hasError('required') && formInputName === 'name') {
      error = ' Please enter a name';
    }

    return error;
  }
}
