import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IPedidoDetalle, NewPedidoDetalle } from '../pedido-detalle.model';

export type PartialUpdatePedidoDetalle = Partial<IPedidoDetalle> & Pick<IPedidoDetalle, 'id'>;

type RestOf<T extends IPedidoDetalle | NewPedidoDetalle> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestPedidoDetalle = RestOf<IPedidoDetalle>;

export type NewRestPedidoDetalle = RestOf<NewPedidoDetalle>;

export type PartialUpdateRestPedidoDetalle = RestOf<PartialUpdatePedidoDetalle>;

@Service()
export class PedidoDetallesService {
  readonly pedidoDetallesParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly pedidoDetallesResource = httpResource<RestPedidoDetalle[]>(() => {
    const params = this.pedidoDetallesParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of pedidoDetalle that have been fetched. It is updated when the pedidoDetallesResource emits a new value.
   * In case of error while fetching the pedidoDetalles, the signal is set to an empty array.
   */
  readonly pedidoDetalles = computed(() =>
    (this.pedidoDetallesResource.hasValue() ? this.pedidoDetallesResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/pedido-detalles`;

  protected convertValueFromServer(restPedidoDetalle: RestPedidoDetalle): IPedidoDetalle {
    return {
      ...restPedidoDetalle,
      createdDate: restPedidoDetalle.createdDate ? dayjs(restPedidoDetalle.createdDate) : undefined,
      lastModifiedDate: restPedidoDetalle.lastModifiedDate ? dayjs(restPedidoDetalle.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class PedidoDetalleService extends PedidoDetallesService {
  protected readonly http = inject(HttpClient);

  create(pedidoDetalle: NewPedidoDetalle): Observable<IPedidoDetalle> {
    const copy = this.convertValueFromClient(pedidoDetalle);
    return this.http.post<RestPedidoDetalle>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(pedidoDetalle: IPedidoDetalle): Observable<IPedidoDetalle> {
    const copy = this.convertValueFromClient(pedidoDetalle);
    return this.http
      .put<RestPedidoDetalle>(`${this.resourceUrl}/${encodeURIComponent(this.getPedidoDetalleIdentifier(pedidoDetalle))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(pedidoDetalle: PartialUpdatePedidoDetalle): Observable<IPedidoDetalle> {
    const copy = this.convertValueFromClient(pedidoDetalle);
    return this.http
      .patch<RestPedidoDetalle>(`${this.resourceUrl}/${encodeURIComponent(this.getPedidoDetalleIdentifier(pedidoDetalle))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IPedidoDetalle> {
    return this.http
      .get<RestPedidoDetalle>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IPedidoDetalle[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestPedidoDetalle[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getPedidoDetalleIdentifier(pedidoDetalle: Pick<IPedidoDetalle, 'id'>): number {
    return pedidoDetalle.id;
  }

  comparePedidoDetalle(o1: Pick<IPedidoDetalle, 'id'> | null, o2: Pick<IPedidoDetalle, 'id'> | null): boolean {
    return o1 && o2 ? this.getPedidoDetalleIdentifier(o1) === this.getPedidoDetalleIdentifier(o2) : o1 === o2;
  }

  addPedidoDetalleToCollectionIfMissing<Type extends Pick<IPedidoDetalle, 'id'>>(
    pedidoDetalleCollection: Type[],
    ...pedidoDetallesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const pedidoDetalles: Type[] = pedidoDetallesToCheck.filter(
      pedidoDetalleItem => pedidoDetalleItem !== null && pedidoDetalleItem !== undefined,
    );
    if (pedidoDetalles.length > 0) {
      const pedidoDetalleCollectionIdentifiers = pedidoDetalleCollection.map(pedidoDetalleItem =>
        this.getPedidoDetalleIdentifier(pedidoDetalleItem),
      );
      const pedidoDetallesToAdd = pedidoDetalles.filter(pedidoDetalleItem => {
        const pedidoDetalleIdentifier = this.getPedidoDetalleIdentifier(pedidoDetalleItem);
        if (pedidoDetalleCollectionIdentifiers.includes(pedidoDetalleIdentifier)) {
          return false;
        }
        pedidoDetalleCollectionIdentifiers.push(pedidoDetalleIdentifier);
        return true;
      });
      return [...pedidoDetallesToAdd, ...pedidoDetalleCollection];
    }
    return pedidoDetalleCollection;
  }

  protected convertValueFromClient<T extends IPedidoDetalle | NewPedidoDetalle | PartialUpdatePedidoDetalle>(pedidoDetalle: T): RestOf<T> {
    return {
      ...pedidoDetalle,
      createdDate: pedidoDetalle.createdDate?.toJSON() ?? null,
      lastModifiedDate: pedidoDetalle.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestPedidoDetalle): IPedidoDetalle {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestPedidoDetalle[]): IPedidoDetalle[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
