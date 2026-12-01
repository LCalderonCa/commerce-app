import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../producto-imagen.test-samples';

import { ProductoImagenFormService } from './producto-imagen-form.service';

describe('ProductoImagen Form Service', () => {
  let service: ProductoImagenFormService;

  beforeEach(() => {
    service = TestBed.inject(ProductoImagenFormService);
  });

  describe('Service methods', () => {
    describe('createProductoImagenFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createProductoImagenFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            url: expect.any(Object),
            orden: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            producto: expect.any(Object),
          }),
        );
      });

      it('passing IProductoImagen should create a new form with FormGroup', () => {
        const formGroup = service.createProductoImagenFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            url: expect.any(Object),
            orden: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            producto: expect.any(Object),
          }),
        );
      });
    });

    describe('getProductoImagen', () => {
      it('should return NewProductoImagen for default ProductoImagen initial value', () => {
        const formGroup = service.createProductoImagenFormGroup(sampleWithNewData);

        const productoImagen = service.getProductoImagen(formGroup);

        expect(productoImagen).toMatchObject(sampleWithNewData);
      });

      it('should return NewProductoImagen for empty ProductoImagen initial value', () => {
        const formGroup = service.createProductoImagenFormGroup();

        const productoImagen = service.getProductoImagen(formGroup);

        expect(productoImagen).toMatchObject({});
      });

      it('should return IProductoImagen', () => {
        const formGroup = service.createProductoImagenFormGroup(sampleWithRequiredData);

        const productoImagen = service.getProductoImagen(formGroup);

        expect(productoImagen).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IProductoImagen should not enable id FormControl', () => {
        const formGroup = service.createProductoImagenFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewProductoImagen should disable id FormControl', () => {
        const formGroup = service.createProductoImagenFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
