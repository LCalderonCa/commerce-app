import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../pedido-estado-historial.test-samples';

import { PedidoEstadoHistorialFormService } from './pedido-estado-historial-form.service';

describe('PedidoEstadoHistorial Form Service', () => {
  let service: PedidoEstadoHistorialFormService;

  beforeEach(() => {
    service = TestBed.inject(PedidoEstadoHistorialFormService);
  });

  describe('Service methods', () => {
    describe('createPedidoEstadoHistorialFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createPedidoEstadoHistorialFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            estado: expect.any(Object),
            comentario: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            pedido: expect.any(Object),
          }),
        );
      });

      it('passing IPedidoEstadoHistorial should create a new form with FormGroup', () => {
        const formGroup = service.createPedidoEstadoHistorialFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            estado: expect.any(Object),
            comentario: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            pedido: expect.any(Object),
          }),
        );
      });
    });

    describe('getPedidoEstadoHistorial', () => {
      it('should return NewPedidoEstadoHistorial for default PedidoEstadoHistorial initial value', () => {
        const formGroup = service.createPedidoEstadoHistorialFormGroup(sampleWithNewData);

        const pedidoEstadoHistorial = service.getPedidoEstadoHistorial(formGroup);

        expect(pedidoEstadoHistorial).toMatchObject(sampleWithNewData);
      });

      it('should return NewPedidoEstadoHistorial for empty PedidoEstadoHistorial initial value', () => {
        const formGroup = service.createPedidoEstadoHistorialFormGroup();

        const pedidoEstadoHistorial = service.getPedidoEstadoHistorial(formGroup);

        expect(pedidoEstadoHistorial).toMatchObject({});
      });

      it('should return IPedidoEstadoHistorial', () => {
        const formGroup = service.createPedidoEstadoHistorialFormGroup(sampleWithRequiredData);

        const pedidoEstadoHistorial = service.getPedidoEstadoHistorial(formGroup);

        expect(pedidoEstadoHistorial).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IPedidoEstadoHistorial should not enable id FormControl', () => {
        const formGroup = service.createPedidoEstadoHistorialFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewPedidoEstadoHistorial should disable id FormControl', () => {
        const formGroup = service.createPedidoEstadoHistorialFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
