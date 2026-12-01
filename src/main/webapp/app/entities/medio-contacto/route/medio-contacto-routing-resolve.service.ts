import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IMedioContacto } from '../medio-contacto.model';
import { MedioContactoService } from '../service/medio-contacto.service';

const medioContactoResolve = (route: ActivatedRouteSnapshot): Observable<null | IMedioContacto> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(MedioContactoService);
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

export default medioContactoResolve;
