import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../pedido.test-samples';

import { PedidoFormService } from './pedido-form.service';

describe('Pedido Form Service', () => {
  let service: PedidoFormService;

  beforeEach(() => {
    service = TestBed.inject(PedidoFormService);
  });

  describe('Service methods', () => {
    describe('createPedidoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createPedidoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nroPedido: expect.any(Object),
            tipoEntrega: expect.any(Object),
            tipoComprobante: expect.any(Object),
            estado: expect.any(Object),
            moneda: expect.any(Object),
            subtotal: expect.any(Object),
            descuento: expect.any(Object),
            costoEnvio: expect.any(Object),
            igv: expect.any(Object),
            total: expect.any(Object),
            fechaPedido: expect.any(Object),
            fechaExpiracion: expect.any(Object),
            observaciones: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            cupon: expect.any(Object),
            tiendaRecojo: expect.any(Object),
            atendidoPor: expect.any(Object),
            cliente: expect.any(Object),
          }),
        );
      });

      it('passing IPedido should create a new form with FormGroup', () => {
        const formGroup = service.createPedidoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nroPedido: expect.any(Object),
            tipoEntrega: expect.any(Object),
            tipoComprobante: expect.any(Object),
            estado: expect.any(Object),
            moneda: expect.any(Object),
            subtotal: expect.any(Object),
            descuento: expect.any(Object),
            costoEnvio: expect.any(Object),
            igv: expect.any(Object),
            total: expect.any(Object),
            fechaPedido: expect.any(Object),
            fechaExpiracion: expect.any(Object),
            observaciones: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            cupon: expect.any(Object),
            tiendaRecojo: expect.any(Object),
            atendidoPor: expect.any(Object),
            cliente: expect.any(Object),
          }),
        );
      });
    });

    describe('getPedido', () => {
      it('should return NewPedido for default Pedido initial value', () => {
        const formGroup = service.createPedidoFormGroup(sampleWithNewData);

        const pedido = service.getPedido(formGroup);

        expect(pedido).toMatchObject(sampleWithNewData);
      });

      it('should return NewPedido for empty Pedido initial value', () => {
        const formGroup = service.createPedidoFormGroup();

        const pedido = service.getPedido(formGroup);

        expect(pedido).toMatchObject({});
      });

      it('should return IPedido', () => {
        const formGroup = service.createPedidoFormGroup(sampleWithRequiredData);

        const pedido = service.getPedido(formGroup);

        expect(pedido).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IPedido should not enable id FormControl', () => {
        const formGroup = service.createPedidoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewPedido should disable id FormControl', () => {
        const formGroup = service.createPedidoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
