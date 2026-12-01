import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import MarcaResolve from './route/marca-routing-resolve.service';

const marcaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/marca').then(m => m.Marca),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/marca-detail').then(m => m.MarcaDetail),
    resolve: {
      marca: MarcaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/marca-update').then(m => m.MarcaUpdate),
    resolve: {
      marca: MarcaResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/marca-update').then(m => m.MarcaUpdate),
    resolve: {
      marca: MarcaResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default marcaRoute;
