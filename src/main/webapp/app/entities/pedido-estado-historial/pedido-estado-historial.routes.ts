import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import PedidoEstadoHistorialResolve from './route/pedido-estado-historial-routing-resolve.service';

const pedidoEstadoHistorialRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/pedido-estado-historial').then(m => m.PedidoEstadoHistorial),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/pedido-estado-historial-detail').then(m => m.PedidoEstadoHistorialDetail),
    resolve: {
      pedidoEstadoHistorial: PedidoEstadoHistorialResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/pedido-estado-historial-update').then(m => m.PedidoEstadoHistorialUpdate),
    resolve: {
      pedidoEstadoHistorial: PedidoEstadoHistorialResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/pedido-estado-historial-update').then(m => m.PedidoEstadoHistorialUpdate),
    resolve: {
      pedidoEstadoHistorial: PedidoEstadoHistorialResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default pedidoEstadoHistorialRoute;
