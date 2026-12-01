import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IPedido } from 'app/entities/pedido/pedido.model';
import { PedidoService } from 'app/entities/pedido/service/pedido.service';
import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { IPedidoDetalle } from '../pedido-detalle.model';
import { PedidoDetalleService } from '../service/pedido-detalle.service';

import { PedidoDetalleFormService } from './pedido-detalle-form.service';
import { PedidoDetalleUpdate } from './pedido-detalle-update';

describe('PedidoDetalle Management Update Component', () => {
  let comp: PedidoDetalleUpdate;
  let fixture: ComponentFixture<PedidoDetalleUpdate>;
  let activatedRoute: ActivatedRoute;
  let pedidoDetalleFormService: PedidoDetalleFormService;
  let pedidoDetalleService: PedidoDetalleService;
  let productoService: ProductoService;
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

    fixture = TestBed.createComponent(PedidoDetalleUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    pedidoDetalleFormService = TestBed.inject(PedidoDetalleFormService);
    pedidoDetalleService = TestBed.inject(PedidoDetalleService);
    productoService = TestBed.inject(ProductoService);
    pedidoService = TestBed.inject(PedidoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Producto query and add missing value', () => {
      const pedidoDetalle: IPedidoDetalle = { id: 6361 };
      const producto: IProducto = { id: 1896 };
      pedidoDetalle.producto = producto;

      const productoCollection: IProducto[] = [{ id: 1896 }];
      vi.spyOn(productoService, 'query').mockReturnValue(of(new HttpResponse({ body: productoCollection })));
      const additionalProductos = [producto];
      const expectedCollection: IProducto[] = [...additionalProductos, ...productoCollection];
      vi.spyOn(productoService, 'addProductoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ pedidoDetalle });
      comp.ngOnInit();

      expect(productoService.query).toHaveBeenCalled();
      expect(productoService.addProductoToCollectionIfMissing).toHaveBeenCalledWith(
        productoCollection,
        ...additionalProductos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.productosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Pedido query and add missing value', () => {
      const pedidoDetalle: IPedidoDetalle = { id: 6361 };
      const pedido: IPedido = { id: 24162 };
      pedidoDetalle.pedido = pedido;

      const pedidoCollection: IPedido[] = [{ id: 24162 }];
      vi.spyOn(pedidoService, 'query').mockReturnValue(of(new HttpResponse({ body: pedidoCollection })));
      const additionalPedidos = [pedido];
      const expectedCollection: IPedido[] = [...additionalPedidos, ...pedidoCollection];
      vi.spyOn(pedidoService, 'addPedidoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ pedidoDetalle });
      comp.ngOnInit();

      expect(pedidoService.query).toHaveBeenCalled();
      expect(pedidoService.addPedidoToCollectionIfMissing).toHaveBeenCalledWith(
        pedidoCollection,
        ...additionalPedidos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.pedidosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const pedidoDetalle: IPedidoDetalle = { id: 6361 };
      const producto: IProducto = { id: 1896 };
      pedidoDetalle.producto = producto;
      const pedido: IPedido = { id: 24162 };
      pedidoDetalle.pedido = pedido;

      activatedRoute.data = of({ pedidoDetalle });
      comp.ngOnInit();

      expect(comp.productosSharedCollection()).toContainEqual(producto);
      expect(comp.pedidosSharedCollection()).toContainEqual(pedido);
      expect(comp.pedidoDetalle).toEqual(pedidoDetalle);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPedidoDetalle>();
      const pedidoDetalle = { id: 17906 };
      vi.spyOn(pedidoDetalleFormService, 'getPedidoDetalle').mockReturnValue(pedidoDetalle);
      vi.spyOn(pedidoDetalleService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ pedidoDetalle });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(pedidoDetalle);
      saveSubject.complete();

      // THEN
      expect(pedidoDetalleFormService.getPedidoDetalle).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(pedidoDetalleService.update).toHaveBeenCalledWith(expect.objectContaining(pedidoDetalle));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPedidoDetalle>();
      const pedidoDetalle = { id: 17906 };
      vi.spyOn(pedidoDetalleFormService, 'getPedidoDetalle').mockReturnValue({ id: null });
      vi.spyOn(pedidoDetalleService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ pedidoDetalle: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(pedidoDetalle);
      saveSubject.complete();

      // THEN
      expect(pedidoDetalleFormService.getPedidoDetalle).toHaveBeenCalled();
      expect(pedidoDetalleService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IPedidoDetalle>();
      const pedidoDetalle = { id: 17906 };
      vi.spyOn(pedidoDetalleService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ pedidoDetalle });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(pedidoDetalleService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareProducto', () => {
      it('should forward to productoService', () => {
        const entity = { id: 1896 };
        const entity2 = { id: 15581 };
        vi.spyOn(productoService, 'compareProducto');
        comp.compareProducto(entity, entity2);
        expect(productoService.compareProducto).toHaveBeenCalledWith(entity, entity2);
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
