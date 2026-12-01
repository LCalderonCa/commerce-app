import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../medio-contacto.test-samples';

import { MedioContactoFormService } from './medio-contacto-form.service';

describe('MedioContacto Form Service', () => {
  let service: MedioContactoFormService;

  beforeEach(() => {
    service = TestBed.inject(MedioContactoFormService);
  });

  describe('Service methods', () => {
    describe('createMedioContactoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createMedioContactoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            tipo: expect.any(Object),
            valor: expect.any(Object),
            codigoPais: expect.any(Object),
            anexo: expect.any(Object),
            principal: expect.any(Object),
            verificado: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            persona: expect.any(Object),
          }),
        );
      });

      it('passing IMedioContacto should create a new form with FormGroup', () => {
        const formGroup = service.createMedioContactoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            tipo: expect.any(Object),
            valor: expect.any(Object),
            codigoPais: expect.any(Object),
            anexo: expect.any(Object),
            principal: expect.any(Object),
            verificado: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            persona: expect.any(Object),
          }),
        );
      });
    });

    describe('getMedioContacto', () => {
      it('should return NewMedioContacto for default MedioContacto initial value', () => {
        const formGroup = service.createMedioContactoFormGroup(sampleWithNewData);

        const medioContacto = service.getMedioContacto(formGroup);

        expect(medioContacto).toMatchObject(sampleWithNewData);
      });

      it('should return NewMedioContacto for empty MedioContacto initial value', () => {
        const formGroup = service.createMedioContactoFormGroup();

        const medioContacto = service.getMedioContacto(formGroup);

        expect(medioContacto).toMatchObject({});
      });

      it('should return IMedioContacto', () => {
        const formGroup = service.createMedioContactoFormGroup(sampleWithRequiredData);

        const medioContacto = service.getMedioContacto(formGroup);

        expect(medioContacto).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IMedioContacto should not enable id FormControl', () => {
        const formGroup = service.createMedioContactoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewMedioContacto should disable id FormControl', () => {
        const formGroup = service.createMedioContactoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
