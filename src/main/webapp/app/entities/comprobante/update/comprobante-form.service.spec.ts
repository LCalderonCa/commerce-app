import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../comprobante.test-samples';

import { ComprobanteFormService } from './comprobante-form.service';

describe('Comprobante Form Service', () => {
  let service: ComprobanteFormService;

  beforeEach(() => {
    service = TestBed.inject(ComprobanteFormService);
  });

  describe('Service methods', () => {
    describe('createComprobanteFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createComprobanteFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            tipo: expect.any(Object),
            serie: expect.any(Object),
            numero: expect.any(Object),
            fechaEmision: expect.any(Object),
            receptorTipoDocumento: expect.any(Object),
            receptorNroDocumento: expect.any(Object),
            receptorNombre: expect.any(Object),
            receptorDireccion: expect.any(Object),
            moneda: expect.any(Object),
            opGravada: expect.any(Object),
            igv: expect.any(Object),
            total: expect.any(Object),
            estadoSunat: expect.any(Object),
            xmlUrl: expect.any(Object),
            pdfUrl: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            comprobanteReferencia: expect.any(Object),
            pedido: expect.any(Object),
          }),
        );
      });

      it('passing IComprobante should create a new form with FormGroup', () => {
        const formGroup = service.createComprobanteFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            tipo: expect.any(Object),
            serie: expect.any(Object),
            numero: expect.any(Object),
            fechaEmision: expect.any(Object),
            receptorTipoDocumento: expect.any(Object),
            receptorNroDocumento: expect.any(Object),
            receptorNombre: expect.any(Object),
            receptorDireccion: expect.any(Object),
            moneda: expect.any(Object),
            opGravada: expect.any(Object),
            igv: expect.any(Object),
            total: expect.any(Object),
            estadoSunat: expect.any(Object),
            xmlUrl: expect.any(Object),
            pdfUrl: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            comprobanteReferencia: expect.any(Object),
            pedido: expect.any(Object),
          }),
        );
      });
    });

    describe('getComprobante', () => {
      it('should return NewComprobante for default Comprobante initial value', () => {
        const formGroup = service.createComprobanteFormGroup(sampleWithNewData);

        const comprobante = service.getComprobante(formGroup);

        expect(comprobante).toMatchObject(sampleWithNewData);
      });

      it('should return NewComprobante for empty Comprobante initial value', () => {
        const formGroup = service.createComprobanteFormGroup();

        const comprobante = service.getComprobante(formGroup);

        expect(comprobante).toMatchObject({});
      });

      it('should return IComprobante', () => {
        const formGroup = service.createComprobanteFormGroup(sampleWithRequiredData);

        const comprobante = service.getComprobante(formGroup);

        expect(comprobante).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IComprobante should not enable id FormControl', () => {
        const formGroup = service.createComprobanteFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewComprobante should disable id FormControl', () => {
        const formGroup = service.createComprobanteFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
