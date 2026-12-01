import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../ubigeo.test-samples';

import { UbigeoFormService } from './ubigeo-form.service';

describe('Ubigeo Form Service', () => {
  let service: UbigeoFormService;

  beforeEach(() => {
    service = TestBed.inject(UbigeoFormService);
  });

  describe('Service methods', () => {
    describe('createUbigeoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createUbigeoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            codigo: expect.any(Object),
            departamento: expect.any(Object),
            provincia: expect.any(Object),
            distrito: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
          }),
        );
      });

      it('passing IUbigeo should create a new form with FormGroup', () => {
        const formGroup = service.createUbigeoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            codigo: expect.any(Object),
            departamento: expect.any(Object),
            provincia: expect.any(Object),
            distrito: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
          }),
        );
      });
    });

    describe('getUbigeo', () => {
      it('should return NewUbigeo for default Ubigeo initial value', () => {
        const formGroup = service.createUbigeoFormGroup(sampleWithNewData);

        const ubigeo = service.getUbigeo(formGroup);

        expect(ubigeo).toMatchObject(sampleWithNewData);
      });

      it('should return NewUbigeo for empty Ubigeo initial value', () => {
        const formGroup = service.createUbigeoFormGroup();

        const ubigeo = service.getUbigeo(formGroup);

        expect(ubigeo).toMatchObject({});
      });

      it('should return IUbigeo', () => {
        const formGroup = service.createUbigeoFormGroup(sampleWithRequiredData);

        const ubigeo = service.getUbigeo(formGroup);

        expect(ubigeo).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IUbigeo should not enable id FormControl', () => {
        const formGroup = service.createUbigeoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewUbigeo should disable id FormControl', () => {
        const formGroup = service.createUbigeoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
