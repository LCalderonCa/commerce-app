import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import CarritoResolve from './route/carrito-routing-resolve.service';

const carritoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/carrito').then(m => m.Carrito),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/carrito-detail').then(m => m.CarritoDetail),
    resolve: {
      carrito: CarritoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/carrito-update').then(m => m.CarritoUpdate),
    resolve: {
      carrito: CarritoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/carrito-update').then(m => m.CarritoUpdate),
    resolve: {
      carrito: CarritoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default carritoRoute;
