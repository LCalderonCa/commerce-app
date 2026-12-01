import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { ICupon } from '../cupon.model';
import { CuponService } from '../service/cupon.service';

import { CuponFormService } from './cupon-form.service';
import { CuponUpdate } from './cupon-update';

describe('Cupon Management Update Component', () => {
  let comp: CuponUpdate;
  let fixture: ComponentFixture<CuponUpdate>;
  let activatedRoute: ActivatedRoute;
  let cuponFormService: CuponFormService;
  let cuponService: CuponService;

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

    fixture = TestBed.createComponent(CuponUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    cuponFormService = TestBed.inject(CuponFormService);
    cuponService = TestBed.inject(CuponService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should update editForm', () => {
      const cupon: ICupon = { id: 4085 };

      activatedRoute.data = of({ cupon });
      comp.ngOnInit();

      expect(comp.cupon).toEqual(cupon);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<ICupon>();
      const cupon = { id: 25083 };
      vi.spyOn(cuponFormService, 'getCupon').mockReturnValue(cupon);
      vi.spyOn(cuponService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ cupon });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(cupon);
      saveSubject.complete();

      // THEN
      expect(cuponFormService.getCupon).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(cuponService.update).toHaveBeenCalledWith(expect.objectContaining(cupon));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<ICupon>();
      const cupon = { id: 25083 };
      vi.spyOn(cuponFormService, 'getCupon').mockReturnValue({ id: null });
      vi.spyOn(cuponService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ cupon: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(cupon);
      saveSubject.complete();

      // THEN
      expect(cuponFormService.getCupon).toHaveBeenCalled();
      expect(cuponService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<ICupon>();
      const cupon = { id: 25083 };
      vi.spyOn(cuponService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ cupon });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(cuponService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
