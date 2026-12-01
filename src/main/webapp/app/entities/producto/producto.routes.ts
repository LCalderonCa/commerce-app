import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import ProductoResolve from './route/producto-routing-resolve.service';

const productoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/producto').then(m => m.Producto),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/producto-detail').then(m => m.ProductoDetail),
    resolve: {
      producto: ProductoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/producto-update').then(m => m.ProductoUpdate),
    resolve: {
      producto: ProductoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/producto-update').then(m => m.ProductoUpdate),
    resolve: {
      producto: ProductoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default productoRoute;
