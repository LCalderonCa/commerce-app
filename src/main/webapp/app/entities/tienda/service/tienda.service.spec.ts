import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ITienda } from '../tienda.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../tienda.test-samples';

import { RestTienda, TiendaService } from './tienda.service';

const requireRestSample: RestTienda = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('Tienda Service', () => {
  let service: TiendaService;
  let httpMock: HttpTestingController;
  let expectedResult: ITienda | ITienda[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(TiendaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.find(123).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should create a Tienda', () => {
      const tienda = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(tienda).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Tienda', () => {
      const tienda = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(tienda).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Tienda', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Tienda', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Tienda', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addTiendaToCollectionIfMissing', () => {
      it('should add a Tienda to an empty array', () => {
        const tienda: ITienda = sampleWithRequiredData;
        expectedResult = service.addTiendaToCollectionIfMissing([], tienda);
        expect(expectedResult).toEqual([tienda]);
      });

      it('should not add a Tienda to an array that contains it', () => {
        const tienda: ITienda = sampleWithRequiredData;
        const tiendaCollection: ITienda[] = [
          {
            ...tienda,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addTiendaToCollectionIfMissing(tiendaCollection, tienda);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Tienda to an array that doesn't contain it", () => {
        const tienda: ITienda = sampleWithRequiredData;
        const tiendaCollection: ITienda[] = [sampleWithPartialData];
        expectedResult = service.addTiendaToCollectionIfMissing(tiendaCollection, tienda);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(tienda);
      });

      it('should add only unique Tienda to an array', () => {
        const tiendaArray: ITienda[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const tiendaCollection: ITienda[] = [sampleWithRequiredData];
        expectedResult = service.addTiendaToCollectionIfMissing(tiendaCollection, ...tiendaArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const tienda: ITienda = sampleWithRequiredData;
        const tienda2: ITienda = sampleWithPartialData;
        expectedResult = service.addTiendaToCollectionIfMissing([], tienda, tienda2);
        expect(expectedResult).toEqual([tienda, tienda2]);
      });

      it('should accept null and undefined values', () => {
        const tienda: ITienda = sampleWithRequiredData;
        expectedResult = service.addTiendaToCollectionIfMissing([], null, tienda, undefined);
        expect(expectedResult).toEqual([tienda]);
      });

      it('should return initial array if no Tienda is added', () => {
        const tiendaCollection: ITienda[] = [sampleWithRequiredData];
        expectedResult = service.addTiendaToCollectionIfMissing(tiendaCollection, undefined, null);
        expect(expectedResult).toEqual(tiendaCollection);
      });
    });

    describe('compareTienda', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareTienda(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 19776 };
        const entity2 = null;

        const compareResult1 = service.compareTienda(entity1, entity2);
        const compareResult2 = service.compareTienda(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 19776 };
        const entity2 = { id: 8426 };

        const compareResult1 = service.compareTienda(entity1, entity2);
        const compareResult2 = service.compareTienda(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 19776 };
        const entity2 = { id: 19776 };

        const compareResult1 = service.compareTienda(entity1, entity2);
        const compareResult2 = service.compareTienda(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
