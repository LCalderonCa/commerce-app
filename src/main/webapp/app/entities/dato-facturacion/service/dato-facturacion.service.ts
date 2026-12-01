import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IDatoFacturacion, NewDatoFacturacion } from '../dato-facturacion.model';

export type PartialUpdateDatoFacturacion = Partial<IDatoFacturacion> & Pick<IDatoFacturacion, 'id'>;

type RestOf<T extends IDatoFacturacion | NewDatoFacturacion> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestDatoFacturacion = RestOf<IDatoFacturacion>;

export type NewRestDatoFacturacion = RestOf<NewDatoFacturacion>;

export type PartialUpdateRestDatoFacturacion = RestOf<PartialUpdateDatoFacturacion>;

@Service()
export class DatoFacturacionsService {
  readonly datoFacturacionsParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly datoFacturacionsResource = httpResource<RestDatoFacturacion[]>(() => {
    const params = this.datoFacturacionsParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of datoFacturacion that have been fetched. It is updated when the datoFacturacionsResource emits a new value.
   * In case of error while fetching the datoFacturacions, the signal is set to an empty array.
   */
  readonly datoFacturacions = computed(() =>
    (this.datoFacturacionsResource.hasValue() ? this.datoFacturacionsResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/dato-facturacions`;

  protected convertValueFromServer(restDatoFacturacion: RestDatoFacturacion): IDatoFacturacion {
    return {
      ...restDatoFacturacion,
      createdDate: restDatoFacturacion.createdDate ? dayjs(restDatoFacturacion.createdDate) : undefined,
      lastModifiedDate: restDatoFacturacion.lastModifiedDate ? dayjs(restDatoFacturacion.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class DatoFacturacionService extends DatoFacturacionsService {
  protected readonly http = inject(HttpClient);

  create(datoFacturacion: NewDatoFacturacion): Observable<IDatoFacturacion> {
    const copy = this.convertValueFromClient(datoFacturacion);
    return this.http.post<RestDatoFacturacion>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(datoFacturacion: IDatoFacturacion): Observable<IDatoFacturacion> {
    const copy = this.convertValueFromClient(datoFacturacion);
    return this.http
      .put<RestDatoFacturacion>(`${this.resourceUrl}/${encodeURIComponent(this.getDatoFacturacionIdentifier(datoFacturacion))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(datoFacturacion: PartialUpdateDatoFacturacion): Observable<IDatoFacturacion> {
    const copy = this.convertValueFromClient(datoFacturacion);
    return this.http
      .patch<RestDatoFacturacion>(`${this.resourceUrl}/${encodeURIComponent(this.getDatoFacturacionIdentifier(datoFacturacion))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IDatoFacturacion> {
    return this.http
      .get<RestDatoFacturacion>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IDatoFacturacion[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestDatoFacturacion[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getDatoFacturacionIdentifier(datoFacturacion: Pick<IDatoFacturacion, 'id'>): number {
    return datoFacturacion.id;
  }

  compareDatoFacturacion(o1: Pick<IDatoFacturacion, 'id'> | null, o2: Pick<IDatoFacturacion, 'id'> | null): boolean {
    return o1 && o2 ? this.getDatoFacturacionIdentifier(o1) === this.getDatoFacturacionIdentifier(o2) : o1 === o2;
  }

  addDatoFacturacionToCollectionIfMissing<Type extends Pick<IDatoFacturacion, 'id'>>(
    datoFacturacionCollection: Type[],
    ...datoFacturacionsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const datoFacturacions: Type[] = datoFacturacionsToCheck.filter(
      datoFacturacionItem => datoFacturacionItem !== null && datoFacturacionItem !== undefined,
    );
    if (datoFacturacions.length > 0) {
      const datoFacturacionCollectionIdentifiers = datoFacturacionCollection.map(datoFacturacionItem =>
        this.getDatoFacturacionIdentifier(datoFacturacionItem),
      );
      const datoFacturacionsToAdd = datoFacturacions.filter(datoFacturacionItem => {
        const datoFacturacionIdentifier = this.getDatoFacturacionIdentifier(datoFacturacionItem);
        if (datoFacturacionCollectionIdentifiers.includes(datoFacturacionIdentifier)) {
          return false;
        }
        datoFacturacionCollectionIdentifiers.push(datoFacturacionIdentifier);
        return true;
      });
      return [...datoFacturacionsToAdd, ...datoFacturacionCollection];
    }
    return datoFacturacionCollection;
  }

  protected convertValueFromClient<T extends IDatoFacturacion | NewDatoFacturacion | PartialUpdateDatoFacturacion>(
    datoFacturacion: T,
  ): RestOf<T> {
    return {
      ...datoFacturacion,
      createdDate: datoFacturacion.createdDate?.toJSON() ?? null,
      lastModifiedDate: datoFacturacion.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestDatoFacturacion): IDatoFacturacion {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestDatoFacturacion[]): IDatoFacturacion[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
