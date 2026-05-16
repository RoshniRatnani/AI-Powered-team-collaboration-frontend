import { createReducer, on } from "@ngrx/store";
import { LoginFailure, LoginSuccess, LoginUser, SignupUser, SignupFailure, SignupSuccess } from "./auth.action";

export interface AuthState {
  user: any;
  error: any;
  loading: boolean
}

export const initialState: AuthState = {
  user: null,
  error: null,
  loading: false
}

export const authReducer = createReducer(
  initialState,
  on(LoginUser, (state,action) => ({
    ...state,
    user: action,
    error: null,
    loading: true
  })),
  on(LoginSuccess, (state, action) => ({
    ...state,
    user: action,
    loading: false,
  })),
  on(LoginFailure, (state, action) => ({
    ...state,
    error: action.error,
    loading: false,
  })),
  on(SignupUser, (state) => ({
    ...state,
    error: null,
    loading: true
  })),
  on(SignupSuccess, (state, action) => ({
    ...state,
    loading: false,
  })),
  on(SignupFailure, (state, action) => ({
    ...state,
    error: action.error,
    loading: false,
  }))
)