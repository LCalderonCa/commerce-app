import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { UbigeoService } from 'app/entities/ubigeo/service/ubigeo.service';
import { IUbigeo } from 'app/entities/ubigeo/ubigeo.model';
import { TiendaService } from '../service/tienda.service';
import { ITienda } from '../tienda.model';

import { TiendaFormService } from './tienda-form.service';
import { TiendaUpdate } from './tienda-update';

describe('Tienda Management Update Component', () => {
  let comp: TiendaUpdate;
  let fixture: ComponentFixture<TiendaUpdate>;
  let activatedRoute: ActivatedRoute;
  let tiendaFormService: TiendaFormService;
  let tiendaService: TiendaService;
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

    fixture = TestBed.createComponent(TiendaUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    tiendaFormService = TestBed.inject(TiendaFormService);
    tiendaService = TestBed.inject(TiendaService);
    ubigeoService = TestBed.inject(UbigeoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Ubigeo query and add missing value', () => {
      const tienda: ITienda = { id: 8426 };
      const ubigeo: IUbigeo = { id: 20195 };
      tienda.ubigeo = ubigeo;

      const ubigeoCollection: IUbigeo[] = [{ id: 20195 }];
      vi.spyOn(ubigeoService, 'query').mockReturnValue(of(new HttpResponse({ body: ubigeoCollection })));
      const additionalUbigeos = [ubigeo];
      const expectedCollection: IUbigeo[] = [...additionalUbigeos, ...ubigeoCollection];
      vi.spyOn(ubigeoService, 'addUbigeoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ tienda });
      comp.ngOnInit();

      expect(ubigeoService.query).toHaveBeenCalled();
      expect(ubigeoService.addUbigeoToCollectionIfMissing).toHaveBeenCalledWith(
        ubigeoCollection,
        ...additionalUbigeos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.ubigeosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const tienda: ITienda = { id: 8426 };
      const ubigeo: IUbigeo = { id: 20195 };
      tienda.ubigeo = ubigeo;

      activatedRoute.data = of({ tienda });
      comp.ngOnInit();

      expect(comp.ubigeosSharedCollection()).toContainEqual(ubigeo);
      expect(comp.tienda).toEqual(tienda);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<ITienda>();
      const tienda = { id: 19776 };
      vi.spyOn(tiendaFormService, 'getTienda').mockReturnValue(tienda);
      vi.spyOn(tiendaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ tienda });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(tienda);
      saveSubject.complete();

      // THEN
      expect(tiendaFormService.getTienda).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(tiendaService.update).toHaveBeenCalledWith(expect.objectContaining(tienda));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<ITienda>();
      const tienda = { id: 19776 };
      vi.spyOn(tiendaFormService, 'getTienda').mockReturnValue({ id: null });
      vi.spyOn(tiendaService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ tienda: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(tienda);
      saveSubject.complete();

      // THEN
      expect(tiendaFormService.getTienda).toHaveBeenCalled();
      expect(tiendaService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<ITienda>();
      const tienda = { id: 19776 };
      vi.spyOn(tiendaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ tienda });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(tiendaService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareUbigeo', () => {
      it('should forward to ubigeoService', () => {
        const entity = { id: 20195 };
        const entity2 = { id: 234 };
        vi.spyOn(ubigeoService, 'compareUbigeo');
        comp.compareUbigeo(entity, entity2);
        expect(ubigeoService.compareUbigeo).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
