import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../carrito.test-samples';

import { CarritoFormService } from './carrito-form.service';

describe('Carrito Form Service', () => {
  let service: CarritoFormService;

  beforeEach(() => {
    service = TestBed.inject(CarritoFormService);
  });

  describe('Service methods', () => {
    describe('createCarritoFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createCarritoFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            cliente: expect.any(Object),
          }),
        );
      });

      it('passing ICarrito should create a new form with FormGroup', () => {
        const formGroup = service.createCarritoFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            cliente: expect.any(Object),
          }),
        );
      });
    });

    describe('getCarrito', () => {
      it('should return NewCarrito for default Carrito initial value', () => {
        const formGroup = service.createCarritoFormGroup(sampleWithNewData);

        const carrito = service.getCarrito(formGroup);

        expect(carrito).toMatchObject(sampleWithNewData);
      });

      it('should return NewCarrito for empty Carrito initial value', () => {
        const formGroup = service.createCarritoFormGroup();

        const carrito = service.getCarrito(formGroup);

        expect(carrito).toMatchObject({});
      });

      it('should return ICarrito', () => {
        const formGroup = service.createCarritoFormGroup(sampleWithRequiredData);

        const carrito = service.getCarrito(formGroup);

        expect(carrito).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ICarrito should not enable id FormControl', () => {
        const formGroup = service.createCarritoFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewCarrito should disable id FormControl', () => {
        const formGroup = service.createCarritoFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
