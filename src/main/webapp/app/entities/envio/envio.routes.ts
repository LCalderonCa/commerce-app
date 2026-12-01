import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import EnvioResolve from './route/envio-routing-resolve.service';

const envioRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/envio').then(m => m.Envio),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/envio-detail').then(m => m.EnvioDetail),
    resolve: {
      envio: EnvioResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/envio-update').then(m => m.EnvioUpdate),
    resolve: {
      envio: EnvioResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/envio-update').then(m => m.EnvioUpdate),
    resolve: {
      envio: EnvioResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default envioRoute;
