import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginPayload, SignupPayload } from '../interface/Auth';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  API_URL = environment.API_URL;

  constructor(private http:HttpClient){}

  signup(payload:SignupPayload):Observable<any>{
    return this.http.post(`${this.API_URL}/auth/signup`,payload);
  }
  
  login(payload:LoginPayload):Observable<any>{
    return this.http.post(`${this.API_URL}/auth/login`,payload);
  }
}
