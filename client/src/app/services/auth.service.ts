import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';

export interface AuthUser {
  id: string;
  username: string;
}

interface RegisterResponse {
  message: string;
  user: AuthUser;
}

interface LoginResponse {
  message: string;
  token: string;
  user: AuthUser;
}

interface CurrentUserResponse {
  user: AuthUser;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private tokenKey = 'campus-food-guide-token';
  private userState = signal<AuthUser | null>(null);
  //public address of the express api
  private apiUrl = 'https://campus-food-guide-backend.onrender.com/api/auth';

  readonly user = this.userState.asReadonly();

  register(username: string, password: string) {
    return this.http.post<RegisterResponse>(this.apiUrl + '/register', {
        username,
      password
    });
  }

  login(username: string, password: string) {
    return this.http.post<LoginResponse>(this.apiUrl + '/login', {
      username,
      password
    }).pipe(
      tap(response => {
        sessionStorage.setItem(this.tokenKey, response.token);
        this.userState.set(response.user);
      })
    );
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  restoreLogin(): void {
    const token = this.getToken();

    if (!token) {
      this.userState.set(null);
      return;
    }

    const headers = new HttpHeaders({
      Authorization: 'Bearer ' + token
    });

    this.http.get<CurrentUserResponse>(this.apiUrl + '/me', {
      headers
    }).subscribe({
      next: response => {
        this.userState.set(response.user);
      },
      error: error => {
        if (error.status === 401) {
          this.logout();
        }
      }
    });
  }

  logout(): void {
    sessionStorage.removeItem(this.tokenKey);
    this.userState.set(null);
  }
}