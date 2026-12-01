import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import CarritoItemResolve from './route/carrito-item-routing-resolve.service';

const carritoItemRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/carrito-item').then(m => m.CarritoItem),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/carrito-item-detail').then(m => m.CarritoItemDetail),
    resolve: {
      carritoItem: CarritoItemResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/carrito-item-update').then(m => m.CarritoItemUpdate),
    resolve: {
      carritoItem: CarritoItemResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/carrito-item-update').then(m => m.CarritoItemUpdate),
    resolve: {
      carritoItem: CarritoItemResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default carritoItemRoute;
