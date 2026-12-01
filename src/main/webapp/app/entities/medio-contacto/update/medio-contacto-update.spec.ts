import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IPersona } from 'app/entities/persona/persona.model';
import { PersonaService } from 'app/entities/persona/service/persona.service';
import { IMedioContacto } from '../medio-contacto.model';
import { MedioContactoService } from '../service/medio-contacto.service';

import { MedioContactoFormService } from './medio-contacto-form.service';
import { MedioContactoUpdate } from './medio-contacto-update';

describe('MedioContacto Management Update Component', () => {
  let comp: MedioContactoUpdate;
  let fixture: ComponentFixture<MedioContactoUpdate>;
  let activatedRoute: ActivatedRoute;
  let medioContactoFormService: MedioContactoFormService;
  let medioContactoService: MedioContactoService;
  let personaService: PersonaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    });

    fixture = TestBed.createComponent(MedioContactoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    medioContactoFormService = TestBed.inject(MedioContactoFormService);
    medioContactoService = TestBed.inject(MedioContactoService);
    personaService = TestBed.inject(PersonaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Persona query and add missing value', () => {
      const medioContacto: IMedioContacto = { id: 8628 };
      const persona: IPersona = { id: 7855 };
      medioContacto.persona = persona;

      const personaCollection: IPersona[] = [{ id: 7855 }];
      vi.spyOn(personaService, 'query').mockReturnValue(of(new HttpResponse({ body: personaCollection })));
      const additionalPersonas = [persona];
      const expectedCollection: IPersona[] = [...additionalPersonas, ...personaCollection];
      vi.spyOn(personaService, 'addPersonaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ medioContacto });
      comp.ngOnInit();

      expect(personaService.query).toHaveBeenCalled();
      expect(personaService.addPersonaToCollectionIfMissing).toHaveBeenCalledWith(
        personaCollection,
        ...additionalPersonas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.personasSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const medioContacto: IMedioContacto = { id: 8628 };
      const persona: IPersona = { id: 7855 };
      medioContacto.persona = persona;

      activatedRoute.data = of({ medioContacto });
      comp.ngOnInit();

      expect(comp.personasSharedCollection()).toContainEqual(persona);
      expect(comp.medioContacto).toEqual(medioContacto);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IMedioContacto>();
      const medioContacto = { id: 25832 };
      vi.spyOn(medioContactoFormService, 'getMedioContacto').mockReturnValue(medioContacto);
      vi.spyOn(medioContactoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ medioContacto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(medioContacto);
      saveSubject.complete();

      // THEN
      expect(medioContactoFormService.getMedioContacto).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(medioContactoService.update).toHaveBeenCalledWith(expect.objectContaining(medioContacto));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IMedioContacto>();
      const medioContacto = { id: 25832 };
      vi.spyOn(medioContactoFormService, 'getMedioContacto').mockReturnValue({ id: null });
      vi.spyOn(medioContactoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ medioContacto: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(medioContacto);
      saveSubject.complete();

      // THEN
      expect(medioContactoFormService.getMedioContacto).toHaveBeenCalled();
      expect(medioContactoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IMedioContacto>();
      const medioContacto = { id: 25832 };
      vi.spyOn(medioContactoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ medioContacto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(medioContactoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('comparePersona', () => {
      it('should forward to personaService', () => {
        const entity = { id: 7855 };
        const entity2 = { id: 12253 };
        vi.spyOn(personaService, 'comparePersona');
        comp.comparePersona(entity, entity2);
        expect(personaService.comparePersona).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
