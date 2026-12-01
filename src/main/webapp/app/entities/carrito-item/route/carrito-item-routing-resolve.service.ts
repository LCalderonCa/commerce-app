import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { ICarritoItem } from '../carrito-item.model';
import { CarritoItemService } from '../service/carrito-item.service';

const carritoItemResolve = (route: ActivatedRouteSnapshot): Observable<null | ICarritoItem> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(CarritoItemService);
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

export default carritoItemResolve;
