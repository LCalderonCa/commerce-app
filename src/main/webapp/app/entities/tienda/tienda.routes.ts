import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import TiendaResolve from './route/tienda-routing-resolve.service';

const tiendaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/tienda').then(m => m.Tienda),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/tienda-detail').then(m => m.TiendaDetail),
    resolve: {
      tienda: TiendaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/tienda-update').then(m => m.TiendaUpdate),
    resolve: {
      tienda: TiendaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/tienda-update').then(m => m.TiendaUpdate),
    resolve: {
      tienda: TiendaResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default tiendaRoute;
