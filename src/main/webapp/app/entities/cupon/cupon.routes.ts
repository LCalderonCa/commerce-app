import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import CuponResolve from './route/cupon-routing-resolve.service';

const cuponRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/cupon').then(m => m.Cupon),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/cupon-detail').then(m => m.CuponDetail),
    resolve: {
      cupon: CuponResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/cupon-update').then(m => m.CuponUpdate),
    resolve: {
      cupon: CuponResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/cupon-update').then(m => m.CuponUpdate),
    resolve: {
      cupon: CuponResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default cuponRoute;
