import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ICarrito } from '../carrito.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../carrito.test-samples';

import { CarritoService, RestCarrito } from './carrito.service';

const requireRestSample: RestCarrito = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('Carrito Service', () => {
  let service: CarritoService;
  let httpMock: HttpTestingController;
  let expectedResult: ICarrito | ICarrito[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(CarritoService);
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

    it('should create a Carrito', () => {
      const carrito = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(carrito).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Carrito', () => {
      const carrito = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(carrito).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Carrito', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Carrito', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Carrito', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addCarritoToCollectionIfMissing', () => {
      it('should add a Carrito to an empty array', () => {
        const carrito: ICarrito = sampleWithRequiredData;
        expectedResult = service.addCarritoToCollectionIfMissing([], carrito);
        expect(expectedResult).toEqual([carrito]);
      });

      it('should not add a Carrito to an array that contains it', () => {
        const carrito: ICarrito = sampleWithRequiredData;
        const carritoCollection: ICarrito[] = [
          {
            ...carrito,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addCarritoToCollectionIfMissing(carritoCollection, carrito);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Carrito to an array that doesn't contain it", () => {
        const carrito: ICarrito = sampleWithRequiredData;
        const carritoCollection: ICarrito[] = [sampleWithPartialData];
        expectedResult = service.addCarritoToCollectionIfMissing(carritoCollection, carrito);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(carrito);
      });

      it('should add only unique Carrito to an array', () => {
        const carritoArray: ICarrito[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const carritoCollection: ICarrito[] = [sampleWithRequiredData];
        expectedResult = service.addCarritoToCollectionIfMissing(carritoCollection, ...carritoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const carrito: ICarrito = sampleWithRequiredData;
        const carrito2: ICarrito = sampleWithPartialData;
        expectedResult = service.addCarritoToCollectionIfMissing([], carrito, carrito2);
        expect(expectedResult).toEqual([carrito, carrito2]);
      });

      it('should accept null and undefined values', () => {
        const carrito: ICarrito = sampleWithRequiredData;
        expectedResult = service.addCarritoToCollectionIfMissing([], null, carrito, undefined);
        expect(expectedResult).toEqual([carrito]);
      });

      it('should return initial array if no Carrito is added', () => {
        const carritoCollection: ICarrito[] = [sampleWithRequiredData];
        expectedResult = service.addCarritoToCollectionIfMissing(carritoCollection, undefined, null);
        expect(expectedResult).toEqual(carritoCollection);
      });
    });

    describe('compareCarrito', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareCarrito(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 6821 };
        const entity2 = null;

        const compareResult1 = service.compareCarrito(entity1, entity2);
        const compareResult2 = service.compareCarrito(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 6821 };
        const entity2 = { id: 29762 };

        const compareResult1 = service.compareCarrito(entity1, entity2);
        const compareResult2 = service.compareCarrito(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 6821 };
        const entity2 = { id: 6821 };

        const compareResult1 = service.compareCarrito(entity1, entity2);
        const compareResult2 = service.compareCarrito(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
