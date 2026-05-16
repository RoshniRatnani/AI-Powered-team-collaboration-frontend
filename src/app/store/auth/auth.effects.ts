import { Injectable, inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { mergeMap, map, catchError, of, tap } from "rxjs";
import * as AuthActions from "./auth.action";
import { Auth } from "../../services/auth";
import { Router } from "@angular/router";
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(Auth);
  private toastService = inject(ToastrService);
  private router = inject(Router);
  
  signup$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.SignupUser),
      mergeMap((action) =>
        this.authService.signup(action.payload).pipe(
          map((response: any) =>{
            this.toastService.success(response.message)
            return AuthActions.SignupSuccess({
              response: response.user
            })}
          ),
          tap(() => this.router.navigate(['/login'])),
          catchError((error) =>{
            this.toastService.error(error.error?.message)
            return of(
              AuthActions.SignupFailure({
                error: error.error?.message || "Signup failed"
              })
            )}
          )
        )
      )
    )
  );

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.LoginUser),
      mergeMap((action) =>
        this.authService.login(action.payload).pipe(
          map((response: any) =>{
            this.toastService.success(response.message)
            return AuthActions.LoginSuccess({
              response: response
            })}
          ),
          catchError((error) =>{
            this.toastService.error(error.error?.message)
            return of(
              AuthActions.LoginFailure({
                error: error.error?.message || "Login failed"
              })
            )}
          )
        )
      )
    )
  );
}