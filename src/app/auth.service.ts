import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  role?: string;      // 'Admin' / 'Student'
  userName?: string;  // from API (optional)
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // 👇 your Web API base URL
  private baseApiUrl = 'https://localhost:7208';

  // keys for browser localStorage
  private readonly USERNAME_KEY = 'username';
  private readonly ROLE_KEY = 'role';

  constructor(private http: HttpClient) { }

  // === 1) Call .NET API ===
  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.baseApiUrl}/api/Auth/login`,
      request
    );
  }

  // === 2) Save login info (username + role) ===
  setSession(username: string, role: string | undefined) {
    localStorage.setItem(this.USERNAME_KEY, username);

    if (role) {
      localStorage.setItem(this.ROLE_KEY, role);
    }
  }

  // === 3) Clear login info (logout) ===
  logout() {
    localStorage.removeItem(this.USERNAME_KEY);
    localStorage.removeItem(this.ROLE_KEY);
  }

  // === 4) Helpers used in HTML templates ===
  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.USERNAME_KEY);
  }

  getUsername(): string | null {
    return localStorage.getItem(this.USERNAME_KEY);
  }

  getRole(): string | null {
    return localStorage.getItem(this.ROLE_KEY);
  }
   getApiBaseUrl(): string {
    return this.baseApiUrl;
  }
}
