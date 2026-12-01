import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IPedidoDetalle } from '../pedido-detalle.model';
import { PedidoDetalleService } from '../service/pedido-detalle.service';

const pedidoDetalleResolve = (route: ActivatedRouteSnapshot): Observable<null | IPedidoDetalle> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(PedidoDetalleService);
    return service.find(id).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          router.navigate(['404']);
        } else {
          router.navigate(['error']);
        }
        return EMPTY;
      }),
    );
  }

  return of(null);
};

export default pedidoDetalleResolve;
