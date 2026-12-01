import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import PedidoResolve from './route/pedido-routing-resolve.service';

const pedidoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/pedido').then(m => m.Pedido),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/pedido-detail').then(m => m.PedidoDetail),
    resolve: {
      pedido: PedidoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/pedido-update').then(m => m.PedidoUpdate),
    resolve: {
      pedido: PedidoResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/pedido-update').then(m => m.PedidoUpdate),
    resolve: {
      pedido: PedidoResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default pedidoRoute;
