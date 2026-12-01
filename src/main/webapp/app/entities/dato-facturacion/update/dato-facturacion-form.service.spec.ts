import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../dato-facturacion.test-samples';

import { DatoFacturacionFormService } from './dato-facturacion-form.service';

describe('DatoFacturacion Form Service', () => {
  let service: DatoFacturacionFormService;

  beforeEach(() => {
    service = TestBed.inject(DatoFacturacionFormService);
  });

  describe('Service methods', () => {
    describe('createDatoFacturacionFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createDatoFacturacionFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            ruc: expect.any(Object),
            razonSocial: expect.any(Object),
            direccionFiscal: expect.any(Object),
            predeterminado: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            cliente: expect.any(Object),
          }),
        );
      });

      it('passing IDatoFacturacion should create a new form with FormGroup', () => {
        const formGroup = service.createDatoFacturacionFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            ruc: expect.any(Object),
            razonSocial: expect.any(Object),
            direccionFiscal: expect.any(Object),
            predeterminado: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            cliente: expect.any(Object),
          }),
        );
      });
    });

    describe('getDatoFacturacion', () => {
      it('should return NewDatoFacturacion for default DatoFacturacion initial value', () => {
        const formGroup = service.createDatoFacturacionFormGroup(sampleWithNewData);

        const datoFacturacion = service.getDatoFacturacion(formGroup);

        expect(datoFacturacion).toMatchObject(sampleWithNewData);
      });

      it('should return NewDatoFacturacion for empty DatoFacturacion initial value', () => {
        const formGroup = service.createDatoFacturacionFormGroup();

        const datoFacturacion = service.getDatoFacturacion(formGroup);

        expect(datoFacturacion).toMatchObject({});
      });

      it('should return IDatoFacturacion', () => {
        const formGroup = service.createDatoFacturacionFormGroup(sampleWithRequiredData);

        const datoFacturacion = service.getDatoFacturacion(formGroup);

        expect(datoFacturacion).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IDatoFacturacion should not enable id FormControl', () => {
        const formGroup = service.createDatoFacturacionFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewDatoFacturacion should disable id FormControl', () => {
        const formGroup = service.createDatoFacturacionFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
