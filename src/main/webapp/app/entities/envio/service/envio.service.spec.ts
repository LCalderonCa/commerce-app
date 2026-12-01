import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { DATE_FORMAT } from 'app/config';
import { IEnvio } from '../envio.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../envio.test-samples';

import { EnvioService, RestEnvio } from './envio.service';

const requireRestSample: RestEnvio = {
  ...sampleWithRequiredData,
  fechaEstimada: sampleWithRequiredData.fechaEstimada?.format(DATE_FORMAT),
  fechaEntrega: sampleWithRequiredData.fechaEntrega?.toJSON(),
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('Envio Service', () => {
  let service: EnvioService;
  let httpMock: HttpTestingController;
  let expectedResult: IEnvio | IEnvio[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(EnvioService);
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

    it('should create a Envio', () => {
      const envio = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(envio).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Envio', () => {
      const envio = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(envio).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Envio', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Envio', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Envio', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addEnvioToCollectionIfMissing', () => {
      it('should add a Envio to an empty array', () => {
        const envio: IEnvio = sampleWithRequiredData;
        expectedResult = service.addEnvioToCollectionIfMissing([], envio);
        expect(expectedResult).toEqual([envio]);
      });

      it('should not add a Envio to an array that contains it', () => {
        const envio: IEnvio = sampleWithRequiredData;
        const envioCollection: IEnvio[] = [
          {
            ...envio,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addEnvioToCollectionIfMissing(envioCollection, envio);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Envio to an array that doesn't contain it", () => {
        const envio: IEnvio = sampleWithRequiredData;
        const envioCollection: IEnvio[] = [sampleWithPartialData];
        expectedResult = service.addEnvioToCollectionIfMissing(envioCollection, envio);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(envio);
      });

      it('should add only unique Envio to an array', () => {
        const envioArray: IEnvio[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const envioCollection: IEnvio[] = [sampleWithRequiredData];
        expectedResult = service.addEnvioToCollectionIfMissing(envioCollection, ...envioArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const envio: IEnvio = sampleWithRequiredData;
        const envio2: IEnvio = sampleWithPartialData;
        expectedResult = service.addEnvioToCollectionIfMissing([], envio, envio2);
        expect(expectedResult).toEqual([envio, envio2]);
      });

      it('should accept null and undefined values', () => {
        const envio: IEnvio = sampleWithRequiredData;
        expectedResult = service.addEnvioToCollectionIfMissing([], null, envio, undefined);
        expect(expectedResult).toEqual([envio]);
      });

      it('should return initial array if no Envio is added', () => {
        const envioCollection: IEnvio[] = [sampleWithRequiredData];
        expectedResult = service.addEnvioToCollectionIfMissing(envioCollection, undefined, null);
        expect(expectedResult).toEqual(envioCollection);
      });
    });

    describe('compareEnvio', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareEnvio(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 225 };
        const entity2 = null;

        const compareResult1 = service.compareEnvio(entity1, entity2);
        const compareResult2 = service.compareEnvio(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 225 };
        const entity2 = { id: 26812 };

        const compareResult1 = service.compareEnvio(entity1, entity2);
        const compareResult2 = service.compareEnvio(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 225 };
        const entity2 = { id: 225 };

        const compareResult1 = service.compareEnvio(entity1, entity2);
        const compareResult2 = service.compareEnvio(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
