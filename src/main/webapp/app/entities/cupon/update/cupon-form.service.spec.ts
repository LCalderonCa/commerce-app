import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../cupon.test-samples';

import { CuponFormService } from './cupon-form.service';

describe('Cupon Form Service', () => {
  let service: CuponFormService;

  beforeEach(() => {
    service = TestBed.inject(CuponFormService);
  });

  describe('Service methods', () => {
    describe('createCuponFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createCuponFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            codigo: expect.any(Object),
            descripcion: expect.any(Object),
            tipoDescuento: expect.any(Object),
            valor: expect.any(Object),
            montoMinimo: expect.any(Object),
            fechaInicio: expect.any(Object),
            fechaFin: expect.any(Object),
            usosMaximos: expect.any(Object),
            usosPorCliente: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
          }),
        );
      });

      it('passing ICupon should create a new form with FormGroup', () => {
        const formGroup = service.createCuponFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            codigo: expect.any(Object),
            descripcion: expect.any(Object),
            tipoDescuento: expect.any(Object),
            valor: expect.any(Object),
            montoMinimo: expect.any(Object),
            fechaInicio: expect.any(Object),
            fechaFin: expect.any(Object),
            usosMaximos: expect.any(Object),
            usosPorCliente: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
          }),
        );
      });
    });

    describe('getCupon', () => {
      it('should return NewCupon for default Cupon initial value', () => {
        const formGroup = service.createCuponFormGroup(sampleWithNewData);

        const cupon = service.getCupon(formGroup);

        expect(cupon).toMatchObject(sampleWithNewData);
      });

      it('should return NewCupon for empty Cupon initial value', () => {
        const formGroup = service.createCuponFormGroup();

        const cupon = service.getCupon(formGroup);

        expect(cupon).toMatchObject({});
      });

      it('should return ICupon', () => {
        const formGroup = service.createCuponFormGroup(sampleWithRequiredData);

        const cupon = service.getCupon(formGroup);

        expect(cupon).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ICupon should not enable id FormControl', () => {
        const formGroup = service.createCuponFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewCupon should disable id FormControl', () => {
        const formGroup = service.createCuponFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
