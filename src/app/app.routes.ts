import { Routes } from '@angular/router';
import { LoginPage } from './pages/login-page/login-page';
import { OverviewPage } from './pages/overview-page/overview-page';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginPage,
    title: 'Bejelentkezés - StayAdmin',
  },
  {
    path: 'overview',
    component: OverviewPage,
    title: 'Áttekintés - StayAdmin',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
