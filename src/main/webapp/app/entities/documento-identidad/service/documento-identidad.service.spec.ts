import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { DATE_FORMAT } from 'app/config';
import { IDocumentoIdentidad } from '../documento-identidad.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../documento-identidad.test-samples';

import { DocumentoIdentidadService, RestDocumentoIdentidad } from './documento-identidad.service';

const requireRestSample: RestDocumentoIdentidad = {
  ...sampleWithRequiredData,
  fechaVencimiento: sampleWithRequiredData.fechaVencimiento?.format(DATE_FORMAT),
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('DocumentoIdentidad Service', () => {
  let service: DocumentoIdentidadService;
  let httpMock: HttpTestingController;
  let expectedResult: IDocumentoIdentidad | IDocumentoIdentidad[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(DocumentoIdentidadService);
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

    it('should create a DocumentoIdentidad', () => {
      const documentoIdentidad = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(documentoIdentidad).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a DocumentoIdentidad', () => {
      const documentoIdentidad = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(documentoIdentidad).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a DocumentoIdentidad', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of DocumentoIdentidad', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a DocumentoIdentidad', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addDocumentoIdentidadToCollectionIfMissing', () => {
      it('should add a DocumentoIdentidad to an empty array', () => {
        const documentoIdentidad: IDocumentoIdentidad = sampleWithRequiredData;
        expectedResult = service.addDocumentoIdentidadToCollectionIfMissing([], documentoIdentidad);
        expect(expectedResult).toEqual([documentoIdentidad]);
      });

      it('should not add a DocumentoIdentidad to an array that contains it', () => {
        const documentoIdentidad: IDocumentoIdentidad = sampleWithRequiredData;
        const documentoIdentidadCollection: IDocumentoIdentidad[] = [
          {
            ...documentoIdentidad,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addDocumentoIdentidadToCollectionIfMissing(documentoIdentidadCollection, documentoIdentidad);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a DocumentoIdentidad to an array that doesn't contain it", () => {
        const documentoIdentidad: IDocumentoIdentidad = sampleWithRequiredData;
        const documentoIdentidadCollection: IDocumentoIdentidad[] = [sampleWithPartialData];
        expectedResult = service.addDocumentoIdentidadToCollectionIfMissing(documentoIdentidadCollection, documentoIdentidad);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(documentoIdentidad);
      });

      it('should add only unique DocumentoIdentidad to an array', () => {
        const documentoIdentidadArray: IDocumentoIdentidad[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const documentoIdentidadCollection: IDocumentoIdentidad[] = [sampleWithRequiredData];
        expectedResult = service.addDocumentoIdentidadToCollectionIfMissing(documentoIdentidadCollection, ...documentoIdentidadArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const documentoIdentidad: IDocumentoIdentidad = sampleWithRequiredData;
        const documentoIdentidad2: IDocumentoIdentidad = sampleWithPartialData;
        expectedResult = service.addDocumentoIdentidadToCollectionIfMissing([], documentoIdentidad, documentoIdentidad2);
        expect(expectedResult).toEqual([documentoIdentidad, documentoIdentidad2]);
      });

      it('should accept null and undefined values', () => {
        const documentoIdentidad: IDocumentoIdentidad = sampleWithRequiredData;
        expectedResult = service.addDocumentoIdentidadToCollectionIfMissing([], null, documentoIdentidad, undefined);
        expect(expectedResult).toEqual([documentoIdentidad]);
      });

      it('should return initial array if no DocumentoIdentidad is added', () => {
        const documentoIdentidadCollection: IDocumentoIdentidad[] = [sampleWithRequiredData];
        expectedResult = service.addDocumentoIdentidadToCollectionIfMissing(documentoIdentidadCollection, undefined, null);
        expect(expectedResult).toEqual(documentoIdentidadCollection);
      });
    });

    describe('compareDocumentoIdentidad', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareDocumentoIdentidad(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 19577 };
        const entity2 = null;

        const compareResult1 = service.compareDocumentoIdentidad(entity1, entity2);
        const compareResult2 = service.compareDocumentoIdentidad(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 19577 };
        const entity2 = { id: 18991 };

        const compareResult1 = service.compareDocumentoIdentidad(entity1, entity2);
        const compareResult2 = service.compareDocumentoIdentidad(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 19577 };
        const entity2 = { id: 19577 };

        const compareResult1 = service.compareDocumentoIdentidad(entity1, entity2);
        const compareResult2 = service.compareDocumentoIdentidad(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
