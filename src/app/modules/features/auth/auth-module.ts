import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Login } from './pages/login/login';
import { SignupComponent } from './pages/signup/signup';
import { ForgotPassword } from './pages/forgot-password/forgot-password';
import { ResetPassword } from './pages/reset-password/reset-password';
import { AuthRoutingModule } from './auth-routing-module';
import { RouterOutlet } from '@angular/router';
import { SharedModule } from '../../shared/shared-module';


@NgModule({
  declarations: [
    Login,
    SignupComponent,
    ForgotPassword,
    ResetPassword
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    RouterOutlet,
    SharedModule
  ]
})
export class AuthModule { }
