import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IMarca } from '../marca.model';
import { MarcaService } from '../service/marca.service';

const marcaResolve = (route: ActivatedRouteSnapshot): Observable<null | IMarca> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(MarcaService);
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

export default marcaResolve;
