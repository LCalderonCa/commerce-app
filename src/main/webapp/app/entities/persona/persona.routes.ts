import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import PersonaResolve from './route/persona-routing-resolve.service';

const personaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/persona').then(m => m.Persona),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/persona-detail').then(m => m.PersonaDetail),
    resolve: {
      persona: PersonaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/persona-update').then(m => m.PersonaUpdate),
    resolve: {
      persona: PersonaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/persona-update').then(m => m.PersonaUpdate),
    resolve: {
      persona: PersonaResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default personaRoute;
