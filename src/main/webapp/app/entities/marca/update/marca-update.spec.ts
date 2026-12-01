import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IMarca } from '../marca.model';
import { MarcaService } from '../service/marca.service';

import { MarcaFormService } from './marca-form.service';
import { MarcaUpdate } from './marca-update';

describe('Marca Management Update Component', () => {
  let comp: MarcaUpdate;
  let fixture: ComponentFixture<MarcaUpdate>;
  let activatedRoute: ActivatedRoute;
  let marcaFormService: MarcaFormService;
  let marcaService: MarcaService;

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

    fixture = TestBed.createComponent(MarcaUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    marcaFormService = TestBed.inject(MarcaFormService);
    marcaService = TestBed.inject(MarcaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const marca: IMarca = { id: 13647 };

      activatedRoute.data = of({ marca });
      comp.ngOnInit();

      expect(comp.marca).toEqual(marca);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IMarca>();
      const marca = { id: 9264 };
      vi.spyOn(marcaFormService, 'getMarca').mockReturnValue(marca);
      vi.spyOn(marcaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ marca });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(marca);
      saveSubject.complete();

      // THEN
      expect(marcaFormService.getMarca).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(marcaService.update).toHaveBeenCalledWith(expect.objectContaining(marca));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IMarca>();
      const marca = { id: 9264 };
      vi.spyOn(marcaFormService, 'getMarca').mockReturnValue({ id: null });
      vi.spyOn(marcaService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ marca: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(marca);
      saveSubject.complete();

      // THEN
      expect(marcaFormService.getMarca).toHaveBeenCalled();
      expect(marcaService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IMarca>();
      const marca = { id: 9264 };
      vi.spyOn(marcaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ marca });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(marcaService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
