import { Routes } from '@angular/router';

import { ASC } from 'app/config';
import { userRouteAccessService } from 'app/core/auth';

import DocumentoIdentidadResolve from './route/documento-identidad-routing-resolve.service';

const documentoIdentidadRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/documento-identidad').then(m => m.DocumentoIdentidad),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/documento-identidad-detail').then(m => m.DocumentoIdentidadDetail),
    resolve: {
      documentoIdentidad: DocumentoIdentidadResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/documento-identidad-update').then(m => m.DocumentoIdentidadUpdate),
    resolve: {
      documentoIdentidad: DocumentoIdentidadResolve,
    },
    canActivate: [userRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/documento-identidad-update').then(m => m.DocumentoIdentidadUpdate),
    resolve: {
      documentoIdentidad: DocumentoIdentidadResolve,
    },
    canActivate: [userRouteAccessService],
  },
];

export default documentoIdentidadRoute;
