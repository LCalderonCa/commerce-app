import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IDocumentoIdentidad } from '../documento-identidad.model';
import { DocumentoIdentidadService } from '../service/documento-identidad.service';

const documentoIdentidadResolve = (route: ActivatedRouteSnapshot): Observable<null | IDocumentoIdentidad> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(DocumentoIdentidadService);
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

export default documentoIdentidadResolve;
