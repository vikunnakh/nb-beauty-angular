import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Registration } from '../interfaces/registration';
import { Login } from '../interfaces/login';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }
  
  registration(data: Registration) {
    return this.http.post(`${this.apiUrl}/registration`, data);
  }
  login(data: Login) {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  isLoggedIn(): boolean {
  return !!localStorage.getItem('token');
  }

  logout() {
  localStorage.removeItem('token');
  }
}
