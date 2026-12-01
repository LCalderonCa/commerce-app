import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import PedidoDetalleResolve from './route/pedido-detalle-routing-resolve.service';

const pedidoDetalleRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/pedido-detalle').then(m => m.PedidoDetalle),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/pedido-detalle-detail').then(m => m.PedidoDetalleDetail),
    resolve: {
      pedidoDetalle: PedidoDetalleResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/pedido-detalle-update').then(m => m.PedidoDetalleUpdate),
    resolve: {
      pedidoDetalle: PedidoDetalleResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/pedido-detalle-update').then(m => m.PedidoDetalleUpdate),
    resolve: {
      pedidoDetalle: PedidoDetalleResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default pedidoDetalleRoute;
