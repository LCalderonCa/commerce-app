import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IPedidoEstadoHistorial } from '../pedido-estado-historial.model';
import { PedidoEstadoHistorialService } from '../service/pedido-estado-historial.service';

const pedidoEstadoHistorialResolve = (route: ActivatedRouteSnapshot): Observable<null | IPedidoEstadoHistorial> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(PedidoEstadoHistorialService);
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

export default pedidoEstadoHistorialResolve;
