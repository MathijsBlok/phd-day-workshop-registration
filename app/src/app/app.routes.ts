import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { Registration } from './pages/registration/registration';
import { Confirmation } from './pages/confirmation/confirmation';
import { RegistrationClosed } from './pages/registration-closed/registration-closed';

const REGISTRATION_CLOSED = false;

export const routes: Routes = REGISTRATION_CLOSED ? [
  {
    path: '',
    component: RegistrationClosed
  },
  {
    path: '**',
    component: PageNotFound
  }
] : [
  {
    path: '',
    component: Home
  },
  {
    path: 'registration',
    component: Registration
  },
  {
    path: 'confirmation',
    component: Confirmation
  },
  {
    path: '**',
    component: PageNotFound
  }
];
