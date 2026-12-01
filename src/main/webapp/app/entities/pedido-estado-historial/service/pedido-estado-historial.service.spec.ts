import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IPedidoEstadoHistorial } from '../pedido-estado-historial.model';
import {
  sampleWithFullData,
  sampleWithNewData,
  sampleWithPartialData,
  sampleWithRequiredData,
} from '../pedido-estado-historial.test-samples';

import { PedidoEstadoHistorialService, RestPedidoEstadoHistorial } from './pedido-estado-historial.service';

const requireRestSample: RestPedidoEstadoHistorial = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('PedidoEstadoHistorial Service', () => {
  let service: PedidoEstadoHistorialService;
  let httpMock: HttpTestingController;
  let expectedResult: IPedidoEstadoHistorial | IPedidoEstadoHistorial[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(PedidoEstadoHistorialService);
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

    it('should create a PedidoEstadoHistorial', () => {
      const pedidoEstadoHistorial = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(pedidoEstadoHistorial).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a PedidoEstadoHistorial', () => {
      const pedidoEstadoHistorial = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(pedidoEstadoHistorial).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a PedidoEstadoHistorial', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of PedidoEstadoHistorial', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a PedidoEstadoHistorial', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addPedidoEstadoHistorialToCollectionIfMissing', () => {
      it('should add a PedidoEstadoHistorial to an empty array', () => {
        const pedidoEstadoHistorial: IPedidoEstadoHistorial = sampleWithRequiredData;
        expectedResult = service.addPedidoEstadoHistorialToCollectionIfMissing([], pedidoEstadoHistorial);
        expect(expectedResult).toEqual([pedidoEstadoHistorial]);
      });

      it('should not add a PedidoEstadoHistorial to an array that contains it', () => {
        const pedidoEstadoHistorial: IPedidoEstadoHistorial = sampleWithRequiredData;
        const pedidoEstadoHistorialCollection: IPedidoEstadoHistorial[] = [
          {
            ...pedidoEstadoHistorial,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addPedidoEstadoHistorialToCollectionIfMissing(pedidoEstadoHistorialCollection, pedidoEstadoHistorial);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a PedidoEstadoHistorial to an array that doesn't contain it", () => {
        const pedidoEstadoHistorial: IPedidoEstadoHistorial = sampleWithRequiredData;
        const pedidoEstadoHistorialCollection: IPedidoEstadoHistorial[] = [sampleWithPartialData];
        expectedResult = service.addPedidoEstadoHistorialToCollectionIfMissing(pedidoEstadoHistorialCollection, pedidoEstadoHistorial);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(pedidoEstadoHistorial);
      });

      it('should add only unique PedidoEstadoHistorial to an array', () => {
        const pedidoEstadoHistorialArray: IPedidoEstadoHistorial[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const pedidoEstadoHistorialCollection: IPedidoEstadoHistorial[] = [sampleWithRequiredData];
        expectedResult = service.addPedidoEstadoHistorialToCollectionIfMissing(
          pedidoEstadoHistorialCollection,
          ...pedidoEstadoHistorialArray,
        );
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const pedidoEstadoHistorial: IPedidoEstadoHistorial = sampleWithRequiredData;
        const pedidoEstadoHistorial2: IPedidoEstadoHistorial = sampleWithPartialData;
        expectedResult = service.addPedidoEstadoHistorialToCollectionIfMissing([], pedidoEstadoHistorial, pedidoEstadoHistorial2);
        expect(expectedResult).toEqual([pedidoEstadoHistorial, pedidoEstadoHistorial2]);
      });

      it('should accept null and undefined values', () => {
        const pedidoEstadoHistorial: IPedidoEstadoHistorial = sampleWithRequiredData;
        expectedResult = service.addPedidoEstadoHistorialToCollectionIfMissing([], null, pedidoEstadoHistorial, undefined);
        expect(expectedResult).toEqual([pedidoEstadoHistorial]);
      });

      it('should return initial array if no PedidoEstadoHistorial is added', () => {
        const pedidoEstadoHistorialCollection: IPedidoEstadoHistorial[] = [sampleWithRequiredData];
        expectedResult = service.addPedidoEstadoHistorialToCollectionIfMissing(pedidoEstadoHistorialCollection, undefined, null);
        expect(expectedResult).toEqual(pedidoEstadoHistorialCollection);
      });
    });

    describe('comparePedidoEstadoHistorial', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.comparePedidoEstadoHistorial(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 6110 };
        const entity2 = null;

        const compareResult1 = service.comparePedidoEstadoHistorial(entity1, entity2);
        const compareResult2 = service.comparePedidoEstadoHistorial(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 6110 };
        const entity2 = { id: 1288 };

        const compareResult1 = service.comparePedidoEstadoHistorial(entity1, entity2);
        const compareResult2 = service.comparePedidoEstadoHistorial(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 6110 };
        const entity2 = { id: 6110 };

        const compareResult1 = service.comparePedidoEstadoHistorial(entity1, entity2);
        const compareResult2 = service.comparePedidoEstadoHistorial(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
