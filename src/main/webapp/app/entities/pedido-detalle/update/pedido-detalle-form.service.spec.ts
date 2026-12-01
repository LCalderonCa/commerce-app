import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../pedido-detalle.test-samples';

import { PedidoDetalleFormService } from './pedido-detalle-form.service';

describe('PedidoDetalle Form Service', () => {
  let service: PedidoDetalleFormService;

  beforeEach(() => {
    service = TestBed.inject(PedidoDetalleFormService);
  });

  describe('Service methods', () => {
    describe('createPedidoDetalleFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createPedidoDetalleFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            skuProducto: expect.any(Object),
            nombreProducto: expect.any(Object),
            cantidad: expect.any(Object),
            tipoPrecio: expect.any(Object),
            precioUnitario: expect.any(Object),
            descuento: expect.any(Object),
            subtotal: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            producto: expect.any(Object),
            pedido: expect.any(Object),
          }),
        );
      });

      it('passing IPedidoDetalle should create a new form with FormGroup', () => {
        const formGroup = service.createPedidoDetalleFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            skuProducto: expect.any(Object),
            nombreProducto: expect.any(Object),
            cantidad: expect.any(Object),
            tipoPrecio: expect.any(Object),
            precioUnitario: expect.any(Object),
            descuento: expect.any(Object),
            subtotal: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            producto: expect.any(Object),
            pedido: expect.any(Object),
          }),
        );
      });
    });

    describe('getPedidoDetalle', () => {
      it('should return NewPedidoDetalle for default PedidoDetalle initial value', () => {
        const formGroup = service.createPedidoDetalleFormGroup(sampleWithNewData);

        const pedidoDetalle = service.getPedidoDetalle(formGroup);

        expect(pedidoDetalle).toMatchObject(sampleWithNewData);
      });

      it('should return NewPedidoDetalle for empty PedidoDetalle initial value', () => {
        const formGroup = service.createPedidoDetalleFormGroup();

        const pedidoDetalle = service.getPedidoDetalle(formGroup);

        expect(pedidoDetalle).toMatchObject({});
      });

      it('should return IPedidoDetalle', () => {
        const formGroup = service.createPedidoDetalleFormGroup(sampleWithRequiredData);

        const pedidoDetalle = service.getPedidoDetalle(formGroup);

        expect(pedidoDetalle).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IPedidoDetalle should not enable id FormControl', () => {
        const formGroup = service.createPedidoDetalleFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewPedidoDetalle should disable id FormControl', () => {
        const formGroup = service.createPedidoDetalleFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
