import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IPersona } from 'app/entities/persona/persona.model';
import { PersonaService } from 'app/entities/persona/service/persona.service';
import { IDocumentoIdentidad } from '../documento-identidad.model';
import { DocumentoIdentidadService } from '../service/documento-identidad.service';

import { DocumentoIdentidadFormService } from './documento-identidad-form.service';
import { DocumentoIdentidadUpdate } from './documento-identidad-update';

describe('DocumentoIdentidad Management Update Component', () => {
  let comp: DocumentoIdentidadUpdate;
  let fixture: ComponentFixture<DocumentoIdentidadUpdate>;
  let activatedRoute: ActivatedRoute;
  let documentoIdentidadFormService: DocumentoIdentidadFormService;
  let documentoIdentidadService: DocumentoIdentidadService;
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

    fixture = TestBed.createComponent(DocumentoIdentidadUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    documentoIdentidadFormService = TestBed.inject(DocumentoIdentidadFormService);
    documentoIdentidadService = TestBed.inject(DocumentoIdentidadService);
    personaService = TestBed.inject(PersonaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Persona query and add missing value', () => {
      const documentoIdentidad: IDocumentoIdentidad = { id: 18991 };
      const persona: IPersona = { id: 7855 };
      documentoIdentidad.persona = persona;

      const personaCollection: IPersona[] = [{ id: 7855 }];
      vi.spyOn(personaService, 'query').mockReturnValue(of(new HttpResponse({ body: personaCollection })));
      const additionalPersonas = [persona];
      const expectedCollection: IPersona[] = [...additionalPersonas, ...personaCollection];
      vi.spyOn(personaService, 'addPersonaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ documentoIdentidad });
      comp.ngOnInit();

      expect(personaService.query).toHaveBeenCalled();
      expect(personaService.addPersonaToCollectionIfMissing).toHaveBeenCalledWith(
        personaCollection,
        ...additionalPersonas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.personasSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const documentoIdentidad: IDocumentoIdentidad = { id: 18991 };
      const persona: IPersona = { id: 7855 };
      documentoIdentidad.persona = persona;

      activatedRoute.data = of({ documentoIdentidad });
      comp.ngOnInit();

      expect(comp.personasSharedCollection()).toContainEqual(persona);
      expect(comp.documentoIdentidad).toEqual(documentoIdentidad);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IDocumentoIdentidad>();
      const documentoIdentidad = { id: 19577 };
      vi.spyOn(documentoIdentidadFormService, 'getDocumentoIdentidad').mockReturnValue(documentoIdentidad);
      vi.spyOn(documentoIdentidadService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ documentoIdentidad });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(documentoIdentidad);
      saveSubject.complete();

      // THEN
      expect(documentoIdentidadFormService.getDocumentoIdentidad).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(documentoIdentidadService.update).toHaveBeenCalledWith(expect.objectContaining(documentoIdentidad));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IDocumentoIdentidad>();
      const documentoIdentidad = { id: 19577 };
      vi.spyOn(documentoIdentidadFormService, 'getDocumentoIdentidad').mockReturnValue({ id: null });
      vi.spyOn(documentoIdentidadService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ documentoIdentidad: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(documentoIdentidad);
      saveSubject.complete();

      // THEN
      expect(documentoIdentidadFormService.getDocumentoIdentidad).toHaveBeenCalled();
      expect(documentoIdentidadService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IDocumentoIdentidad>();
      const documentoIdentidad = { id: 19577 };
      vi.spyOn(documentoIdentidadService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ documentoIdentidad });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(documentoIdentidadService.update).toHaveBeenCalled();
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
