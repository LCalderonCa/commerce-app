import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../resena.test-samples';

import { ResenaFormService } from './resena-form.service';

describe('Resena Form Service', () => {
  let service: ResenaFormService;

  beforeEach(() => {
    service = TestBed.inject(ResenaFormService);
  });

  describe('Service methods', () => {
    describe('createResenaFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createResenaFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            calificacion: expect.any(Object),
            comentario: expect.any(Object),
            compraVerificada: expect.any(Object),
            aprobada: expect.any(Object),
            fecha: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            cliente: expect.any(Object),
            producto: expect.any(Object),
          }),
        );
      });

      it('passing IResena should create a new form with FormGroup', () => {
        const formGroup = service.createResenaFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            calificacion: expect.any(Object),
            comentario: expect.any(Object),
            compraVerificada: expect.any(Object),
            aprobada: expect.any(Object),
            fecha: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            cliente: expect.any(Object),
            producto: expect.any(Object),
          }),
        );
      });
    });

    describe('getResena', () => {
      it('should return NewResena for default Resena initial value', () => {
        const formGroup = service.createResenaFormGroup(sampleWithNewData);

        const resena = service.getResena(formGroup);

        expect(resena).toMatchObject(sampleWithNewData);
      });

      it('should return NewResena for empty Resena initial value', () => {
        const formGroup = service.createResenaFormGroup();

        const resena = service.getResena(formGroup);

        expect(resena).toMatchObject({});
      });

      it('should return IResena', () => {
        const formGroup = service.createResenaFormGroup(sampleWithRequiredData);

        const resena = service.getResena(formGroup);

        expect(resena).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IResena should not enable id FormControl', () => {
        const formGroup = service.createResenaFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewResena should disable id FormControl', () => {
        const formGroup = service.createResenaFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
