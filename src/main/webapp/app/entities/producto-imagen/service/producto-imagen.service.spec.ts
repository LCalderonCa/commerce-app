import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IProductoImagen } from '../producto-imagen.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../producto-imagen.test-samples';

import { ProductoImagenService, RestProductoImagen } from './producto-imagen.service';

const requireRestSample: RestProductoImagen = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('ProductoImagen Service', () => {
  let service: ProductoImagenService;
  let httpMock: HttpTestingController;
  let expectedResult: IProductoImagen | IProductoImagen[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(ProductoImagenService);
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

    it('should create a ProductoImagen', () => {
      const productoImagen = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(productoImagen).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a ProductoImagen', () => {
      const productoImagen = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(productoImagen).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a ProductoImagen', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of ProductoImagen', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a ProductoImagen', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addProductoImagenToCollectionIfMissing', () => {
      it('should add a ProductoImagen to an empty array', () => {
        const productoImagen: IProductoImagen = sampleWithRequiredData;
        expectedResult = service.addProductoImagenToCollectionIfMissing([], productoImagen);
        expect(expectedResult).toEqual([productoImagen]);
      });

      it('should not add a ProductoImagen to an array that contains it', () => {
        const productoImagen: IProductoImagen = sampleWithRequiredData;
        const productoImagenCollection: IProductoImagen[] = [
          {
            ...productoImagen,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addProductoImagenToCollectionIfMissing(productoImagenCollection, productoImagen);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a ProductoImagen to an array that doesn't contain it", () => {
        const productoImagen: IProductoImagen = sampleWithRequiredData;
        const productoImagenCollection: IProductoImagen[] = [sampleWithPartialData];
        expectedResult = service.addProductoImagenToCollectionIfMissing(productoImagenCollection, productoImagen);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(productoImagen);
      });

      it('should add only unique ProductoImagen to an array', () => {
        const productoImagenArray: IProductoImagen[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const productoImagenCollection: IProductoImagen[] = [sampleWithRequiredData];
        expectedResult = service.addProductoImagenToCollectionIfMissing(productoImagenCollection, ...productoImagenArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const productoImagen: IProductoImagen = sampleWithRequiredData;
        const productoImagen2: IProductoImagen = sampleWithPartialData;
        expectedResult = service.addProductoImagenToCollectionIfMissing([], productoImagen, productoImagen2);
        expect(expectedResult).toEqual([productoImagen, productoImagen2]);
      });

      it('should accept null and undefined values', () => {
        const productoImagen: IProductoImagen = sampleWithRequiredData;
        expectedResult = service.addProductoImagenToCollectionIfMissing([], null, productoImagen, undefined);
        expect(expectedResult).toEqual([productoImagen]);
      });

      it('should return initial array if no ProductoImagen is added', () => {
        const productoImagenCollection: IProductoImagen[] = [sampleWithRequiredData];
        expectedResult = service.addProductoImagenToCollectionIfMissing(productoImagenCollection, undefined, null);
        expect(expectedResult).toEqual(productoImagenCollection);
      });
    });

    describe('compareProductoImagen', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareProductoImagen(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 20613 };
        const entity2 = null;

        const compareResult1 = service.compareProductoImagen(entity1, entity2);
        const compareResult2 = service.compareProductoImagen(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 20613 };
        const entity2 = { id: 21174 };

        const compareResult1 = service.compareProductoImagen(entity1, entity2);
        const compareResult2 = service.compareProductoImagen(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 20613 };
        const entity2 = { id: 20613 };

        const compareResult1 = service.compareProductoImagen(entity1, entity2);
        const compareResult2 = service.compareProductoImagen(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
