import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import ProductoImagenResolve from './route/producto-imagen-routing-resolve.service';

const productoImagenRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/producto-imagen').then(m => m.ProductoImagen),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/producto-imagen-detail').then(m => m.ProductoImagenDetail),
    resolve: {
      productoImagen: ProductoImagenResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/producto-imagen-update').then(m => m.ProductoImagenUpdate),
    resolve: {
      productoImagen: ProductoImagenResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/producto-imagen-update').then(m => m.ProductoImagenUpdate),
    resolve: {
      productoImagen: ProductoImagenResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default productoImagenRoute;
