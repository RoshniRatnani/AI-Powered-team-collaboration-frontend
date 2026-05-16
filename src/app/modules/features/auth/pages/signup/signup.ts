import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../../../../shared/customValidators/passwordMatch';
import { Store } from '@ngrx/store';
import { SignupUser } from '../../../../../store/auth/auth.action';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class SignupComponent {

  signupForm!: FormGroup;
  isSubmitted: boolean = false;

  constructor(private fb: FormBuilder, private store: Store) {
    this.signupForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      name: ['', [Validators.required]],
      password: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]]
    }, {
      validators: passwordMatchValidator()
    })
  }

  signUp() {
    this.isSubmitted = true;
    if (this.signupForm.valid) {
      this.store.dispatch(SignupUser({ payload: this.signupForm.value }));
      this.isSubmitted = false;
    }
  }

}
