import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IResena, NewResena } from '../resena.model';

export type PartialUpdateResena = Partial<IResena> & Pick<IResena, 'id'>;

type RestOf<T extends IResena | NewResena> = Omit<T, 'fecha' | 'createdDate' | 'lastModifiedDate'> & {
  fecha?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestResena = RestOf<IResena>;

export type NewRestResena = RestOf<NewResena>;

export type PartialUpdateRestResena = RestOf<PartialUpdateResena>;

@Service()
export class ResenasService {
  readonly resenasParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly resenasResource = httpResource<RestResena[]>(() => {
    const params = this.resenasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of resena that have been fetched. It is updated when the resenasResource emits a new value.
   * In case of error while fetching the resenas, the signal is set to an empty array.
   */
  readonly resenas = computed(() =>
    (this.resenasResource.hasValue() ? this.resenasResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/resenas`;

  protected convertValueFromServer(restResena: RestResena): IResena {
    return {
      ...restResena,
      fecha: restResena.fecha ? dayjs(restResena.fecha) : undefined,
      createdDate: restResena.createdDate ? dayjs(restResena.createdDate) : undefined,
      lastModifiedDate: restResena.lastModifiedDate ? dayjs(restResena.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class ResenaService extends ResenasService {
  protected readonly http = inject(HttpClient);

  create(resena: NewResena): Observable<IResena> {
    const copy = this.convertValueFromClient(resena);
    return this.http.post<RestResena>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(resena: IResena): Observable<IResena> {
    const copy = this.convertValueFromClient(resena);
    return this.http
      .put<RestResena>(`${this.resourceUrl}/${encodeURIComponent(this.getResenaIdentifier(resena))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(resena: PartialUpdateResena): Observable<IResena> {
    const copy = this.convertValueFromClient(resena);
    return this.http
      .patch<RestResena>(`${this.resourceUrl}/${encodeURIComponent(this.getResenaIdentifier(resena))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IResena> {
    return this.http.get<RestResena>(`${this.resourceUrl}/${encodeURIComponent(id)}`).pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IResena[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestResena[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getResenaIdentifier(resena: Pick<IResena, 'id'>): number {
    return resena.id;
  }

  compareResena(o1: Pick<IResena, 'id'> | null, o2: Pick<IResena, 'id'> | null): boolean {
    return o1 && o2 ? this.getResenaIdentifier(o1) === this.getResenaIdentifier(o2) : o1 === o2;
  }

  addResenaToCollectionIfMissing<Type extends Pick<IResena, 'id'>>(
    resenaCollection: Type[],
    ...resenasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const resenas: Type[] = resenasToCheck.filter(resenaItem => resenaItem !== null && resenaItem !== undefined);
    if (resenas.length > 0) {
      const resenaCollectionIdentifiers = resenaCollection.map(resenaItem => this.getResenaIdentifier(resenaItem));
      const resenasToAdd = resenas.filter(resenaItem => {
        const resenaIdentifier = this.getResenaIdentifier(resenaItem);
        if (resenaCollectionIdentifiers.includes(resenaIdentifier)) {
          return false;
        }
        resenaCollectionIdentifiers.push(resenaIdentifier);
        return true;
      });
      return [...resenasToAdd, ...resenaCollection];
    }
    return resenaCollection;
  }

  protected convertValueFromClient<T extends IResena | NewResena | PartialUpdateResena>(resena: T): RestOf<T> {
    return {
      ...resena,
      fecha: resena.fecha?.toJSON() ?? null,
      createdDate: resena.createdDate?.toJSON() ?? null,
      lastModifiedDate: resena.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestResena): IResena {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestResena[]): IResena[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
