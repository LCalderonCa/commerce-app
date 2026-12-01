import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';

import { EMPTY, Observable, catchError, of } from 'rxjs';

import { IProductoImagen } from '../producto-imagen.model';
import { ProductoImagenService } from '../service/producto-imagen.service';

const productoImagenResolve = (route: ActivatedRouteSnapshot): Observable<null | IProductoImagen> => {
  const { id } = route.params;
  if (id) {
    const router = inject(Router);
    const service = inject(ProductoImagenService);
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

export default productoImagenResolve;
