import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IMarca, NewMarca } from '../marca.model';

export type PartialUpdateMarca = Partial<IMarca> & Pick<IMarca, 'id'>;

type RestOf<T extends IMarca | NewMarca> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestMarca = RestOf<IMarca>;

export type NewRestMarca = RestOf<NewMarca>;

export type PartialUpdateRestMarca = RestOf<PartialUpdateMarca>;

@Service()
export class MarcasService {
  readonly marcasParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(undefined);
  readonly marcasResource = httpResource<RestMarca[]>(() => {
    const params = this.marcasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of marca that have been fetched. It is updated when the marcasResource emits a new value.
   * In case of error while fetching the marcas, the signal is set to an empty array.
   */
  readonly marcas = computed(() =>
    (this.marcasResource.hasValue() ? this.marcasResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/marcas`;

  protected convertValueFromServer(restMarca: RestMarca): IMarca {
    return {
      ...restMarca,
      createdDate: restMarca.createdDate ? dayjs(restMarca.createdDate) : undefined,
      lastModifiedDate: restMarca.lastModifiedDate ? dayjs(restMarca.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class MarcaService extends MarcasService {
  protected readonly http = inject(HttpClient);

  create(marca: NewMarca): Observable<IMarca> {
    const copy = this.convertValueFromClient(marca);
    return this.http.post<RestMarca>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(marca: IMarca): Observable<IMarca> {
    const copy = this.convertValueFromClient(marca);
    return this.http
      .put<RestMarca>(`${this.resourceUrl}/${encodeURIComponent(this.getMarcaIdentifier(marca))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(marca: PartialUpdateMarca): Observable<IMarca> {
    const copy = this.convertValueFromClient(marca);
    return this.http
      .patch<RestMarca>(`${this.resourceUrl}/${encodeURIComponent(this.getMarcaIdentifier(marca))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IMarca> {
    return this.http.get<RestMarca>(`${this.resourceUrl}/${encodeURIComponent(id)}`).pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IMarca[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestMarca[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getMarcaIdentifier(marca: Pick<IMarca, 'id'>): number {
    return marca.id;
  }

  compareMarca(o1: Pick<IMarca, 'id'> | null, o2: Pick<IMarca, 'id'> | null): boolean {
    return o1 && o2 ? this.getMarcaIdentifier(o1) === this.getMarcaIdentifier(o2) : o1 === o2;
  }

  addMarcaToCollectionIfMissing<Type extends Pick<IMarca, 'id'>>(
    marcaCollection: Type[],
    ...marcasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const marcas: Type[] = marcasToCheck.filter(marcaItem => marcaItem !== null && marcaItem !== undefined);
    if (marcas.length > 0) {
      const marcaCollectionIdentifiers = marcaCollection.map(marcaItem => this.getMarcaIdentifier(marcaItem));
      const marcasToAdd = marcas.filter(marcaItem => {
        const marcaIdentifier = this.getMarcaIdentifier(marcaItem);
        if (marcaCollectionIdentifiers.includes(marcaIdentifier)) {
          return false;
        }
        marcaCollectionIdentifiers.push(marcaIdentifier);
        return true;
      });
      return [...marcasToAdd, ...marcaCollection];
    }
    return marcaCollection;
  }

  protected convertValueFromClient<T extends IMarca | NewMarca | PartialUpdateMarca>(marca: T): RestOf<T> {
    return {
      ...marca,
      createdDate: marca.createdDate?.toJSON() ?? null,
      lastModifiedDate: marca.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestMarca): IMarca {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestMarca[]): IMarca[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
