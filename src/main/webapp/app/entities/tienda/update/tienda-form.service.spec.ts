import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../tienda.test-samples';

import { TiendaFormService } from './tienda-form.service';

describe('Tienda Form Service', () => {
  let service: TiendaFormService;

  beforeEach(() => {
    service = TestBed.inject(TiendaFormService);
  });

  describe('Service methods', () => {
    describe('createTiendaFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createTiendaFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nombre: expect.any(Object),
            direccion: expect.any(Object),
            telefono: expect.any(Object),
            permiteRecojo: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            ubigeo: expect.any(Object),
          }),
        );
      });

      it('passing ITienda should create a new form with FormGroup', () => {
        const formGroup = service.createTiendaFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nombre: expect.any(Object),
            direccion: expect.any(Object),
            telefono: expect.any(Object),
            permiteRecojo: expect.any(Object),
            activo: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            ubigeo: expect.any(Object),
          }),
        );
      });
    });

    describe('getTienda', () => {
      it('should return NewTienda for default Tienda initial value', () => {
        const formGroup = service.createTiendaFormGroup(sampleWithNewData);

        const tienda = service.getTienda(formGroup);

        expect(tienda).toMatchObject(sampleWithNewData);
      });

      it('should return NewTienda for empty Tienda initial value', () => {
        const formGroup = service.createTiendaFormGroup();

        const tienda = service.getTienda(formGroup);

        expect(tienda).toMatchObject({});
      });

      it('should return ITienda', () => {
        const formGroup = service.createTiendaFormGroup(sampleWithRequiredData);

        const tienda = service.getTienda(formGroup);

        expect(tienda).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ITienda should not enable id FormControl', () => {
        const formGroup = service.createTiendaFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewTienda should disable id FormControl', () => {
        const formGroup = service.createTiendaFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
