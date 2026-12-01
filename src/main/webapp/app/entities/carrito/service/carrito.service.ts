import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { ICarrito, NewCarrito } from '../carrito.model';

export type PartialUpdateCarrito = Partial<ICarrito> & Pick<ICarrito, 'id'>;

type RestOf<T extends ICarrito | NewCarrito> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestCarrito = RestOf<ICarrito>;

export type NewRestCarrito = RestOf<NewCarrito>;

export type PartialUpdateRestCarrito = RestOf<PartialUpdateCarrito>;

@Service()
export class CarritosService {
  readonly carritosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly carritosResource = httpResource<RestCarrito[]>(() => {
    const params = this.carritosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of carrito that have been fetched. It is updated when the carritosResource emits a new value.
   * In case of error while fetching the carritos, the signal is set to an empty array.
   */
  readonly carritos = computed(() =>
    (this.carritosResource.hasValue() ? this.carritosResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/carritos`;

  protected convertValueFromServer(restCarrito: RestCarrito): ICarrito {
    return {
      ...restCarrito,
      createdDate: restCarrito.createdDate ? dayjs(restCarrito.createdDate) : undefined,
      lastModifiedDate: restCarrito.lastModifiedDate ? dayjs(restCarrito.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class CarritoService extends CarritosService {
  protected readonly http = inject(HttpClient);

  create(carrito: NewCarrito): Observable<ICarrito> {
    const copy = this.convertValueFromClient(carrito);
    return this.http.post<RestCarrito>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(carrito: ICarrito): Observable<ICarrito> {
    const copy = this.convertValueFromClient(carrito);
    return this.http
      .put<RestCarrito>(`${this.resourceUrl}/${encodeURIComponent(this.getCarritoIdentifier(carrito))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(carrito: PartialUpdateCarrito): Observable<ICarrito> {
    const copy = this.convertValueFromClient(carrito);
    return this.http
      .patch<RestCarrito>(`${this.resourceUrl}/${encodeURIComponent(this.getCarritoIdentifier(carrito))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<ICarrito> {
    return this.http
      .get<RestCarrito>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<ICarrito[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestCarrito[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getCarritoIdentifier(carrito: Pick<ICarrito, 'id'>): number {
    return carrito.id;
  }

  compareCarrito(o1: Pick<ICarrito, 'id'> | null, o2: Pick<ICarrito, 'id'> | null): boolean {
    return o1 && o2 ? this.getCarritoIdentifier(o1) === this.getCarritoIdentifier(o2) : o1 === o2;
  }

  addCarritoToCollectionIfMissing<Type extends Pick<ICarrito, 'id'>>(
    carritoCollection: Type[],
    ...carritosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const carritos: Type[] = carritosToCheck.filter(carritoItem => carritoItem !== null && carritoItem !== undefined);
    if (carritos.length > 0) {
      const carritoCollectionIdentifiers = carritoCollection.map(carritoItem => this.getCarritoIdentifier(carritoItem));
      const carritosToAdd = carritos.filter(carritoItem => {
        const carritoIdentifier = this.getCarritoIdentifier(carritoItem);
        if (carritoCollectionIdentifiers.includes(carritoIdentifier)) {
          return false;
        }
        carritoCollectionIdentifiers.push(carritoIdentifier);
        return true;
      });
      return [...carritosToAdd, ...carritoCollection];
    }
    return carritoCollection;
  }

  protected convertValueFromClient<T extends ICarrito | NewCarrito | PartialUpdateCarrito>(carrito: T): RestOf<T> {
    return {
      ...carrito,
      createdDate: carrito.createdDate?.toJSON() ?? null,
      lastModifiedDate: carrito.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestCarrito): ICarrito {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestCarrito[]): ICarrito[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
