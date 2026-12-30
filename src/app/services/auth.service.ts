import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { apiUrl } from '../api-url';
import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';

@Service()
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);

  public login(model: LoginRequest): Observable<LoginResponse> {
    return this.httpClient
      .post<LoginResponse>(`${apiUrl}/auth/login`, model)
      .pipe(tap((result) => localStorage.setItem('token', result.token)));
  }

  public logout(): void {
    localStorage.removeItem('token');
    this.router.navigateByUrl('/login');
  }

  public getToken(): string | null {
    return localStorage.getItem('token');
  }
}
