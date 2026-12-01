import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../direccion.test-samples';

import { DireccionFormService } from './direccion-form.service';

describe('Direccion Form Service', () => {
  let service: DireccionFormService;

  beforeEach(() => {
    service = TestBed.inject(DireccionFormService);
  });

  describe('Service methods', () => {
    describe('createDireccionFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createDireccionFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            alias: expect.any(Object),
            direccion: expect.any(Object),
            referencia: expect.any(Object),
            nombreContacto: expect.any(Object),
            telefonoContacto: expect.any(Object),
            predeterminada: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            ubigeo: expect.any(Object),
            cliente: expect.any(Object),
          }),
        );
      });

      it('passing IDireccion should create a new form with FormGroup', () => {
        const formGroup = service.createDireccionFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            alias: expect.any(Object),
            direccion: expect.any(Object),
            referencia: expect.any(Object),
            nombreContacto: expect.any(Object),
            telefonoContacto: expect.any(Object),
            predeterminada: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            ubigeo: expect.any(Object),
            cliente: expect.any(Object),
          }),
        );
      });
    });

    describe('getDireccion', () => {
      it('should return NewDireccion for default Direccion initial value', () => {
        const formGroup = service.createDireccionFormGroup(sampleWithNewData);

        const direccion = service.getDireccion(formGroup);

        expect(direccion).toMatchObject(sampleWithNewData);
      });

      it('should return NewDireccion for empty Direccion initial value', () => {
        const formGroup = service.createDireccionFormGroup();

        const direccion = service.getDireccion(formGroup);

        expect(direccion).toMatchObject({});
      });

      it('should return IDireccion', () => {
        const formGroup = service.createDireccionFormGroup(sampleWithRequiredData);

        const direccion = service.getDireccion(formGroup);

        expect(direccion).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IDireccion should not enable id FormControl', () => {
        const formGroup = service.createDireccionFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewDireccion should disable id FormControl', () => {
        const formGroup = service.createDireccionFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
