import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import MedioContactoResolve from './route/medio-contacto-routing-resolve.service';

const medioContactoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/medio-contacto').then(m => m.MedioContacto),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/medio-contacto-detail').then(m => m.MedioContactoDetail),
    resolve: {
      medioContacto: MedioContactoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/medio-contacto-update').then(m => m.MedioContactoUpdate),
    resolve: {
      medioContacto: MedioContactoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/medio-contacto-update').then(m => m.MedioContactoUpdate),
    resolve: {
      medioContacto: MedioContactoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default medioContactoRoute;
