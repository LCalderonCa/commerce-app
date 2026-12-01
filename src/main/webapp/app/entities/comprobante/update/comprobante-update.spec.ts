import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IPedido } from 'app/entities/pedido/pedido.model';
import { PedidoService } from 'app/entities/pedido/service/pedido.service';
import { IComprobante } from '../comprobante.model';
import { ComprobanteService } from '../service/comprobante.service';

import { ComprobanteFormService } from './comprobante-form.service';
import { ComprobanteUpdate } from './comprobante-update';

describe('Comprobante Management Update Component', () => {
  let comp: ComprobanteUpdate;
  let fixture: ComponentFixture<ComprobanteUpdate>;
  let activatedRoute: ActivatedRoute;
  let comprobanteFormService: ComprobanteFormService;
  let comprobanteService: ComprobanteService;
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

    fixture = TestBed.createComponent(ComprobanteUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    comprobanteFormService = TestBed.inject(ComprobanteFormService);
    comprobanteService = TestBed.inject(ComprobanteService);
    pedidoService = TestBed.inject(PedidoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Comprobante query and add missing value', () => {
      const comprobante: IComprobante = { id: 9034 };
      const comprobanteReferencia: IComprobante = { id: 25288 };
      comprobante.comprobanteReferencia = comprobanteReferencia;

      const comprobanteCollection: IComprobante[] = [{ id: 25288 }];
      vi.spyOn(comprobanteService, 'query').mockReturnValue(of(new HttpResponse({ body: comprobanteCollection })));
      const additionalComprobantes = [comprobanteReferencia];
      const expectedCollection: IComprobante[] = [...additionalComprobantes, ...comprobanteCollection];
      vi.spyOn(comprobanteService, 'addComprobanteToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ comprobante });
      comp.ngOnInit();

      expect(comprobanteService.query).toHaveBeenCalled();
      expect(comprobanteService.addComprobanteToCollectionIfMissing).toHaveBeenCalledWith(
        comprobanteCollection,
        ...additionalComprobantes.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.comprobantesSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Pedido query and add missing value', () => {
      const comprobante: IComprobante = { id: 9034 };
      const pedido: IPedido = { id: 24162 };
      comprobante.pedido = pedido;

      const pedidoCollection: IPedido[] = [{ id: 24162 }];
      vi.spyOn(pedidoService, 'query').mockReturnValue(of(new HttpResponse({ body: pedidoCollection })));
      const additionalPedidos = [pedido];
      const expectedCollection: IPedido[] = [...additionalPedidos, ...pedidoCollection];
      vi.spyOn(pedidoService, 'addPedidoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ comprobante });
      comp.ngOnInit();

      expect(pedidoService.query).toHaveBeenCalled();
      expect(pedidoService.addPedidoToCollectionIfMissing).toHaveBeenCalledWith(
        pedidoCollection,
        ...additionalPedidos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.pedidosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const comprobante: IComprobante = { id: 9034 };
      const comprobanteReferencia: IComprobante = { id: 25288 };
      comprobante.comprobanteReferencia = comprobanteReferencia;
      const pedido: IPedido = { id: 24162 };
      comprobante.pedido = pedido;

      activatedRoute.data = of({ comprobante });
      comp.ngOnInit();

      expect(comp.comprobantesSharedCollection()).toContainEqual(comprobanteReferencia);
      expect(comp.pedidosSharedCollection()).toContainEqual(pedido);
      expect(comp.comprobante).toEqual(comprobante);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IComprobante>();
      const comprobante = { id: 25288 };
      vi.spyOn(comprobanteFormService, 'getComprobante').mockReturnValue(comprobante);
      vi.spyOn(comprobanteService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ comprobante });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(comprobante);
      saveSubject.complete();

      // THEN
      expect(comprobanteFormService.getComprobante).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(comprobanteService.update).toHaveBeenCalledWith(expect.objectContaining(comprobante));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IComprobante>();
      const comprobante = { id: 25288 };
      vi.spyOn(comprobanteFormService, 'getComprobante').mockReturnValue({ id: null });
      vi.spyOn(comprobanteService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ comprobante: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(comprobante);
      saveSubject.complete();

      // THEN
      expect(comprobanteFormService.getComprobante).toHaveBeenCalled();
      expect(comprobanteService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IComprobante>();
      const comprobante = { id: 25288 };
      vi.spyOn(comprobanteService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ comprobante });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(comprobanteService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareComprobante', () => {
      it('should forward to comprobanteService', () => {
        const entity = { id: 25288 };
        const entity2 = { id: 9034 };
        vi.spyOn(comprobanteService, 'compareComprobante');
        comp.compareComprobante(entity, entity2);
        expect(comprobanteService.compareComprobante).toHaveBeenCalledWith(entity, entity2);
      });
    });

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
