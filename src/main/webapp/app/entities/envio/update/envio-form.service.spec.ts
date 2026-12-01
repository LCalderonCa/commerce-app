import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../envio.test-samples';

import { EnvioFormService } from './envio-form.service';

describe('Envio Form Service', () => {
  let service: EnvioFormService;

  beforeEach(() => {
    service = TestBed.inject(EnvioFormService);
  });

  describe('Service methods', () => {
    describe('createEnvioFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createEnvioFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            courier: expect.any(Object),
            tracking: expect.any(Object),
            estado: expect.any(Object),
            direccionEntrega: expect.any(Object),
            ubigeoEntrega: expect.any(Object),
            referenciaEntrega: expect.any(Object),
            nombreReceptor: expect.any(Object),
            telefonoReceptor: expect.any(Object),
            fechaEstimada: expect.any(Object),
            fechaEntrega: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            pedido: expect.any(Object),
            direccion: expect.any(Object),
          }),
        );
      });

      it('passing IEnvio should create a new form with FormGroup', () => {
        const formGroup = service.createEnvioFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            courier: expect.any(Object),
            tracking: expect.any(Object),
            estado: expect.any(Object),
            direccionEntrega: expect.any(Object),
            ubigeoEntrega: expect.any(Object),
            referenciaEntrega: expect.any(Object),
            nombreReceptor: expect.any(Object),
            telefonoReceptor: expect.any(Object),
            fechaEstimada: expect.any(Object),
            fechaEntrega: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            pedido: expect.any(Object),
            direccion: expect.any(Object),
          }),
        );
      });
    });

    describe('getEnvio', () => {
      it('should return NewEnvio for default Envio initial value', () => {
        const formGroup = service.createEnvioFormGroup(sampleWithNewData);

        const envio = service.getEnvio(formGroup);

        expect(envio).toMatchObject(sampleWithNewData);
      });

      it('should return NewEnvio for empty Envio initial value', () => {
        const formGroup = service.createEnvioFormGroup();

        const envio = service.getEnvio(formGroup);

        expect(envio).toMatchObject({});
      });

      it('should return IEnvio', () => {
        const formGroup = service.createEnvioFormGroup(sampleWithRequiredData);

        const envio = service.getEnvio(formGroup);

        expect(envio).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IEnvio should not enable id FormControl', () => {
        const formGroup = service.createEnvioFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewEnvio should disable id FormControl', () => {
        const formGroup = service.createEnvioFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
