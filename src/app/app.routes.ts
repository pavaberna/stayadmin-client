import { Routes } from '@angular/router';
import { Layout } from './components/layout/layout';
import { authGuard, guestGuard } from './guards/auth.guard';
import { BookingsPage } from './pages/bookings-page/bookings-page';
import { LoginPage } from './pages/login-page/login-page';
import { OverviewPage } from './pages/overview-page/overview-page';
import { PropertiesPage } from './pages/properties-page/properties-page';
import { PropertyFormPage } from './pages/property-form-page/property-form-page';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginPage,
    canActivate: [guestGuard],
    title: 'Bejelentkezés - StayAdmin',
  },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'overview' },
      { path: 'overview', component: OverviewPage, title: 'Áttekintés - StayAdmin' },
      { path: 'properties', component: PropertiesPage, title: 'Szálláshelyek - StayAdmin' },
      {
        path: 'properties/new',
        component: PropertyFormPage,
        title: 'Új szálláshely - StayAdmin',
      },
      {
        path: 'properties/:id',
        component: PropertyFormPage,
        title: 'Szálláshely szerkesztése - StayAdmin',
      },
      { path: 'bookings', component: BookingsPage, title: 'Foglalások - StayAdmin' },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
