import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IProductoImagen, NewProductoImagen } from '../producto-imagen.model';

export type PartialUpdateProductoImagen = Partial<IProductoImagen> & Pick<IProductoImagen, 'id'>;

type RestOf<T extends IProductoImagen | NewProductoImagen> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestProductoImagen = RestOf<IProductoImagen>;

export type NewRestProductoImagen = RestOf<NewProductoImagen>;

export type PartialUpdateRestProductoImagen = RestOf<PartialUpdateProductoImagen>;

@Service()
export class ProductoImagensService {
  readonly productoImagensParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly productoImagensResource = httpResource<RestProductoImagen[]>(() => {
    const params = this.productoImagensParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of productoImagen that have been fetched. It is updated when the productoImagensResource emits a new value.
   * In case of error while fetching the productoImagens, the signal is set to an empty array.
   */
  readonly productoImagens = computed(() =>
    (this.productoImagensResource.hasValue() ? this.productoImagensResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/producto-imagens`;

  protected convertValueFromServer(restProductoImagen: RestProductoImagen): IProductoImagen {
    return {
      ...restProductoImagen,
      createdDate: restProductoImagen.createdDate ? dayjs(restProductoImagen.createdDate) : undefined,
      lastModifiedDate: restProductoImagen.lastModifiedDate ? dayjs(restProductoImagen.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class ProductoImagenService extends ProductoImagensService {
  protected readonly http = inject(HttpClient);

  create(productoImagen: NewProductoImagen): Observable<IProductoImagen> {
    const copy = this.convertValueFromClient(productoImagen);
    return this.http.post<RestProductoImagen>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(productoImagen: IProductoImagen): Observable<IProductoImagen> {
    const copy = this.convertValueFromClient(productoImagen);
    return this.http
      .put<RestProductoImagen>(`${this.resourceUrl}/${encodeURIComponent(this.getProductoImagenIdentifier(productoImagen))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(productoImagen: PartialUpdateProductoImagen): Observable<IProductoImagen> {
    const copy = this.convertValueFromClient(productoImagen);
    return this.http
      .patch<RestProductoImagen>(`${this.resourceUrl}/${encodeURIComponent(this.getProductoImagenIdentifier(productoImagen))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IProductoImagen> {
    return this.http
      .get<RestProductoImagen>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IProductoImagen[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestProductoImagen[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getProductoImagenIdentifier(productoImagen: Pick<IProductoImagen, 'id'>): number {
    return productoImagen.id;
  }

  compareProductoImagen(o1: Pick<IProductoImagen, 'id'> | null, o2: Pick<IProductoImagen, 'id'> | null): boolean {
    return o1 && o2 ? this.getProductoImagenIdentifier(o1) === this.getProductoImagenIdentifier(o2) : o1 === o2;
  }

  addProductoImagenToCollectionIfMissing<Type extends Pick<IProductoImagen, 'id'>>(
    productoImagenCollection: Type[],
    ...productoImagensToCheck: (Type | null | undefined)[]
  ): Type[] {
    const productoImagens: Type[] = productoImagensToCheck.filter(
      productoImagenItem => productoImagenItem !== null && productoImagenItem !== undefined,
    );
    if (productoImagens.length > 0) {
      const productoImagenCollectionIdentifiers = productoImagenCollection.map(productoImagenItem =>
        this.getProductoImagenIdentifier(productoImagenItem),
      );
      const productoImagensToAdd = productoImagens.filter(productoImagenItem => {
        const productoImagenIdentifier = this.getProductoImagenIdentifier(productoImagenItem);
        if (productoImagenCollectionIdentifiers.includes(productoImagenIdentifier)) {
          return false;
        }
        productoImagenCollectionIdentifiers.push(productoImagenIdentifier);
        return true;
      });
      return [...productoImagensToAdd, ...productoImagenCollection];
    }
    return productoImagenCollection;
  }

  protected convertValueFromClient<T extends IProductoImagen | NewProductoImagen | PartialUpdateProductoImagen>(
    productoImagen: T,
  ): RestOf<T> {
    return {
      ...productoImagen,
      createdDate: productoImagen.createdDate?.toJSON() ?? null,
      lastModifiedDate: productoImagen.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestProductoImagen): IProductoImagen {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestProductoImagen[]): IProductoImagen[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
