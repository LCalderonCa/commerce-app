import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IPedido } from 'app/entities/pedido/pedido.model';
import { PedidoService } from 'app/entities/pedido/service/pedido.service';
import { IPedidoEstadoHistorial } from '../pedido-estado-historial.model';
import { PedidoEstadoHistorialService } from '../service/pedido-estado-historial.service';

import { PedidoEstadoHistorialFormService } from './pedido-estado-historial-form.service';
import { PedidoEstadoHistorialUpdate } from './pedido-estado-historial-update';

describe('PedidoEstadoHistorial Management Update Component', () => {
  let comp: PedidoEstadoHistorialUpdate;
  let fixture: ComponentFixture<PedidoEstadoHistorialUpdate>;
  let activatedRoute: ActivatedRoute;
  let pedidoEstadoHistorialFormService: PedidoEstadoHistorialFormService;
  let pedidoEstadoHistorialService: PedidoEstadoHistorialService;
  let pedidoService: PedidoService;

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

    fixture = TestBed.createComponent(PedidoEstadoHistorialUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    pedidoEstadoHistorialFormService = TestBed.inject(PedidoEstadoHistorialFormService);
    pedidoEstadoHistorialService = TestBed.inject(PedidoEstadoHistorialService);
    pedidoService = TestBed.inject(PedidoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Pedido query and add missing value', () => {
      const pedidoEstadoHistorial: IPedidoEstadoHistorial = { id: 1288 };
      const pedido: IPedido = { id: 24162 };
      pedidoEstadoHistorial.pedido = pedido;

      const pedidoCollection: IPedido[] = [{ id: 24162 }];
      vi.spyOn(pedidoService, 'query').mockReturnValue(of(new HttpResponse({ body: pedidoCollection })));
      const additionalPedidos = [pedido];
      const expectedCollection: IPedido[] = [...additionalPedidos, ...pedidoCollection];
      vi.spyOn(pedidoService, 'addPedidoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ pedidoEstadoHistorial });
      comp.ngOnInit();

      expect(pedidoService.query).toHaveBeenCalled();
      expect(pedidoService.addPedidoToCollectionIfMissing).toHaveBeenCalledWith(
        pedidoCollection,
        ...additionalPedidos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.pedidosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const pedidoEstadoHistorial: IPedidoEstadoHistorial = { id: 1288 };
      const pedido: IPedido = { id: 24162 };
      pedidoEstadoHistorial.pedido = pedido;

      activatedRoute.data = of({ pedidoEstadoHistorial });
      comp.ngOnInit();

      expect(comp.pedidosSharedCollection()).toContainEqual(pedido);
      expect(comp.pedidoEstadoHistorial).toEqual(pedidoEstadoHistorial);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPedidoEstadoHistorial>();
      const pedidoEstadoHistorial = { id: 6110 };
      vi.spyOn(pedidoEstadoHistorialFormService, 'getPedidoEstadoHistorial').mockReturnValue(pedidoEstadoHistorial);
      vi.spyOn(pedidoEstadoHistorialService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ pedidoEstadoHistorial });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(pedidoEstadoHistorial);
      saveSubject.complete();

      // THEN
      expect(pedidoEstadoHistorialFormService.getPedidoEstadoHistorial).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(pedidoEstadoHistorialService.update).toHaveBeenCalledWith(expect.objectContaining(pedidoEstadoHistorial));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPedidoEstadoHistorial>();
      const pedidoEstadoHistorial = { id: 6110 };
      vi.spyOn(pedidoEstadoHistorialFormService, 'getPedidoEstadoHistorial').mockReturnValue({ id: null });
      vi.spyOn(pedidoEstadoHistorialService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ pedidoEstadoHistorial: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(pedidoEstadoHistorial);
      saveSubject.complete();

      // THEN
      expect(pedidoEstadoHistorialFormService.getPedidoEstadoHistorial).toHaveBeenCalled();
      expect(pedidoEstadoHistorialService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IPedidoEstadoHistorial>();
      const pedidoEstadoHistorial = { id: 6110 };
      vi.spyOn(pedidoEstadoHistorialService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ pedidoEstadoHistorial });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(pedidoEstadoHistorialService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('comparePedido', () => {
      it('should forward to pedidoService', () => {
        const entity = { id: 24162 };
        const entity2 = { id: 19016 };
        vi.spyOn(pedidoService, 'comparePedido');
        comp.comparePedido(entity, entity2);
        expect(pedidoService.comparePedido).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
