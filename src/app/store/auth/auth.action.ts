import { createAction, props } from "@ngrx/store";
import { LoginPayload, SignupPayload } from "../../interface/Auth";

export const LoginUser = createAction('[Auth Login]', props<{ payload: LoginPayload }>());
export const LoginSuccess = createAction('[Auth LoginSuccess]', props<{ response: any }>());
export const LoginFailure = createAction('[Auth LoginFailure]', props<{ error: any }>());

export const SignupUser = createAction('[Auth Signup]', props<{ payload: SignupPayload }>());
export const SignupSuccess = createAction('[Auth SignupSuccess]', props<{ response: any }>());
export const SignupFailure = createAction('[Auth SignupFailure]', props<{ error: any }>());