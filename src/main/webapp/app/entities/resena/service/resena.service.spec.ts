import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IResena } from '../resena.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../resena.test-samples';

import { ResenaService, RestResena } from './resena.service';

const requireRestSample: RestResena = {
  ...sampleWithRequiredData,
  fecha: sampleWithRequiredData.fecha?.toJSON(),
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('Resena Service', () => {
  let service: ResenaService;
  let httpMock: HttpTestingController;
  let expectedResult: IResena | IResena[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(ResenaService);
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

    it('should create a Resena', () => {
      const resena = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(resena).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Resena', () => {
      const resena = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(resena).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Resena', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Resena', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Resena', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addResenaToCollectionIfMissing', () => {
      it('should add a Resena to an empty array', () => {
        const resena: IResena = sampleWithRequiredData;
        expectedResult = service.addResenaToCollectionIfMissing([], resena);
        expect(expectedResult).toEqual([resena]);
      });

      it('should not add a Resena to an array that contains it', () => {
        const resena: IResena = sampleWithRequiredData;
        const resenaCollection: IResena[] = [
          {
            ...resena,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addResenaToCollectionIfMissing(resenaCollection, resena);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Resena to an array that doesn't contain it", () => {
        const resena: IResena = sampleWithRequiredData;
        const resenaCollection: IResena[] = [sampleWithPartialData];
        expectedResult = service.addResenaToCollectionIfMissing(resenaCollection, resena);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(resena);
      });

      it('should add only unique Resena to an array', () => {
        const resenaArray: IResena[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const resenaCollection: IResena[] = [sampleWithRequiredData];
        expectedResult = service.addResenaToCollectionIfMissing(resenaCollection, ...resenaArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const resena: IResena = sampleWithRequiredData;
        const resena2: IResena = sampleWithPartialData;
        expectedResult = service.addResenaToCollectionIfMissing([], resena, resena2);
        expect(expectedResult).toEqual([resena, resena2]);
      });

      it('should accept null and undefined values', () => {
        const resena: IResena = sampleWithRequiredData;
        expectedResult = service.addResenaToCollectionIfMissing([], null, resena, undefined);
        expect(expectedResult).toEqual([resena]);
      });

      it('should return initial array if no Resena is added', () => {
        const resenaCollection: IResena[] = [sampleWithRequiredData];
        expectedResult = service.addResenaToCollectionIfMissing(resenaCollection, undefined, null);
        expect(expectedResult).toEqual(resenaCollection);
      });
    });

    describe('compareResena', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareResena(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 8940 };
        const entity2 = null;

        const compareResult1 = service.compareResena(entity1, entity2);
        const compareResult2 = service.compareResena(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 8940 };
        const entity2 = { id: 15133 };

        const compareResult1 = service.compareResena(entity1, entity2);
        const compareResult2 = service.compareResena(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 8940 };
        const entity2 = { id: 8940 };

        const compareResult1 = service.compareResena(entity1, entity2);
        const compareResult2 = service.compareResena(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
