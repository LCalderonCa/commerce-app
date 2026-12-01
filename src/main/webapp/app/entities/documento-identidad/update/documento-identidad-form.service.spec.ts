import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../documento-identidad.test-samples';

import { DocumentoIdentidadFormService } from './documento-identidad-form.service';

describe('DocumentoIdentidad Form Service', () => {
  let service: DocumentoIdentidadFormService;

  beforeEach(() => {
    service = TestBed.inject(DocumentoIdentidadFormService);
  });

  describe('Service methods', () => {
    describe('createDocumentoIdentidadFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createDocumentoIdentidadFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            tipoDocumento: expect.any(Object),
            numero: expect.any(Object),
            fechaVencimiento: expect.any(Object),
            principal: expect.any(Object),
            vigente: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            persona: expect.any(Object),
          }),
        );
      });

      it('passing IDocumentoIdentidad should create a new form with FormGroup', () => {
        const formGroup = service.createDocumentoIdentidadFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            tipoDocumento: expect.any(Object),
            numero: expect.any(Object),
            fechaVencimiento: expect.any(Object),
            principal: expect.any(Object),
            vigente: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
            persona: expect.any(Object),
          }),
        );
      });
    });

    describe('getDocumentoIdentidad', () => {
      it('should return NewDocumentoIdentidad for default DocumentoIdentidad initial value', () => {
        const formGroup = service.createDocumentoIdentidadFormGroup(sampleWithNewData);

        const documentoIdentidad = service.getDocumentoIdentidad(formGroup);

        expect(documentoIdentidad).toMatchObject(sampleWithNewData);
      });

      it('should return NewDocumentoIdentidad for empty DocumentoIdentidad initial value', () => {
        const formGroup = service.createDocumentoIdentidadFormGroup();

        const documentoIdentidad = service.getDocumentoIdentidad(formGroup);

        expect(documentoIdentidad).toMatchObject({});
      });

      it('should return IDocumentoIdentidad', () => {
        const formGroup = service.createDocumentoIdentidadFormGroup(sampleWithRequiredData);

        const documentoIdentidad = service.getDocumentoIdentidad(formGroup);

        expect(documentoIdentidad).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IDocumentoIdentidad should not enable id FormControl', () => {
        const formGroup = service.createDocumentoIdentidadFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewDocumentoIdentidad should disable id FormControl', () => {
        const formGroup = service.createDocumentoIdentidadFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
