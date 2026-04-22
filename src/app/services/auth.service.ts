import { HttpClient } from '@angular/common/http';
// Inject platform token so we can detect browser vs server runtime.
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
// Angular helper used to check if current runtime is browser.
import { isPlatformBrowser } from '@angular/common';
import { Registration } from '../interfaces/registration';
import { Login } from '../interfaces/login';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8000/api';

  constructor(
    private http: HttpClient,
    // PLATFORM_ID tells us where the code is running (browser/server).
    @Inject(PLATFORM_ID) private platformId: object
  ) {}
  
  registration(data: Registration) {
    return this.http.post(`${this.apiUrl}/registration`, data);
  }
  login(data: Login) {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  isLoggedIn(): boolean {
    // Prevent `localStorage` access during SSR (Node has no localStorage).
    if (!isPlatformBrowser(this.platformId)) {
      // Safe default on server: user is treated as logged out.
      return false;
    }
    // Browser-only token check.
    return !!localStorage.getItem('token');
  }

  logout() {
    // Skip logout storage operation on server to avoid ReferenceError.
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    // Browser-only token removal.
    localStorage.removeItem('token');
  }
}
