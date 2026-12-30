import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { apiUrl } from '../api-url';
import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';

@Service()
export class AuthService {
  private readonly httpClient = inject(HttpClient);

  public login(model: LoginRequest): Observable<LoginResponse> {
    return this.httpClient
      .post<LoginResponse>(`${apiUrl}/auth/login`, model)
      .pipe(tap((result) => localStorage.setItem('token', result.token)));
  }
}
