import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ICarritoItem } from '../carrito-item.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../carrito-item.test-samples';

import { CarritoItemService, RestCarritoItem } from './carrito-item.service';

const requireRestSample: RestCarritoItem = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('CarritoItem Service', () => {
  let service: CarritoItemService;
  let httpMock: HttpTestingController;
  let expectedResult: ICarritoItem | ICarritoItem[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(CarritoItemService);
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

    it('should create a CarritoItem', () => {
      const carritoItem = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(carritoItem).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a CarritoItem', () => {
      const carritoItem = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(carritoItem).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a CarritoItem', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of CarritoItem', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a CarritoItem', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addCarritoItemToCollectionIfMissing', () => {
      it('should add a CarritoItem to an empty array', () => {
        const carritoItem: ICarritoItem = sampleWithRequiredData;
        expectedResult = service.addCarritoItemToCollectionIfMissing([], carritoItem);
        expect(expectedResult).toEqual([carritoItem]);
      });

      it('should not add a CarritoItem to an array that contains it', () => {
        const carritoItem: ICarritoItem = sampleWithRequiredData;
        const carritoItemCollection: ICarritoItem[] = [
          {
            ...carritoItem,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addCarritoItemToCollectionIfMissing(carritoItemCollection, carritoItem);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a CarritoItem to an array that doesn't contain it", () => {
        const carritoItem: ICarritoItem = sampleWithRequiredData;
        const carritoItemCollection: ICarritoItem[] = [sampleWithPartialData];
        expectedResult = service.addCarritoItemToCollectionIfMissing(carritoItemCollection, carritoItem);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(carritoItem);
      });

      it('should add only unique CarritoItem to an array', () => {
        const carritoItemArray: ICarritoItem[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const carritoItemCollection: ICarritoItem[] = [sampleWithRequiredData];
        expectedResult = service.addCarritoItemToCollectionIfMissing(carritoItemCollection, ...carritoItemArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const carritoItem: ICarritoItem = sampleWithRequiredData;
        const carritoItem2: ICarritoItem = sampleWithPartialData;
        expectedResult = service.addCarritoItemToCollectionIfMissing([], carritoItem, carritoItem2);
        expect(expectedResult).toEqual([carritoItem, carritoItem2]);
      });

      it('should accept null and undefined values', () => {
        const carritoItem: ICarritoItem = sampleWithRequiredData;
        expectedResult = service.addCarritoItemToCollectionIfMissing([], null, carritoItem, undefined);
        expect(expectedResult).toEqual([carritoItem]);
      });

      it('should return initial array if no CarritoItem is added', () => {
        const carritoItemCollection: ICarritoItem[] = [sampleWithRequiredData];
        expectedResult = service.addCarritoItemToCollectionIfMissing(carritoItemCollection, undefined, null);
        expect(expectedResult).toEqual(carritoItemCollection);
      });
    });

    describe('compareCarritoItem', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareCarritoItem(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 17765 };
        const entity2 = null;

        const compareResult1 = service.compareCarritoItem(entity1, entity2);
        const compareResult2 = service.compareCarritoItem(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 17765 };
        const entity2 = { id: 13668 };

        const compareResult1 = service.compareCarritoItem(entity1, entity2);
        const compareResult2 = service.compareCarritoItem(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 17765 };
        const entity2 = { id: 17765 };

        const compareResult1 = service.compareCarritoItem(entity1, entity2);
        const compareResult2 = service.compareCarritoItem(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
