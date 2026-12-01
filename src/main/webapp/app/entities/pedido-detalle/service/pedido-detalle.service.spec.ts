import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IPedidoDetalle } from '../pedido-detalle.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../pedido-detalle.test-samples';

import { PedidoDetalleService, RestPedidoDetalle } from './pedido-detalle.service';

const requireRestSample: RestPedidoDetalle = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
  lastModifiedDate: sampleWithRequiredData.lastModifiedDate?.toJSON(),
};

describe('PedidoDetalle Service', () => {
  let service: PedidoDetalleService;
  let httpMock: HttpTestingController;
  let expectedResult: IPedidoDetalle | IPedidoDetalle[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(PedidoDetalleService);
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

    it('should create a PedidoDetalle', () => {
      const pedidoDetalle = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(pedidoDetalle).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a PedidoDetalle', () => {
      const pedidoDetalle = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(pedidoDetalle).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a PedidoDetalle', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of PedidoDetalle', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a PedidoDetalle', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests).toHaveLength(1);
    });

    describe('addPedidoDetalleToCollectionIfMissing', () => {
      it('should add a PedidoDetalle to an empty array', () => {
        const pedidoDetalle: IPedidoDetalle = sampleWithRequiredData;
        expectedResult = service.addPedidoDetalleToCollectionIfMissing([], pedidoDetalle);
        expect(expectedResult).toEqual([pedidoDetalle]);
      });

      it('should not add a PedidoDetalle to an array that contains it', () => {
        const pedidoDetalle: IPedidoDetalle = sampleWithRequiredData;
        const pedidoDetalleCollection: IPedidoDetalle[] = [
          {
            ...pedidoDetalle,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addPedidoDetalleToCollectionIfMissing(pedidoDetalleCollection, pedidoDetalle);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a PedidoDetalle to an array that doesn't contain it", () => {
        const pedidoDetalle: IPedidoDetalle = sampleWithRequiredData;
        const pedidoDetalleCollection: IPedidoDetalle[] = [sampleWithPartialData];
        expectedResult = service.addPedidoDetalleToCollectionIfMissing(pedidoDetalleCollection, pedidoDetalle);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(pedidoDetalle);
      });

      it('should add only unique PedidoDetalle to an array', () => {
        const pedidoDetalleArray: IPedidoDetalle[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const pedidoDetalleCollection: IPedidoDetalle[] = [sampleWithRequiredData];
        expectedResult = service.addPedidoDetalleToCollectionIfMissing(pedidoDetalleCollection, ...pedidoDetalleArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const pedidoDetalle: IPedidoDetalle = sampleWithRequiredData;
        const pedidoDetalle2: IPedidoDetalle = sampleWithPartialData;
        expectedResult = service.addPedidoDetalleToCollectionIfMissing([], pedidoDetalle, pedidoDetalle2);
        expect(expectedResult).toEqual([pedidoDetalle, pedidoDetalle2]);
      });

      it('should accept null and undefined values', () => {
        const pedidoDetalle: IPedidoDetalle = sampleWithRequiredData;
        expectedResult = service.addPedidoDetalleToCollectionIfMissing([], null, pedidoDetalle, undefined);
        expect(expectedResult).toEqual([pedidoDetalle]);
      });

      it('should return initial array if no PedidoDetalle is added', () => {
        const pedidoDetalleCollection: IPedidoDetalle[] = [sampleWithRequiredData];
        expectedResult = service.addPedidoDetalleToCollectionIfMissing(pedidoDetalleCollection, undefined, null);
        expect(expectedResult).toEqual(pedidoDetalleCollection);
      });
    });

    describe('comparePedidoDetalle', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.comparePedidoDetalle(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 17906 };
        const entity2 = null;

        const compareResult1 = service.comparePedidoDetalle(entity1, entity2);
        const compareResult2 = service.comparePedidoDetalle(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 17906 };
        const entity2 = { id: 6361 };

        const compareResult1 = service.comparePedidoDetalle(entity1, entity2);
        const compareResult2 = service.comparePedidoDetalle(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return true if primaryKey matches', () => {
        const entity1 = { id: 17906 };
        const entity2 = { id: 17906 };

        const compareResult1 = service.comparePedidoDetalle(entity1, entity2);
        const compareResult2 = service.comparePedidoDetalle(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
