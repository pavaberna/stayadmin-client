import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  return inject(AuthService).getToken() ? true : inject(Router).parseUrl('/login');
};

export const guestGuard: CanActivateFn = () => {
  return inject(AuthService).getToken() ? inject(Router).parseUrl('/overview') : true;
};
