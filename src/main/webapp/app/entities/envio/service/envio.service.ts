import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { DATE_FORMAT, serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IEnvio, NewEnvio } from '../envio.model';

export type PartialUpdateEnvio = Partial<IEnvio> & Pick<IEnvio, 'id'>;

type RestOf<T extends IEnvio | NewEnvio> = Omit<T, 'fechaEstimada' | 'fechaEntrega' | 'createdDate' | 'lastModifiedDate'> & {
  fechaEstimada?: string | null;
  fechaEntrega?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestEnvio = RestOf<IEnvio>;

export type NewRestEnvio = RestOf<NewEnvio>;

export type PartialUpdateRestEnvio = RestOf<PartialUpdateEnvio>;

@Service()
export class EnviosService {
  readonly enviosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(undefined);
  readonly enviosResource = httpResource<RestEnvio[]>(() => {
    const params = this.enviosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of envio that have been fetched. It is updated when the enviosResource emits a new value.
   * In case of error while fetching the envios, the signal is set to an empty array.
   */
  readonly envios = computed(() =>
    (this.enviosResource.hasValue() ? this.enviosResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/envios`;

  protected convertValueFromServer(restEnvio: RestEnvio): IEnvio {
    return {
      ...restEnvio,
      fechaEstimada: restEnvio.fechaEstimada ? dayjs(restEnvio.fechaEstimada) : undefined,
      fechaEntrega: restEnvio.fechaEntrega ? dayjs(restEnvio.fechaEntrega) : undefined,
      createdDate: restEnvio.createdDate ? dayjs(restEnvio.createdDate) : undefined,
      lastModifiedDate: restEnvio.lastModifiedDate ? dayjs(restEnvio.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class EnvioService extends EnviosService {
  protected readonly http = inject(HttpClient);

  create(envio: NewEnvio): Observable<IEnvio> {
    const copy = this.convertValueFromClient(envio);
    return this.http.post<RestEnvio>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(envio: IEnvio): Observable<IEnvio> {
    const copy = this.convertValueFromClient(envio);
    return this.http
      .put<RestEnvio>(`${this.resourceUrl}/${encodeURIComponent(this.getEnvioIdentifier(envio))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(envio: PartialUpdateEnvio): Observable<IEnvio> {
    const copy = this.convertValueFromClient(envio);
    return this.http
      .patch<RestEnvio>(`${this.resourceUrl}/${encodeURIComponent(this.getEnvioIdentifier(envio))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IEnvio> {
    return this.http.get<RestEnvio>(`${this.resourceUrl}/${encodeURIComponent(id)}`).pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IEnvio[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestEnvio[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getEnvioIdentifier(envio: Pick<IEnvio, 'id'>): number {
    return envio.id;
  }

  compareEnvio(o1: Pick<IEnvio, 'id'> | null, o2: Pick<IEnvio, 'id'> | null): boolean {
    return o1 && o2 ? this.getEnvioIdentifier(o1) === this.getEnvioIdentifier(o2) : o1 === o2;
  }

  addEnvioToCollectionIfMissing<Type extends Pick<IEnvio, 'id'>>(
    envioCollection: Type[],
    ...enviosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const envios: Type[] = enviosToCheck.filter(envioItem => envioItem !== null && envioItem !== undefined);
    if (envios.length > 0) {
      const envioCollectionIdentifiers = envioCollection.map(envioItem => this.getEnvioIdentifier(envioItem));
      const enviosToAdd = envios.filter(envioItem => {
        const envioIdentifier = this.getEnvioIdentifier(envioItem);
        if (envioCollectionIdentifiers.includes(envioIdentifier)) {
          return false;
        }
        envioCollectionIdentifiers.push(envioIdentifier);
        return true;
      });
      return [...enviosToAdd, ...envioCollection];
    }
    return envioCollection;
  }

  protected convertValueFromClient<T extends IEnvio | NewEnvio | PartialUpdateEnvio>(envio: T): RestOf<T> {
    return {
      ...envio,
      fechaEstimada: envio.fechaEstimada?.format(DATE_FORMAT) ?? null,
      fechaEntrega: envio.fechaEntrega?.toJSON() ?? null,
      createdDate: envio.createdDate?.toJSON() ?? null,
      lastModifiedDate: envio.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestEnvio): IEnvio {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestEnvio[]): IEnvio[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
