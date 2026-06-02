import { Routes } from '@angular/router';

import { LoginForma } from './components/login-forma/login-forma';
import { Projekti } from './components/projekti/projekti';
import { DetaljiProjekta } from './components/detalji-projekta/detalji-projekta';
import { FormaZadatka } from './components/forma-zadatka/forma-zadatka';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: LoginForma
  },

  {
    path: 'login',
    component: LoginForma
  },

  {
    path: 'projekti',
    component: Projekti,
    canActivate: [authGuard]
  },

  {
    path: 'projekti/:id',
    component: DetaljiProjekta,
    canActivate: [authGuard]
  },

  {
    path: 'projekti/:projekatId/novi-zadatak',
    component: FormaZadatka,
    canActivate: [authGuard]
  },

  {
    path: 'izmena-zadatka/:id',
    component: FormaZadatka,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'projekti'
  }
];