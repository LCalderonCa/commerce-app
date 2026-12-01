import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IPersona } from '../persona.model';
import { PersonaService } from '../service/persona.service';

const personaResolve = (route: ActivatedRouteSnapshot): Observable<null | IPersona> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(PersonaService);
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

export default personaResolve;
