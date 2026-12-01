import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IDatoFacturacion } from '../dato-facturacion.model';
import { DatoFacturacionService } from '../service/dato-facturacion.service';

const datoFacturacionResolve = (route: ActivatedRouteSnapshot): Observable<null | IDatoFacturacion> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(DatoFacturacionService);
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

export default datoFacturacionResolve;
