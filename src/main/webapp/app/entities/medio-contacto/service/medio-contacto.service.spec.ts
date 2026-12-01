import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IMedioContacto } from '../medio-contacto.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../medio-contacto.test-samples';

import { MedioContactoService, RestMedioContacto } from './medio-contacto.service';

const requireRestSample: RestMedioContacto = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('MedioContacto Service', () => {
  let service: MedioContactoService;
  let httpMock: HttpTestingController;
  let expectedResult: IMedioContacto | IMedioContacto[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(MedioContactoService);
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

    it('should create a MedioContacto', () => {
      const medioContacto = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(medioContacto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a MedioContacto', () => {
      const medioContacto = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(medioContacto).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a MedioContacto', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of MedioContacto', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a MedioContacto', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addMedioContactoToCollectionIfMissing', () => {
      it('should add a MedioContacto to an empty array', () => {
        const medioContacto: IMedioContacto = sampleWithRequiredData;
        expectedResult = service.addMedioContactoToCollectionIfMissing([], medioContacto);
        expect(expectedResult).toEqual([medioContacto]);
      });

      it('should not add a MedioContacto to an array that contains it', () => {
        const medioContacto: IMedioContacto = sampleWithRequiredData;
        const medioContactoCollection: IMedioContacto[] = [
          {
            ...medioContacto,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addMedioContactoToCollectionIfMissing(medioContactoCollection, medioContacto);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a MedioContacto to an array that doesn't contain it", () => {
        const medioContacto: IMedioContacto = sampleWithRequiredData;
        const medioContactoCollection: IMedioContacto[] = [sampleWithPartialData];
        expectedResult = service.addMedioContactoToCollectionIfMissing(medioContactoCollection, medioContacto);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(medioContacto);
      });

      it('should add only unique MedioContacto to an array', () => {
        const medioContactoArray: IMedioContacto[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const medioContactoCollection: IMedioContacto[] = [sampleWithRequiredData];
        expectedResult = service.addMedioContactoToCollectionIfMissing(medioContactoCollection, ...medioContactoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const medioContacto: IMedioContacto = sampleWithRequiredData;
        const medioContacto2: IMedioContacto = sampleWithPartialData;
        expectedResult = service.addMedioContactoToCollectionIfMissing([], medioContacto, medioContacto2);
        expect(expectedResult).toEqual([medioContacto, medioContacto2]);
      });

      it('should accept null and undefined values', () => {
        const medioContacto: IMedioContacto = sampleWithRequiredData;
        expectedResult = service.addMedioContactoToCollectionIfMissing([], null, medioContacto, undefined);
        expect(expectedResult).toEqual([medioContacto]);
      });

      it('should return initial array if no MedioContacto is added', () => {
        const medioContactoCollection: IMedioContacto[] = [sampleWithRequiredData];
        expectedResult = service.addMedioContactoToCollectionIfMissing(medioContactoCollection, undefined, null);
        expect(expectedResult).toEqual(medioContactoCollection);
      });
    });

    describe('compareMedioContacto', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareMedioContacto(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 25832 };
        const entity2 = null;

        const compareResult1 = service.compareMedioContacto(entity1, entity2);
        const compareResult2 = service.compareMedioContacto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 25832 };
        const entity2 = { id: 8628 };

        const compareResult1 = service.compareMedioContacto(entity1, entity2);
        const compareResult2 = service.compareMedioContacto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 25832 };
        const entity2 = { id: 25832 };

        const compareResult1 = service.compareMedioContacto(entity1, entity2);
        const compareResult2 = service.compareMedioContacto(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
