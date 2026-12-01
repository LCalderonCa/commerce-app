import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IUbigeo, NewUbigeo } from '../ubigeo.model';

export type PartialUpdateUbigeo = Partial<IUbigeo> & Pick<IUbigeo, 'id'>;

type RestOf<T extends IUbigeo | NewUbigeo> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestUbigeo = RestOf<IUbigeo>;

export type NewRestUbigeo = RestOf<NewUbigeo>;

export type PartialUpdateRestUbigeo = RestOf<PartialUpdateUbigeo>;

@Service()
export class UbigeosService {
  readonly ubigeosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly ubigeosResource = httpResource<RestUbigeo[]>(() => {
    const params = this.ubigeosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of ubigeo that have been fetched. It is updated when the ubigeosResource emits a new value.
   * In case of error while fetching the ubigeos, the signal is set to an empty array.
   */
  readonly ubigeos = computed(() =>
    (this.ubigeosResource.hasValue() ? this.ubigeosResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/ubigeos`;

  protected convertValueFromServer(restUbigeo: RestUbigeo): IUbigeo {
    return {
      ...restUbigeo,
      createdDate: restUbigeo.createdDate ? dayjs(restUbigeo.createdDate) : undefined,
      lastModifiedDate: restUbigeo.lastModifiedDate ? dayjs(restUbigeo.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class UbigeoService extends UbigeosService {
  protected readonly http = inject(HttpClient);

  create(ubigeo: NewUbigeo): Observable<IUbigeo> {
    const copy = this.convertValueFromClient(ubigeo);
    return this.http.post<RestUbigeo>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(ubigeo: IUbigeo): Observable<IUbigeo> {
    const copy = this.convertValueFromClient(ubigeo);
    return this.http
      .put<RestUbigeo>(`${this.resourceUrl}/${encodeURIComponent(this.getUbigeoIdentifier(ubigeo))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(ubigeo: PartialUpdateUbigeo): Observable<IUbigeo> {
    const copy = this.convertValueFromClient(ubigeo);
    return this.http
      .patch<RestUbigeo>(`${this.resourceUrl}/${encodeURIComponent(this.getUbigeoIdentifier(ubigeo))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IUbigeo> {
    return this.http.get<RestUbigeo>(`${this.resourceUrl}/${encodeURIComponent(id)}`).pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IUbigeo[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestUbigeo[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getUbigeoIdentifier(ubigeo: Pick<IUbigeo, 'id'>): number {
    return ubigeo.id;
  }

  compareUbigeo(o1: Pick<IUbigeo, 'id'> | null, o2: Pick<IUbigeo, 'id'> | null): boolean {
    return o1 && o2 ? this.getUbigeoIdentifier(o1) === this.getUbigeoIdentifier(o2) : o1 === o2;
  }

  addUbigeoToCollectionIfMissing<Type extends Pick<IUbigeo, 'id'>>(
    ubigeoCollection: Type[],
    ...ubigeosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const ubigeos: Type[] = ubigeosToCheck.filter(ubigeoItem => ubigeoItem !== null && ubigeoItem !== undefined);
    if (ubigeos.length > 0) {
      const ubigeoCollectionIdentifiers = ubigeoCollection.map(ubigeoItem => this.getUbigeoIdentifier(ubigeoItem));
      const ubigeosToAdd = ubigeos.filter(ubigeoItem => {
        const ubigeoIdentifier = this.getUbigeoIdentifier(ubigeoItem);
        if (ubigeoCollectionIdentifiers.includes(ubigeoIdentifier)) {
          return false;
        }
        ubigeoCollectionIdentifiers.push(ubigeoIdentifier);
        return true;
      });
      return [...ubigeosToAdd, ...ubigeoCollection];
    }
    return ubigeoCollection;
  }

  protected convertValueFromClient<T extends IUbigeo | NewUbigeo | PartialUpdateUbigeo>(ubigeo: T): RestOf<T> {
    return {
      ...ubigeo,
      createdDate: ubigeo.createdDate?.toJSON() ?? null,
      lastModifiedDate: ubigeo.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestUbigeo): IUbigeo {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestUbigeo[]): IUbigeo[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
