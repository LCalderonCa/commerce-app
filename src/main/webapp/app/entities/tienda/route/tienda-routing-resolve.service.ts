import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { TiendaService } from '../service/tienda.service';
import { ITienda } from '../tienda.model';

const tiendaResolve = (route: ActivatedRouteSnapshot): Observable<null | ITienda> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(TiendaService);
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

export default tiendaResolve;
