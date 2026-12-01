import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IUbigeo } from '../ubigeo.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../ubigeo.test-samples';

import { RestUbigeo, UbigeoService } from './ubigeo.service';

const requireRestSample: RestUbigeo = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('Ubigeo Service', () => {
  let service: UbigeoService;
  let httpMock: HttpTestingController;
  let expectedResult: IUbigeo | IUbigeo[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(UbigeoService);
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

    it('should create a Ubigeo', () => {
      const ubigeo = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(ubigeo).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Ubigeo', () => {
      const ubigeo = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(ubigeo).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Ubigeo', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Ubigeo', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Ubigeo', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addUbigeoToCollectionIfMissing', () => {
      it('should add a Ubigeo to an empty array', () => {
        const ubigeo: IUbigeo = sampleWithRequiredData;
        expectedResult = service.addUbigeoToCollectionIfMissing([], ubigeo);
        expect(expectedResult).toEqual([ubigeo]);
      });

      it('should not add a Ubigeo to an array that contains it', () => {
        const ubigeo: IUbigeo = sampleWithRequiredData;
        const ubigeoCollection: IUbigeo[] = [
          {
            ...ubigeo,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addUbigeoToCollectionIfMissing(ubigeoCollection, ubigeo);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Ubigeo to an array that doesn't contain it", () => {
        const ubigeo: IUbigeo = sampleWithRequiredData;
        const ubigeoCollection: IUbigeo[] = [sampleWithPartialData];
        expectedResult = service.addUbigeoToCollectionIfMissing(ubigeoCollection, ubigeo);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(ubigeo);
      });

      it('should add only unique Ubigeo to an array', () => {
        const ubigeoArray: IUbigeo[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const ubigeoCollection: IUbigeo[] = [sampleWithRequiredData];
        expectedResult = service.addUbigeoToCollectionIfMissing(ubigeoCollection, ...ubigeoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const ubigeo: IUbigeo = sampleWithRequiredData;
        const ubigeo2: IUbigeo = sampleWithPartialData;
        expectedResult = service.addUbigeoToCollectionIfMissing([], ubigeo, ubigeo2);
        expect(expectedResult).toEqual([ubigeo, ubigeo2]);
      });

      it('should accept null and undefined values', () => {
        const ubigeo: IUbigeo = sampleWithRequiredData;
        expectedResult = service.addUbigeoToCollectionIfMissing([], null, ubigeo, undefined);
        expect(expectedResult).toEqual([ubigeo]);
      });

      it('should return initial array if no Ubigeo is added', () => {
        const ubigeoCollection: IUbigeo[] = [sampleWithRequiredData];
        expectedResult = service.addUbigeoToCollectionIfMissing(ubigeoCollection, undefined, null);
        expect(expectedResult).toEqual(ubigeoCollection);
      });
    });

    describe('compareUbigeo', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareUbigeo(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 20195 };
        const entity2 = null;

        const compareResult1 = service.compareUbigeo(entity1, entity2);
        const compareResult2 = service.compareUbigeo(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 20195 };
        const entity2 = { id: 234 };

        const compareResult1 = service.compareUbigeo(entity1, entity2);
        const compareResult2 = service.compareUbigeo(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 20195 };
        const entity2 = { id: 20195 };

        const compareResult1 = service.compareUbigeo(entity1, entity2);
        const compareResult2 = service.compareUbigeo(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
