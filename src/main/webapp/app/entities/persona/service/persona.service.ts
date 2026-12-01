import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { DATE_FORMAT, serverApiUrl } from 'app/config';
import { createRequestOption } from 'app/core/request';
import { IPersona, NewPersona } from '../persona.model';

export type PartialUpdatePersona = Partial<IPersona> & Pick<IPersona, 'id'>;

type RestOf<T extends IPersona | NewPersona> = Omit<T, 'fechaNacimiento' | 'createdDate' | 'lastModifiedDate'> & {
  fechaNacimiento?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

export type RestPersona = RestOf<IPersona>;

export type NewRestPersona = RestOf<NewPersona>;

export type PartialUpdateRestPersona = RestOf<PartialUpdatePersona>;

@Service()
export class PersonasService {
  readonly personasParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly personasResource = httpResource<RestPersona[]>(() => {
    const params = this.personasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of persona that have been fetched. It is updated when the personasResource emits a new value.
   * In case of error while fetching the personas, the signal is set to an empty array.
   */
  readonly personas = computed(() =>
    (this.personasResource.hasValue() ? this.personasResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly resourceUrl = `${serverApiUrl}api/personas`;

  protected convertValueFromServer(restPersona: RestPersona): IPersona {
    return {
      ...restPersona,
      fechaNacimiento: restPersona.fechaNacimiento ? dayjs(restPersona.fechaNacimiento) : undefined,
      createdDate: restPersona.createdDate ? dayjs(restPersona.createdDate) : undefined,
      lastModifiedDate: restPersona.lastModifiedDate ? dayjs(restPersona.lastModifiedDate) : undefined,
    };
  }
}

@Service()
export class PersonaService extends PersonasService {
  protected readonly http = inject(HttpClient);

  create(persona: NewPersona): Observable<IPersona> {
    const copy = this.convertValueFromClient(persona);
    return this.http.post<RestPersona>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(persona: IPersona): Observable<IPersona> {
    const copy = this.convertValueFromClient(persona);
    return this.http
      .put<RestPersona>(`${this.resourceUrl}/${encodeURIComponent(this.getPersonaIdentifier(persona))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(persona: PartialUpdatePersona): Observable<IPersona> {
    const copy = this.convertValueFromClient(persona);
    return this.http
      .patch<RestPersona>(`${this.resourceUrl}/${encodeURIComponent(this.getPersonaIdentifier(persona))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IPersona> {
    return this.http
      .get<RestPersona>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IPersona[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestPersona[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getPersonaIdentifier(persona: Pick<IPersona, 'id'>): number {
    return persona.id;
  }

  comparePersona(o1: Pick<IPersona, 'id'> | null, o2: Pick<IPersona, 'id'> | null): boolean {
    return o1 && o2 ? this.getPersonaIdentifier(o1) === this.getPersonaIdentifier(o2) : o1 === o2;
  }

  addPersonaToCollectionIfMissing<Type extends Pick<IPersona, 'id'>>(
    personaCollection: Type[],
    ...personasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const personas: Type[] = personasToCheck.filter(personaItem => personaItem !== null && personaItem !== undefined);
    if (personas.length > 0) {
      const personaCollectionIdentifiers = personaCollection.map(personaItem => this.getPersonaIdentifier(personaItem));
      const personasToAdd = personas.filter(personaItem => {
        const personaIdentifier = this.getPersonaIdentifier(personaItem);
        if (personaCollectionIdentifiers.includes(personaIdentifier)) {
          return false;
        }
        personaCollectionIdentifiers.push(personaIdentifier);
        return true;
      });
      return [...personasToAdd, ...personaCollection];
    }
    return personaCollection;
  }

  protected convertValueFromClient<T extends IPersona | NewPersona | PartialUpdatePersona>(persona: T): RestOf<T> {
    return {
      ...persona,
      fechaNacimiento: persona.fechaNacimiento?.format(DATE_FORMAT) ?? null,
      createdDate: persona.createdDate?.toJSON() ?? null,
      lastModifiedDate: persona.lastModifiedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestPersona): IPersona {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestPersona[]): IPersona[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
