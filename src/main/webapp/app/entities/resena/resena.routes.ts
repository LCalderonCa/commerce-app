import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import ResenaResolve from './route/resena-routing-resolve.service';

const resenaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/resena').then(m => m.Resena),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/resena-detail').then(m => m.ResenaDetail),
    resolve: {
      resena: ResenaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/resena-update').then(m => m.ResenaUpdate),
    resolve: {
      resena: ResenaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/resena-update').then(m => m.ResenaUpdate),
    resolve: {
      resena: ResenaResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default resenaRoute;
