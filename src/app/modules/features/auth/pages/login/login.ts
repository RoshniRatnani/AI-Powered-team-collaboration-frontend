import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { LoginUser } from '../../../../../store/auth/auth.action';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginForm: FormGroup;
  isSubmitted: boolean = false;

  constructor(private fb:FormBuilder, private store:Store){
    this.loginForm = this.fb.group({
      email: ['',[Validators.required,Validators.email]],
      password: ['',[Validators.required]]
    })
  }

  userLogin(){
    console.log("Here+++++", this.loginForm.value)
    this.isSubmitted = true;
    if(this.loginForm.valid){
      this.store.dispatch(LoginUser({payload:this.loginForm.value}));
      this.isSubmitted = false;
    }
  }

}
