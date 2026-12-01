import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { TiendaService } from 'app/entities/tienda/service/tienda.service';
import { ITienda } from 'app/entities/tienda/tienda.model';
import { IInventario } from '../inventario.model';
import { InventarioService } from '../service/inventario.service';

import { InventarioFormService } from './inventario-form.service';
import { InventarioUpdate } from './inventario-update';

describe('Inventario Management Update Component', () => {
  let comp: InventarioUpdate;
  let fixture: ComponentFixture<InventarioUpdate>;
  let activatedRoute: ActivatedRoute;
  let inventarioFormService: InventarioFormService;
  let inventarioService: InventarioService;
  let productoService: ProductoService;
  let tiendaService: TiendaService;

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

    fixture = TestBed.createComponent(InventarioUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    inventarioFormService = TestBed.inject(InventarioFormService);
    inventarioService = TestBed.inject(InventarioService);
    productoService = TestBed.inject(ProductoService);
    tiendaService = TestBed.inject(TiendaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Producto query and add missing value', () => {
      const inventario: IInventario = { id: 30465 };
      const producto: IProducto = { id: 1896 };
      inventario.producto = producto;

      const productoCollection: IProducto[] = [{ id: 1896 }];
      vi.spyOn(productoService, 'query').mockReturnValue(of(new HttpResponse({ body: productoCollection })));
      const additionalProductos = [producto];
      const expectedCollection: IProducto[] = [...additionalProductos, ...productoCollection];
      vi.spyOn(productoService, 'addProductoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ inventario });
      comp.ngOnInit();

      expect(productoService.query).toHaveBeenCalled();
      expect(productoService.addProductoToCollectionIfMissing).toHaveBeenCalledWith(
        productoCollection,
        ...additionalProductos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.productosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Tienda query and add missing value', () => {
      const inventario: IInventario = { id: 30465 };
      const tienda: ITienda = { id: 19776 };
      inventario.tienda = tienda;

      const tiendaCollection: ITienda[] = [{ id: 19776 }];
      vi.spyOn(tiendaService, 'query').mockReturnValue(of(new HttpResponse({ body: tiendaCollection })));
      const additionalTiendas = [tienda];
      const expectedCollection: ITienda[] = [...additionalTiendas, ...tiendaCollection];
      vi.spyOn(tiendaService, 'addTiendaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ inventario });
      comp.ngOnInit();

      expect(tiendaService.query).toHaveBeenCalled();
      expect(tiendaService.addTiendaToCollectionIfMissing).toHaveBeenCalledWith(
        tiendaCollection,
        ...additionalTiendas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.tiendasSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const inventario: IInventario = { id: 30465 };
      const producto: IProducto = { id: 1896 };
      inventario.producto = producto;
      const tienda: ITienda = { id: 19776 };
      inventario.tienda = tienda;

      activatedRoute.data = of({ inventario });
      comp.ngOnInit();

      expect(comp.productosSharedCollection()).toContainEqual(producto);
      expect(comp.tiendasSharedCollection()).toContainEqual(tienda);
      expect(comp.inventario).toEqual(inventario);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IInventario>();
      const inventario = { id: 20755 };
      vi.spyOn(inventarioFormService, 'getInventario').mockReturnValue(inventario);
      vi.spyOn(inventarioService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ inventario });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(inventario);
      saveSubject.complete();

      // THEN
      expect(inventarioFormService.getInventario).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(inventarioService.update).toHaveBeenCalledWith(expect.objectContaining(inventario));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IInventario>();
      const inventario = { id: 20755 };
      vi.spyOn(inventarioFormService, 'getInventario').mockReturnValue({ id: null });
      vi.spyOn(inventarioService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ inventario: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(inventario);
      saveSubject.complete();

      // THEN
      expect(inventarioFormService.getInventario).toHaveBeenCalled();
      expect(inventarioService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IInventario>();
      const inventario = { id: 20755 };
      vi.spyOn(inventarioService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ inventario });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(inventarioService.update).toHaveBeenCalled();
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

    describe('compareTienda', () => {
      it('should forward to tiendaService', () => {
        const entity = { id: 19776 };
        const entity2 = { id: 8426 };
        vi.spyOn(tiendaService, 'compareTienda');
        comp.compareTienda(entity, entity2);
        expect(tiendaService.compareTienda).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
