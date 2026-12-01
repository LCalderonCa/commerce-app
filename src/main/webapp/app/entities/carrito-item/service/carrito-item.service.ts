import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { ICarritoItem, NewCarritoItem } from '../carrito-item.model';

export type PartialUpdateCarritoItem = Partial<ICarritoItem> & Pick<ICarritoItem, 'id'>;

type RestOf<T extends ICarritoItem | NewCarritoItem> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestCarritoItem = RestOf<ICarritoItem>;

export type NewRestCarritoItem = RestOf<NewCarritoItem>;

export type PartialUpdateRestCarritoItem = RestOf<PartialUpdateCarritoItem>;

@Service()
export class CarritoItemsService {
  readonly carritoItemsParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly carritoItemsResource = httpResource<RestCarritoItem[]>(() => {
    const params = this.carritoItemsParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of carritoItem that have been fetched. It is updated when the carritoItemsResource emits a new value.
   * In case of error while fetching the carritoItems, the signal is set to an empty array.
   */
  readonly carritoItems = computed(() =>
    (this.carritoItemsResource.hasValue() ? this.carritoItemsResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/carrito-items`;

  protected convertValueFromServer(restCarritoItem: RestCarritoItem): ICarritoItem {
    return {
      ...restCarritoItem,
      createdDate: restCarritoItem.createdDate ? dayjs(restCarritoItem.createdDate) : undefined,
      lastModifiedDate: restCarritoItem.lastModifiedDate ? dayjs(restCarritoItem.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class CarritoItemService extends CarritoItemsService {
  protected readonly http = inject(HttpClient);

  create(carritoItem: NewCarritoItem): Observable<ICarritoItem> {
    const copy = this.convertValueFromClient(carritoItem);
    return this.http.post<RestCarritoItem>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(carritoItem: ICarritoItem): Observable<ICarritoItem> {
    const copy = this.convertValueFromClient(carritoItem);
    return this.http
      .put<RestCarritoItem>(`${this.resourceUrl}/${encodeURIComponent(this.getCarritoItemIdentifier(carritoItem))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(carritoItem: PartialUpdateCarritoItem): Observable<ICarritoItem> {
    const copy = this.convertValueFromClient(carritoItem);
    return this.http
      .patch<RestCarritoItem>(`${this.resourceUrl}/${encodeURIComponent(this.getCarritoItemIdentifier(carritoItem))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<ICarritoItem> {
    return this.http
      .get<RestCarritoItem>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<ICarritoItem[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestCarritoItem[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getCarritoItemIdentifier(carritoItem: Pick<ICarritoItem, 'id'>): number {
    return carritoItem.id;
  }

  compareCarritoItem(o1: Pick<ICarritoItem, 'id'> | null, o2: Pick<ICarritoItem, 'id'> | null): boolean {
    return o1 && o2 ? this.getCarritoItemIdentifier(o1) === this.getCarritoItemIdentifier(o2) : o1 === o2;
  }

  addCarritoItemToCollectionIfMissing<Type extends Pick<ICarritoItem, 'id'>>(
    carritoItemCollection: Type[],
    ...carritoItemsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const carritoItems: Type[] = carritoItemsToCheck.filter(carritoItemItem => carritoItemItem !== null && carritoItemItem !== undefined);
    if (carritoItems.length > 0) {
      const carritoItemCollectionIdentifiers = carritoItemCollection.map(carritoItemItem => this.getCarritoItemIdentifier(carritoItemItem));
      const carritoItemsToAdd = carritoItems.filter(carritoItemItem => {
        const carritoItemIdentifier = this.getCarritoItemIdentifier(carritoItemItem);
        if (carritoItemCollectionIdentifiers.includes(carritoItemIdentifier)) {
          return false;
        }
        carritoItemCollectionIdentifiers.push(carritoItemIdentifier);
        return true;
      });
      return [...carritoItemsToAdd, ...carritoItemCollection];
    }
    return carritoItemCollection;
  }

  protected convertValueFromClient<T extends ICarritoItem | NewCarritoItem | PartialUpdateCarritoItem>(carritoItem: T): RestOf<T> {
    return {
      ...carritoItem,
      createdDate: carritoItem.createdDate?.toJSON() ?? null,
      lastModifiedDate: carritoItem.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestCarritoItem): ICarritoItem {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestCarritoItem[]): ICarritoItem[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
