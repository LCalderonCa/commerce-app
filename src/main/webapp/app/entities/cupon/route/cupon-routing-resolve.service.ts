import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { ICupon } from '../cupon.model';
import { CuponService } from '../service/cupon.service';

const cuponResolve = (route: ActivatedRouteSnapshot): Observable<null | ICupon> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(CuponService);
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

export default cuponResolve;
