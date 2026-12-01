import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { UbigeoService } from '../service/ubigeo.service';
import { IUbigeo } from '../ubigeo.model';

import { UbigeoFormService } from './ubigeo-form.service';
import { UbigeoUpdate } from './ubigeo-update';

describe('Ubigeo Management Update Component', () => {
  let comp: UbigeoUpdate;
  let fixture: ComponentFixture<UbigeoUpdate>;
  let activatedRoute: ActivatedRoute;
  let ubigeoFormService: UbigeoFormService;
  let ubigeoService: UbigeoService;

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

    fixture = TestBed.createComponent(UbigeoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    ubigeoFormService = TestBed.inject(UbigeoFormService);
    ubigeoService = TestBed.inject(UbigeoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const ubigeo: IUbigeo = { id: 234 };

      activatedRoute.data = of({ ubigeo });
      comp.ngOnInit();

      expect(comp.ubigeo).toEqual(ubigeo);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IUbigeo>();
      const ubigeo = { id: 20195 };
      vi.spyOn(ubigeoFormService, 'getUbigeo').mockReturnValue(ubigeo);
      vi.spyOn(ubigeoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ ubigeo });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(ubigeo);
      saveSubject.complete();

      // THEN
      expect(ubigeoFormService.getUbigeo).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(ubigeoService.update).toHaveBeenCalledWith(expect.objectContaining(ubigeo));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IUbigeo>();
      const ubigeo = { id: 20195 };
      vi.spyOn(ubigeoFormService, 'getUbigeo').mockReturnValue({ id: null });
      vi.spyOn(ubigeoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ ubigeo: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(ubigeo);
      saveSubject.complete();

      // THEN
      expect(ubigeoFormService.getUbigeo).toHaveBeenCalled();
      expect(ubigeoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IUbigeo>();
      const ubigeo = { id: 20195 };
      vi.spyOn(ubigeoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ ubigeo });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(ubigeoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
