import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import InventarioResolve from './route/inventario-routing-resolve.service';

const inventarioRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/inventario').then(m => m.Inventario),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/inventario-detail').then(m => m.InventarioDetail),
    resolve: {
      inventario: InventarioResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/inventario-update').then(m => m.InventarioUpdate),
    resolve: {
      inventario: InventarioResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/inventario-update').then(m => m.InventarioUpdate),
    resolve: {
      inventario: InventarioResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default inventarioRoute;
