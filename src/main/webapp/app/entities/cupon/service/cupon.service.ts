import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { DATE_FORMAT, serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { ICupon, NewCupon } from '../cupon.model';

export type PartialUpdateCupon = Partial<ICupon> & Pick<ICupon, 'id'>;

type RestOf<T extends ICupon | NewCupon> = Omit<T, 'fechaInicio' | 'fechaFin' | 'createdDate' | 'lastModifiedDate'> & {
  fechaInicio?: string | null;
  fechaFin?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestCupon = RestOf<ICupon>;

export type NewRestCupon = RestOf<NewCupon>;

export type PartialUpdateRestCupon = RestOf<PartialUpdateCupon>;

@Service()
export class CuponsService {
  readonly cuponsParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(undefined);
  readonly cuponsResource = httpResource<RestCupon[]>(() => {
    const params = this.cuponsParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of cupon that have been fetched. It is updated when the cuponsResource emits a new value.
   * In case of error while fetching the cupons, the signal is set to an empty array.
   */
  readonly cupons = computed(() =>
    (this.cuponsResource.hasValue() ? this.cuponsResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/cupons`;

  protected convertValueFromServer(restCupon: RestCupon): ICupon {
    return {
      ...restCupon,
      fechaInicio: restCupon.fechaInicio ? dayjs(restCupon.fechaInicio) : undefined,
      fechaFin: restCupon.fechaFin ? dayjs(restCupon.fechaFin) : undefined,
      createdDate: restCupon.createdDate ? dayjs(restCupon.createdDate) : undefined,
      lastModifiedDate: restCupon.lastModifiedDate ? dayjs(restCupon.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class CuponService extends CuponsService {
  protected readonly http = inject(HttpClient);

  create(cupon: NewCupon): Observable<ICupon> {
    const copy = this.convertValueFromClient(cupon);
    return this.http.post<RestCupon>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(cupon: ICupon): Observable<ICupon> {
    const copy = this.convertValueFromClient(cupon);
    return this.http
      .put<RestCupon>(`${this.resourceUrl}/${encodeURIComponent(this.getCuponIdentifier(cupon))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(cupon: PartialUpdateCupon): Observable<ICupon> {
    const copy = this.convertValueFromClient(cupon);
    return this.http
      .patch<RestCupon>(`${this.resourceUrl}/${encodeURIComponent(this.getCuponIdentifier(cupon))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<ICupon> {
    return this.http.get<RestCupon>(`${this.resourceUrl}/${encodeURIComponent(id)}`).pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<ICupon[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestCupon[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getCuponIdentifier(cupon: Pick<ICupon, 'id'>): number {
    return cupon.id;
  }

  compareCupon(o1: Pick<ICupon, 'id'> | null, o2: Pick<ICupon, 'id'> | null): boolean {
    return o1 && o2 ? this.getCuponIdentifier(o1) === this.getCuponIdentifier(o2) : o1 === o2;
  }

  addCuponToCollectionIfMissing<Type extends Pick<ICupon, 'id'>>(
    cuponCollection: Type[],
    ...cuponsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const cupons: Type[] = cuponsToCheck.filter(cuponItem => cuponItem !== null && cuponItem !== undefined);
    if (cupons.length > 0) {
      const cuponCollectionIdentifiers = cuponCollection.map(cuponItem => this.getCuponIdentifier(cuponItem));
      const cuponsToAdd = cupons.filter(cuponItem => {
        const cuponIdentifier = this.getCuponIdentifier(cuponItem);
        if (cuponCollectionIdentifiers.includes(cuponIdentifier)) {
          return false;
        }
        cuponCollectionIdentifiers.push(cuponIdentifier);
        return true;
      });
      return [...cuponsToAdd, ...cuponCollection];
    }
    return cuponCollection;
  }

  protected convertValueFromClient<T extends ICupon | NewCupon | PartialUpdateCupon>(cupon: T): RestOf<T> {
    return {
      ...cupon,
      fechaInicio: cupon.fechaInicio?.format(DATE_FORMAT) ?? null,
      fechaFin: cupon.fechaFin?.format(DATE_FORMAT) ?? null,
      createdDate: cupon.createdDate?.toJSON() ?? null,
      lastModifiedDate: cupon.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestCupon): ICupon {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestCupon[]): ICupon[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
