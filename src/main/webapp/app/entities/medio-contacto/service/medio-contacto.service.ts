import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IMedioContacto, NewMedioContacto } from '../medio-contacto.model';

export type PartialUpdateMedioContacto = Partial<IMedioContacto> & Pick<IMedioContacto, 'id'>;

type RestOf<T extends IMedioContacto | NewMedioContacto> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestMedioContacto = RestOf<IMedioContacto>;

export type NewRestMedioContacto = RestOf<NewMedioContacto>;

export type PartialUpdateRestMedioContacto = RestOf<PartialUpdateMedioContacto>;

@Service()
export class MedioContactosService {
  readonly medioContactosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly medioContactosResource = httpResource<RestMedioContacto[]>(() => {
    const params = this.medioContactosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of medioContacto that have been fetched. It is updated when the medioContactosResource emits a new value.
   * In case of error while fetching the medioContactos, the signal is set to an empty array.
   */
  readonly medioContactos = computed(() =>
    (this.medioContactosResource.hasValue() ? this.medioContactosResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/medio-contactos`;

  protected convertValueFromServer(restMedioContacto: RestMedioContacto): IMedioContacto {
    return {
      ...restMedioContacto,
      createdDate: restMedioContacto.createdDate ? dayjs(restMedioContacto.createdDate) : undefined,
      lastModifiedDate: restMedioContacto.lastModifiedDate ? dayjs(restMedioContacto.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class MedioContactoService extends MedioContactosService {
  protected readonly http = inject(HttpClient);

  create(medioContacto: NewMedioContacto): Observable<IMedioContacto> {
    const copy = this.convertValueFromClient(medioContacto);
    return this.http.post<RestMedioContacto>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(medioContacto: IMedioContacto): Observable<IMedioContacto> {
    const copy = this.convertValueFromClient(medioContacto);
    return this.http
      .put<RestMedioContacto>(`${this.resourceUrl}/${encodeURIComponent(this.getMedioContactoIdentifier(medioContacto))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(medioContacto: PartialUpdateMedioContacto): Observable<IMedioContacto> {
    const copy = this.convertValueFromClient(medioContacto);
    return this.http
      .patch<RestMedioContacto>(`${this.resourceUrl}/${encodeURIComponent(this.getMedioContactoIdentifier(medioContacto))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IMedioContacto> {
    return this.http
      .get<RestMedioContacto>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IMedioContacto[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestMedioContacto[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getMedioContactoIdentifier(medioContacto: Pick<IMedioContacto, 'id'>): number {
    return medioContacto.id;
  }

  compareMedioContacto(o1: Pick<IMedioContacto, 'id'> | null, o2: Pick<IMedioContacto, 'id'> | null): boolean {
    return o1 && o2 ? this.getMedioContactoIdentifier(o1) === this.getMedioContactoIdentifier(o2) : o1 === o2;
  }

  addMedioContactoToCollectionIfMissing<Type extends Pick<IMedioContacto, 'id'>>(
    medioContactoCollection: Type[],
    ...medioContactosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const medioContactos: Type[] = medioContactosToCheck.filter(
      medioContactoItem => medioContactoItem !== null && medioContactoItem !== undefined,
    );
    if (medioContactos.length > 0) {
      const medioContactoCollectionIdentifiers = medioContactoCollection.map(medioContactoItem =>
        this.getMedioContactoIdentifier(medioContactoItem),
      );
      const medioContactosToAdd = medioContactos.filter(medioContactoItem => {
        const medioContactoIdentifier = this.getMedioContactoIdentifier(medioContactoItem);
        if (medioContactoCollectionIdentifiers.includes(medioContactoIdentifier)) {
          return false;
        }
        medioContactoCollectionIdentifiers.push(medioContactoIdentifier);
        return true;
      });
      return [...medioContactosToAdd, ...medioContactoCollection];
    }
    return medioContactoCollection;
  }

  protected convertValueFromClient<T extends IMedioContacto | NewMedioContacto | PartialUpdateMedioContacto>(medioContacto: T): RestOf<T> {
    return {
      ...medioContacto,
      createdDate: medioContacto.createdDate?.toJSON() ?? null,
      lastModifiedDate: medioContacto.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestMedioContacto): IMedioContacto {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestMedioContacto[]): IMedioContacto[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
