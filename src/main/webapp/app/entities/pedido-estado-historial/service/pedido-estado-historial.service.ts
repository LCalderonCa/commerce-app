import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IPedidoEstadoHistorial, NewPedidoEstadoHistorial } from '../pedido-estado-historial.model';

export type PartialUpdatePedidoEstadoHistorial = Partial<IPedidoEstadoHistorial> & Pick<IPedidoEstadoHistorial, 'id'>;

type RestOf<T extends IPedidoEstadoHistorial | NewPedidoEstadoHistorial> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestPedidoEstadoHistorial = RestOf<IPedidoEstadoHistorial>;

export type NewRestPedidoEstadoHistorial = RestOf<NewPedidoEstadoHistorial>;

export type PartialUpdateRestPedidoEstadoHistorial = RestOf<PartialUpdatePedidoEstadoHistorial>;

@Service()
export class PedidoEstadoHistorialsService {
  readonly pedidoEstadoHistorialsParams = signal<
    Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined
  >(undefined);
  readonly pedidoEstadoHistorialsResource = httpResource<RestPedidoEstadoHistorial[]>(() => {
    const params = this.pedidoEstadoHistorialsParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of pedidoEstadoHistorial that have been fetched. It is updated when the pedidoEstadoHistorialsResource emits a new value.
   * In case of error while fetching the pedidoEstadoHistorials, the signal is set to an empty array.
   */
  readonly pedidoEstadoHistorials = computed(() =>
    (this.pedidoEstadoHistorialsResource.hasValue() ? this.pedidoEstadoHistorialsResource.value() : []).map(item =>
      this.convertValueFromServer(item),
    ),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/pedido-estado-historials`;

  protected convertValueFromServer(restPedidoEstadoHistorial: RestPedidoEstadoHistorial): IPedidoEstadoHistorial {
    return {
      ...restPedidoEstadoHistorial,
      createdDate: restPedidoEstadoHistorial.createdDate ? dayjs(restPedidoEstadoHistorial.createdDate) : undefined,
      lastModifiedDate: restPedidoEstadoHistorial.lastModifiedDate ? dayjs(restPedidoEstadoHistorial.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class PedidoEstadoHistorialService extends PedidoEstadoHistorialsService {
  protected readonly http = inject(HttpClient);

  create(pedidoEstadoHistorial: NewPedidoEstadoHistorial): Observable<IPedidoEstadoHistorial> {
    const copy = this.convertValueFromClient(pedidoEstadoHistorial);
    return this.http.post<RestPedidoEstadoHistorial>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(pedidoEstadoHistorial: IPedidoEstadoHistorial): Observable<IPedidoEstadoHistorial> {
    const copy = this.convertValueFromClient(pedidoEstadoHistorial);
    return this.http
      .put<RestPedidoEstadoHistorial>(
        `${this.resourceUrl}/${encodeURIComponent(this.getPedidoEstadoHistorialIdentifier(pedidoEstadoHistorial))}`,
        copy,
      )
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(pedidoEstadoHistorial: PartialUpdatePedidoEstadoHistorial): Observable<IPedidoEstadoHistorial> {
    const copy = this.convertValueFromClient(pedidoEstadoHistorial);
    return this.http
      .patch<RestPedidoEstadoHistorial>(
        `${this.resourceUrl}/${encodeURIComponent(this.getPedidoEstadoHistorialIdentifier(pedidoEstadoHistorial))}`,
        copy,
      )
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IPedidoEstadoHistorial> {
    return this.http
      .get<RestPedidoEstadoHistorial>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IPedidoEstadoHistorial[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestPedidoEstadoHistorial[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getPedidoEstadoHistorialIdentifier(pedidoEstadoHistorial: Pick<IPedidoEstadoHistorial, 'id'>): number {
    return pedidoEstadoHistorial.id;
  }

  comparePedidoEstadoHistorial(o1: Pick<IPedidoEstadoHistorial, 'id'> | null, o2: Pick<IPedidoEstadoHistorial, 'id'> | null): boolean {
    return o1 && o2 ? this.getPedidoEstadoHistorialIdentifier(o1) === this.getPedidoEstadoHistorialIdentifier(o2) : o1 === o2;
  }

  addPedidoEstadoHistorialToCollectionIfMissing<Type extends Pick<IPedidoEstadoHistorial, 'id'>>(
    pedidoEstadoHistorialCollection: Type[],
    ...pedidoEstadoHistorialsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const pedidoEstadoHistorials: Type[] = pedidoEstadoHistorialsToCheck.filter(
      pedidoEstadoHistorialItem => pedidoEstadoHistorialItem !== null && pedidoEstadoHistorialItem !== undefined,
    );
    if (pedidoEstadoHistorials.length > 0) {
      const pedidoEstadoHistorialCollectionIdentifiers = pedidoEstadoHistorialCollection.map(pedidoEstadoHistorialItem =>
        this.getPedidoEstadoHistorialIdentifier(pedidoEstadoHistorialItem),
      );
      const pedidoEstadoHistorialsToAdd = pedidoEstadoHistorials.filter(pedidoEstadoHistorialItem => {
        const pedidoEstadoHistorialIdentifier = this.getPedidoEstadoHistorialIdentifier(pedidoEstadoHistorialItem);
        if (pedidoEstadoHistorialCollectionIdentifiers.includes(pedidoEstadoHistorialIdentifier)) {
          return false;
        }
        pedidoEstadoHistorialCollectionIdentifiers.push(pedidoEstadoHistorialIdentifier);
        return true;
      });
      return [...pedidoEstadoHistorialsToAdd, ...pedidoEstadoHistorialCollection];
    }
    return pedidoEstadoHistorialCollection;
  }

  protected convertValueFromClient<T extends IPedidoEstadoHistorial | NewPedidoEstadoHistorial | PartialUpdatePedidoEstadoHistorial>(
    pedidoEstadoHistorial: T,
  ): RestOf<T> {
    return {
      ...pedidoEstadoHistorial,
      createdDate: pedidoEstadoHistorial.createdDate?.toJSON() ?? null,
      lastModifiedDate: pedidoEstadoHistorial.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestPedidoEstadoHistorial): IPedidoEstadoHistorial {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestPedidoEstadoHistorial[]): IPedidoEstadoHistorial[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
