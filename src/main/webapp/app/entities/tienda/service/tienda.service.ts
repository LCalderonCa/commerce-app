import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { ITienda, NewTienda } from '../tienda.model';

export type PartialUpdateTienda = Partial<ITienda> & Pick<ITienda, 'id'>;

type RestOf<T extends ITienda | NewTienda> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestTienda = RestOf<ITienda>;

export type NewRestTienda = RestOf<NewTienda>;

export type PartialUpdateRestTienda = RestOf<PartialUpdateTienda>;

@Service()
export class TiendasService {
  readonly tiendasParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly tiendasResource = httpResource<RestTienda[]>(() => {
    const params = this.tiendasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of tienda that have been fetched. It is updated when the tiendasResource emits a new value.
   * In case of error while fetching the tiendas, the signal is set to an empty array.
   */
  readonly tiendas = computed(() =>
    (this.tiendasResource.hasValue() ? this.tiendasResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/tiendas`;

  protected convertValueFromServer(restTienda: RestTienda): ITienda {
    return {
      ...restTienda,
      createdDate: restTienda.createdDate ? dayjs(restTienda.createdDate) : undefined,
      lastModifiedDate: restTienda.lastModifiedDate ? dayjs(restTienda.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class TiendaService extends TiendasService {
  protected readonly http = inject(HttpClient);

  create(tienda: NewTienda): Observable<ITienda> {
    const copy = this.convertValueFromClient(tienda);
    return this.http.post<RestTienda>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(tienda: ITienda): Observable<ITienda> {
    const copy = this.convertValueFromClient(tienda);
    return this.http
      .put<RestTienda>(`${this.resourceUrl}/${encodeURIComponent(this.getTiendaIdentifier(tienda))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(tienda: PartialUpdateTienda): Observable<ITienda> {
    const copy = this.convertValueFromClient(tienda);
    return this.http
      .patch<RestTienda>(`${this.resourceUrl}/${encodeURIComponent(this.getTiendaIdentifier(tienda))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<ITienda> {
    return this.http.get<RestTienda>(`${this.resourceUrl}/${encodeURIComponent(id)}`).pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<ITienda[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestTienda[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getTiendaIdentifier(tienda: Pick<ITienda, 'id'>): number {
    return tienda.id;
  }

  compareTienda(o1: Pick<ITienda, 'id'> | null, o2: Pick<ITienda, 'id'> | null): boolean {
    return o1 && o2 ? this.getTiendaIdentifier(o1) === this.getTiendaIdentifier(o2) : o1 === o2;
  }

  addTiendaToCollectionIfMissing<Type extends Pick<ITienda, 'id'>>(
    tiendaCollection: Type[],
    ...tiendasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const tiendas: Type[] = tiendasToCheck.filter(tiendaItem => tiendaItem !== null && tiendaItem !== undefined);
    if (tiendas.length > 0) {
      const tiendaCollectionIdentifiers = tiendaCollection.map(tiendaItem => this.getTiendaIdentifier(tiendaItem));
      const tiendasToAdd = tiendas.filter(tiendaItem => {
        const tiendaIdentifier = this.getTiendaIdentifier(tiendaItem);
        if (tiendaCollectionIdentifiers.includes(tiendaIdentifier)) {
          return false;
        }
        tiendaCollectionIdentifiers.push(tiendaIdentifier);
        return true;
      });
      return [...tiendasToAdd, ...tiendaCollection];
    }
    return tiendaCollection;
  }

  protected convertValueFromClient<T extends ITienda | NewTienda | PartialUpdateTienda>(tienda: T): RestOf<T> {
    return {
      ...tienda,
      createdDate: tienda.createdDate?.toJSON() ?? null,
      lastModifiedDate: tienda.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestTienda): ITienda {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestTienda[]): ITienda[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
