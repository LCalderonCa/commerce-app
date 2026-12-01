import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import DatoFacturacionResolve from './route/dato-facturacion-routing-resolve.service';

const datoFacturacionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/dato-facturacion').then(m => m.DatoFacturacion),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/dato-facturacion-detail').then(m => m.DatoFacturacionDetail),
    resolve: {
      datoFacturacion: DatoFacturacionResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/dato-facturacion-update').then(m => m.DatoFacturacionUpdate),
    resolve: {
      datoFacturacion: DatoFacturacionResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/dato-facturacion-update').then(m => m.DatoFacturacionUpdate),
    resolve: {
      datoFacturacion: DatoFacturacionResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default datoFacturacionRoute;
