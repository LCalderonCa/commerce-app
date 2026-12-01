import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IDireccion, NewDireccion } from '../direccion.model';

export type PartialUpdateDireccion = Partial<IDireccion> & Pick<IDireccion, 'id'>;

type RestOf<T extends IDireccion | NewDireccion> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestDireccion = RestOf<IDireccion>;

export type NewRestDireccion = RestOf<NewDireccion>;

export type PartialUpdateRestDireccion = RestOf<PartialUpdateDireccion>;

@Service()
export class DireccionsService {
  readonly direccionsParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly direccionsResource = httpResource<RestDireccion[]>(() => {
    const params = this.direccionsParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of direccion that have been fetched. It is updated when the direccionsResource emits a new value.
   * In case of error while fetching the direccions, the signal is set to an empty array.
   */
  readonly direccions = computed(() =>
    (this.direccionsResource.hasValue() ? this.direccionsResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/direccions`;

  protected convertValueFromServer(restDireccion: RestDireccion): IDireccion {
    return {
      ...restDireccion,
      createdDate: restDireccion.createdDate ? dayjs(restDireccion.createdDate) : undefined,
      lastModifiedDate: restDireccion.lastModifiedDate ? dayjs(restDireccion.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class DireccionService extends DireccionsService {
  protected readonly http = inject(HttpClient);

  create(direccion: NewDireccion): Observable<IDireccion> {
    const copy = this.convertValueFromClient(direccion);
    return this.http.post<RestDireccion>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(direccion: IDireccion): Observable<IDireccion> {
    const copy = this.convertValueFromClient(direccion);
    return this.http
      .put<RestDireccion>(`${this.resourceUrl}/${encodeURIComponent(this.getDireccionIdentifier(direccion))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(direccion: PartialUpdateDireccion): Observable<IDireccion> {
    const copy = this.convertValueFromClient(direccion);
    return this.http
      .patch<RestDireccion>(`${this.resourceUrl}/${encodeURIComponent(this.getDireccionIdentifier(direccion))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IDireccion> {
    return this.http
      .get<RestDireccion>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IDireccion[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestDireccion[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getDireccionIdentifier(direccion: Pick<IDireccion, 'id'>): number {
    return direccion.id;
  }

  compareDireccion(o1: Pick<IDireccion, 'id'> | null, o2: Pick<IDireccion, 'id'> | null): boolean {
    return o1 && o2 ? this.getDireccionIdentifier(o1) === this.getDireccionIdentifier(o2) : o1 === o2;
  }

  addDireccionToCollectionIfMissing<Type extends Pick<IDireccion, 'id'>>(
    direccionCollection: Type[],
    ...direccionsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const direccions: Type[] = direccionsToCheck.filter(direccionItem => direccionItem !== null && direccionItem !== undefined);
    if (direccions.length > 0) {
      const direccionCollectionIdentifiers = direccionCollection.map(direccionItem => this.getDireccionIdentifier(direccionItem));
      const direccionsToAdd = direccions.filter(direccionItem => {
        const direccionIdentifier = this.getDireccionIdentifier(direccionItem);
        if (direccionCollectionIdentifiers.includes(direccionIdentifier)) {
          return false;
        }
        direccionCollectionIdentifiers.push(direccionIdentifier);
        return true;
      });
      return [...direccionsToAdd, ...direccionCollection];
    }
    return direccionCollection;
  }

  protected convertValueFromClient<T extends IDireccion | NewDireccion | PartialUpdateDireccion>(direccion: T): RestOf<T> {
    return {
      ...direccion,
      createdDate: direccion.createdDate?.toJSON() ?? null,
      lastModifiedDate: direccion.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestDireccion): IDireccion {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestDireccion[]): IDireccion[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
