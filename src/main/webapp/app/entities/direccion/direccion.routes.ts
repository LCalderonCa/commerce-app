import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import DireccionResolve from './route/direccion-routing-resolve.service';

const direccionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/direccion').then(m => m.Direccion),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/direccion-detail').then(m => m.DireccionDetail),
    resolve: {
      direccion: DireccionResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/direccion-update').then(m => m.DireccionUpdate),
    resolve: {
      direccion: DireccionResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/direccion-update').then(m => m.DireccionUpdate),
    resolve: {
      direccion: DireccionResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default direccionRoute;
