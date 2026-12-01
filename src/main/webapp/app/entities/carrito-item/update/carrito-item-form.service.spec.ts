import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../carrito-item.test-samples';

import { CarritoItemFormService } from './carrito-item-form.service';

describe('CarritoItem Form Service', () => {
  let service: CarritoItemFormService;

  beforeEach(() => {
    service = TestBed.inject(CarritoItemFormService);
  });

  describe('Service methods', () => {
    describe('createCarritoItemFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createCarritoItemFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            cantidad: expect.any(Object),
            seleccionado: expect.any(Object),
            estado: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            producto: expect.any(Object),
            carrito: expect.any(Object),
          }),
        );
      });

      it('passing ICarritoItem should create a new form with FormGroup', () => {
        const formGroup = service.createCarritoItemFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            cantidad: expect.any(Object),
            seleccionado: expect.any(Object),
            estado: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            producto: expect.any(Object),
            carrito: expect.any(Object),
          }),
        );
      });
    });

    describe('getCarritoItem', () => {
      it('should return NewCarritoItem for default CarritoItem initial value', () => {
        const formGroup = service.createCarritoItemFormGroup(sampleWithNewData);

        const carritoItem = service.getCarritoItem(formGroup);

        expect(carritoItem).toMatchObject(sampleWithNewData);
      });

      it('should return NewCarritoItem for empty CarritoItem initial value', () => {
        const formGroup = service.createCarritoItemFormGroup();

        const carritoItem = service.getCarritoItem(formGroup);

        expect(carritoItem).toMatchObject({});
      });

      it('should return ICarritoItem', () => {
        const formGroup = service.createCarritoItemFormGroup(sampleWithRequiredData);

        const carritoItem = service.getCarritoItem(formGroup);

        expect(carritoItem).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ICarritoItem should not enable id FormControl', () => {
        const formGroup = service.createCarritoItemFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewCarritoItem should disable id FormControl', () => {
        const formGroup = service.createCarritoItemFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
