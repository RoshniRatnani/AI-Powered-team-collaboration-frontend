export interface SignupPayload{
  email:string;
  password:string;
  confirmPassword:string;
  name:string;
}

export interface LoginPayload{
  email:string;
  password:string;
}