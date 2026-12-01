import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { DATE_FORMAT, serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IDocumentoIdentidad, NewDocumentoIdentidad } from '../documento-identidad.model';

export type PartialUpdateDocumentoIdentidad = Partial<IDocumentoIdentidad> & Pick<IDocumentoIdentidad, 'id'>;

type RestOf<T extends IDocumentoIdentidad | NewDocumentoIdentidad> = Omit<T, 'fechaVencimiento' | 'createdDate' | 'lastModifiedDate'> & {
  fechaVencimiento?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestDocumentoIdentidad = RestOf<IDocumentoIdentidad>;

export type NewRestDocumentoIdentidad = RestOf<NewDocumentoIdentidad>;

export type PartialUpdateRestDocumentoIdentidad = RestOf<PartialUpdateDocumentoIdentidad>;

@Service()
export class DocumentoIdentidadsService {
  readonly documentoIdentidadsParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly documentoIdentidadsResource = httpResource<RestDocumentoIdentidad[]>(() => {
    const params = this.documentoIdentidadsParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of documentoIdentidad that have been fetched. It is updated when the documentoIdentidadsResource emits a new value.
   * In case of error while fetching the documentoIdentidads, the signal is set to an empty array.
   */
  readonly documentoIdentidads = computed(() =>
    (this.documentoIdentidadsResource.hasValue() ? this.documentoIdentidadsResource.value() : []).map(item =>
      this.convertValueFromServer(item),
    ),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/documento-identidads`;

  protected convertValueFromServer(restDocumentoIdentidad: RestDocumentoIdentidad): IDocumentoIdentidad {
    return {
      ...restDocumentoIdentidad,
      fechaVencimiento: restDocumentoIdentidad.fechaVencimiento ? dayjs(restDocumentoIdentidad.fechaVencimiento) : undefined,
      createdDate: restDocumentoIdentidad.createdDate ? dayjs(restDocumentoIdentidad.createdDate) : undefined,
      lastModifiedDate: restDocumentoIdentidad.lastModifiedDate ? dayjs(restDocumentoIdentidad.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class DocumentoIdentidadService extends DocumentoIdentidadsService {
  protected readonly http = inject(HttpClient);

  create(documentoIdentidad: NewDocumentoIdentidad): Observable<IDocumentoIdentidad> {
    const copy = this.convertValueFromClient(documentoIdentidad);
    return this.http.post<RestDocumentoIdentidad>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(documentoIdentidad: IDocumentoIdentidad): Observable<IDocumentoIdentidad> {
    const copy = this.convertValueFromClient(documentoIdentidad);
    return this.http
      .put<RestDocumentoIdentidad>(
        `${this.resourceUrl}/${encodeURIComponent(this.getDocumentoIdentidadIdentifier(documentoIdentidad))}`,
        copy,
      )
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(documentoIdentidad: PartialUpdateDocumentoIdentidad): Observable<IDocumentoIdentidad> {
    const copy = this.convertValueFromClient(documentoIdentidad);
    return this.http
      .patch<RestDocumentoIdentidad>(
        `${this.resourceUrl}/${encodeURIComponent(this.getDocumentoIdentidadIdentifier(documentoIdentidad))}`,
        copy,
      )
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IDocumentoIdentidad> {
    return this.http
      .get<RestDocumentoIdentidad>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IDocumentoIdentidad[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestDocumentoIdentidad[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getDocumentoIdentidadIdentifier(documentoIdentidad: Pick<IDocumentoIdentidad, 'id'>): number {
    return documentoIdentidad.id;
  }

  compareDocumentoIdentidad(o1: Pick<IDocumentoIdentidad, 'id'> | null, o2: Pick<IDocumentoIdentidad, 'id'> | null): boolean {
    return o1 && o2 ? this.getDocumentoIdentidadIdentifier(o1) === this.getDocumentoIdentidadIdentifier(o2) : o1 === o2;
  }

  addDocumentoIdentidadToCollectionIfMissing<Type extends Pick<IDocumentoIdentidad, 'id'>>(
    documentoIdentidadCollection: Type[],
    ...documentoIdentidadsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const documentoIdentidads: Type[] = documentoIdentidadsToCheck.filter(
      documentoIdentidadItem => documentoIdentidadItem !== null && documentoIdentidadItem !== undefined,
    );
    if (documentoIdentidads.length > 0) {
      const documentoIdentidadCollectionIdentifiers = documentoIdentidadCollection.map(documentoIdentidadItem =>
        this.getDocumentoIdentidadIdentifier(documentoIdentidadItem),
      );
      const documentoIdentidadsToAdd = documentoIdentidads.filter(documentoIdentidadItem => {
        const documentoIdentidadIdentifier = this.getDocumentoIdentidadIdentifier(documentoIdentidadItem);
        if (documentoIdentidadCollectionIdentifiers.includes(documentoIdentidadIdentifier)) {
          return false;
        }
        documentoIdentidadCollectionIdentifiers.push(documentoIdentidadIdentifier);
        return true;
      });
      return [...documentoIdentidadsToAdd, ...documentoIdentidadCollection];
    }
    return documentoIdentidadCollection;
  }

  protected convertValueFromClient<T extends IDocumentoIdentidad | NewDocumentoIdentidad | PartialUpdateDocumentoIdentidad>(
    documentoIdentidad: T,
  ): RestOf<T> {
    return {
      ...documentoIdentidad,
      fechaVencimiento: documentoIdentidad.fechaVencimiento?.format(DATE_FORMAT) ?? null,
      createdDate: documentoIdentidad.createdDate?.toJSON() ?? null,
      lastModifiedDate: documentoIdentidad.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestDocumentoIdentidad): IDocumentoIdentidad {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestDocumentoIdentidad[]): IDocumentoIdentidad[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
