import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../inventario.test-samples';

import { InventarioFormService } from './inventario-form.service';

describe('Inventario Form Service', () => {
  let service: InventarioFormService;

  beforeEach(() => {
    service = TestBed.inject(InventarioFormService);
  });

  describe('Service methods', () => {
    describe('createInventarioFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createInventarioFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            stock: expect.any(Object),
            stockReservado: expect.any(Object),
            stockMinimo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            producto: expect.any(Object),
            tienda: expect.any(Object),
          }),
        );
      });

      it('passing IInventario should create a new form with FormGroup', () => {
        const formGroup = service.createInventarioFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            stock: expect.any(Object),
            stockReservado: expect.any(Object),
            stockMinimo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            producto: expect.any(Object),
            tienda: expect.any(Object),
          }),
        );
      });
    });

    describe('getInventario', () => {
      it('should return NewInventario for default Inventario initial value', () => {
        const formGroup = service.createInventarioFormGroup(sampleWithNewData);

        const inventario = service.getInventario(formGroup);

        expect(inventario).toMatchObject(sampleWithNewData);
      });

      it('should return NewInventario for empty Inventario initial value', () => {
        const formGroup = service.createInventarioFormGroup();

        const inventario = service.getInventario(formGroup);

        expect(inventario).toMatchObject({});
      });

      it('should return IInventario', () => {
        const formGroup = service.createInventarioFormGroup(sampleWithRequiredData);

        const inventario = service.getInventario(formGroup);

        expect(inventario).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IInventario should not enable id FormControl', () => {
        const formGroup = service.createInventarioFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewInventario should disable id FormControl', () => {
        const formGroup = service.createInventarioFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
