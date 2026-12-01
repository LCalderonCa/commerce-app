import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IInventario, NewInventario } from '../inventario.model';

export type PartialUpdateInventario = Partial<IInventario> & Pick<IInventario, 'id'>;

type RestOf<T extends IInventario | NewInventario> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestInventario = RestOf<IInventario>;

export type NewRestInventario = RestOf<NewInventario>;

export type PartialUpdateRestInventario = RestOf<PartialUpdateInventario>;

@Service()
export class InventariosService {
  readonly inventariosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly inventariosResource = httpResource<RestInventario[]>(() => {
    const params = this.inventariosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of inventario that have been fetched. It is updated when the inventariosResource emits a new value.
   * In case of error while fetching the inventarios, the signal is set to an empty array.
   */
  readonly inventarios = computed(() =>
    (this.inventariosResource.hasValue() ? this.inventariosResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/inventarios`;

  protected convertValueFromServer(restInventario: RestInventario): IInventario {
    return {
      ...restInventario,
      createdDate: restInventario.createdDate ? dayjs(restInventario.createdDate) : undefined,
      lastModifiedDate: restInventario.lastModifiedDate ? dayjs(restInventario.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class InventarioService extends InventariosService {
  protected readonly http = inject(HttpClient);

  create(inventario: NewInventario): Observable<IInventario> {
    const copy = this.convertValueFromClient(inventario);
    return this.http.post<RestInventario>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(inventario: IInventario): Observable<IInventario> {
    const copy = this.convertValueFromClient(inventario);
    return this.http
      .put<RestInventario>(`${this.resourceUrl}/${encodeURIComponent(this.getInventarioIdentifier(inventario))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(inventario: PartialUpdateInventario): Observable<IInventario> {
    const copy = this.convertValueFromClient(inventario);
    return this.http
      .patch<RestInventario>(`${this.resourceUrl}/${encodeURIComponent(this.getInventarioIdentifier(inventario))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IInventario> {
    return this.http
      .get<RestInventario>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IInventario[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestInventario[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getInventarioIdentifier(inventario: Pick<IInventario, 'id'>): number {
    return inventario.id;
  }

  compareInventario(o1: Pick<IInventario, 'id'> | null, o2: Pick<IInventario, 'id'> | null): boolean {
    return o1 && o2 ? this.getInventarioIdentifier(o1) === this.getInventarioIdentifier(o2) : o1 === o2;
  }

  addInventarioToCollectionIfMissing<Type extends Pick<IInventario, 'id'>>(
    inventarioCollection: Type[],
    ...inventariosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const inventarios: Type[] = inventariosToCheck.filter(inventarioItem => inventarioItem !== null && inventarioItem !== undefined);
    if (inventarios.length > 0) {
      const inventarioCollectionIdentifiers = inventarioCollection.map(inventarioItem => this.getInventarioIdentifier(inventarioItem));
      const inventariosToAdd = inventarios.filter(inventarioItem => {
        const inventarioIdentifier = this.getInventarioIdentifier(inventarioItem);
        if (inventarioCollectionIdentifiers.includes(inventarioIdentifier)) {
          return false;
        }
        inventarioCollectionIdentifiers.push(inventarioIdentifier);
        return true;
      });
      return [...inventariosToAdd, ...inventarioCollection];
    }
    return inventarioCollection;
  }

  protected convertValueFromClient<T extends IInventario | NewInventario | PartialUpdateInventario>(inventario: T): RestOf<T> {
    return {
      ...inventario,
      createdDate: inventario.createdDate?.toJSON() ?? null,
      lastModifiedDate: inventario.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestInventario): IInventario {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestInventario[]): IInventario[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
