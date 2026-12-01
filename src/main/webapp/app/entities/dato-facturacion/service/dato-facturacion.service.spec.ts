import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IDatoFacturacion } from '../dato-facturacion.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../dato-facturacion.test-samples';

import { DatoFacturacionService, RestDatoFacturacion } from './dato-facturacion.service';

const requireRestSample: RestDatoFacturacion = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('DatoFacturacion Service', () => {
  let service: DatoFacturacionService;
  let httpMock: HttpTestingController;
  let expectedResult: IDatoFacturacion | IDatoFacturacion[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(DatoFacturacionService);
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

    it('should create a DatoFacturacion', () => {
      const datoFacturacion = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(datoFacturacion).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a DatoFacturacion', () => {
      const datoFacturacion = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(datoFacturacion).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a DatoFacturacion', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of DatoFacturacion', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a DatoFacturacion', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addDatoFacturacionToCollectionIfMissing', () => {
      it('should add a DatoFacturacion to an empty array', () => {
        const datoFacturacion: IDatoFacturacion = sampleWithRequiredData;
        expectedResult = service.addDatoFacturacionToCollectionIfMissing([], datoFacturacion);
        expect(expectedResult).toEqual([datoFacturacion]);
      });

      it('should not add a DatoFacturacion to an array that contains it', () => {
        const datoFacturacion: IDatoFacturacion = sampleWithRequiredData;
        const datoFacturacionCollection: IDatoFacturacion[] = [
          {
            ...datoFacturacion,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addDatoFacturacionToCollectionIfMissing(datoFacturacionCollection, datoFacturacion);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a DatoFacturacion to an array that doesn't contain it", () => {
        const datoFacturacion: IDatoFacturacion = sampleWithRequiredData;
        const datoFacturacionCollection: IDatoFacturacion[] = [sampleWithPartialData];
        expectedResult = service.addDatoFacturacionToCollectionIfMissing(datoFacturacionCollection, datoFacturacion);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(datoFacturacion);
      });

      it('should add only unique DatoFacturacion to an array', () => {
        const datoFacturacionArray: IDatoFacturacion[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const datoFacturacionCollection: IDatoFacturacion[] = [sampleWithRequiredData];
        expectedResult = service.addDatoFacturacionToCollectionIfMissing(datoFacturacionCollection, ...datoFacturacionArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const datoFacturacion: IDatoFacturacion = sampleWithRequiredData;
        const datoFacturacion2: IDatoFacturacion = sampleWithPartialData;
        expectedResult = service.addDatoFacturacionToCollectionIfMissing([], datoFacturacion, datoFacturacion2);
        expect(expectedResult).toEqual([datoFacturacion, datoFacturacion2]);
      });

      it('should accept null and undefined values', () => {
        const datoFacturacion: IDatoFacturacion = sampleWithRequiredData;
        expectedResult = service.addDatoFacturacionToCollectionIfMissing([], null, datoFacturacion, undefined);
        expect(expectedResult).toEqual([datoFacturacion]);
      });

      it('should return initial array if no DatoFacturacion is added', () => {
        const datoFacturacionCollection: IDatoFacturacion[] = [sampleWithRequiredData];
        expectedResult = service.addDatoFacturacionToCollectionIfMissing(datoFacturacionCollection, undefined, null);
        expect(expectedResult).toEqual(datoFacturacionCollection);
      });
    });

    describe('compareDatoFacturacion', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareDatoFacturacion(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 24689 };
        const entity2 = null;

        const compareResult1 = service.compareDatoFacturacion(entity1, entity2);
        const compareResult2 = service.compareDatoFacturacion(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 24689 };
        const entity2 = { id: 29045 };

        const compareResult1 = service.compareDatoFacturacion(entity1, entity2);
        const compareResult2 = service.compareDatoFacturacion(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 24689 };
        const entity2 = { id: 24689 };

        const compareResult1 = service.compareDatoFacturacion(entity1, entity2);
        const compareResult2 = service.compareDatoFacturacion(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
