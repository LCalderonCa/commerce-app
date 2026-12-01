import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import UbigeoResolve from './route/ubigeo-routing-resolve.service';

const ubigeoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/ubigeo').then(m => m.Ubigeo),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/ubigeo-detail').then(m => m.UbigeoDetail),
    resolve: {
      ubigeo: UbigeoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/ubigeo-update').then(m => m.UbigeoUpdate),
    resolve: {
      ubigeo: UbigeoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/ubigeo-update').then(m => m.UbigeoUpdate),
    resolve: {
      ubigeo: UbigeoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default ubigeoRoute;
