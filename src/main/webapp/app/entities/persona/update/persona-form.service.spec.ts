import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../persona.test-samples';

import { PersonaFormService } from './persona-form.service';

describe('Persona Form Service', () => {
  let service: PersonaFormService;

  beforeEach(() => {
    service = TestBed.inject(PersonaFormService);
  });

  describe('Service methods', () => {
    describe('createPersonaFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createPersonaFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nombres: expect.any(Object),
            apellidos: expect.any(Object),
            fechaNacimiento: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
          }),
        );
      });

      it('passing IPersona should create a new form with FormGroup', () => {
        const formGroup = service.createPersonaFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            nombres: expect.any(Object),
            apellidos: expect.any(Object),
            fechaNacimiento: expect.any(Object),
            createdBy: expect.any(Object),
            createdDate: expect.any(Object),
            lastModifiedBy: expect.any(Object),
            lastModifiedDate: expect.any(Object),
          }),
        );
      });
    });

    describe('getPersona', () => {
      it('should return NewPersona for default Persona initial value', () => {
        const formGroup = service.createPersonaFormGroup(sampleWithNewData);

        const persona = service.getPersona(formGroup);

        expect(persona).toMatchObject(sampleWithNewData);
      });

      it('should return NewPersona for empty Persona initial value', () => {
        const formGroup = service.createPersonaFormGroup();

        const persona = service.getPersona(formGroup);

        expect(persona).toMatchObject({});
      });

      it('should return IPersona', () => {
        const formGroup = service.createPersonaFormGroup(sampleWithRequiredData);

        const persona = service.getPersona(formGroup);

        expect(persona).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IPersona should not enable id FormControl', () => {
        const formGroup = service.createPersonaFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewPersona should disable id FormControl', () => {
        const formGroup = service.createPersonaFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
