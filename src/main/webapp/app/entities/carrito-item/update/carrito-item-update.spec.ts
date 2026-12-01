import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { ICarrito } from 'app/entities/carrito/carrito.model';
import { CarritoService } from 'app/entities/carrito/service/carrito.service';
import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { ICarritoItem } from '../carrito-item.model';
import { CarritoItemService } from '../service/carrito-item.service';

import { CarritoItemFormService } from './carrito-item-form.service';
import { CarritoItemUpdate } from './carrito-item-update';

describe('CarritoItem Management Update Component', () => {
  let comp: CarritoItemUpdate;
  let fixture: ComponentFixture<CarritoItemUpdate>;
  let activatedRoute: ActivatedRoute;
  let carritoItemFormService: CarritoItemFormService;
  let carritoItemService: CarritoItemService;
  let productoService: ProductoService;
  let carritoService: CarritoService;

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

    fixture = TestBed.createComponent(CarritoItemUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    carritoItemFormService = TestBed.inject(CarritoItemFormService);
    carritoItemService = TestBed.inject(CarritoItemService);
    productoService = TestBed.inject(ProductoService);
    carritoService = TestBed.inject(CarritoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Producto query and add missing value', () => {
      const carritoItem: ICarritoItem = { id: 13668 };
      const producto: IProducto = { id: 1896 };
      carritoItem.producto = producto;

      const productoCollection: IProducto[] = [{ id: 1896 }];
      vi.spyOn(productoService, 'query').mockReturnValue(of(new HttpResponse({ body: productoCollection })));
      const additionalProductos = [producto];
      const expectedCollection: IProducto[] = [...additionalProductos, ...productoCollection];
      vi.spyOn(productoService, 'addProductoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ carritoItem });
      comp.ngOnInit();

      expect(productoService.query).toHaveBeenCalled();
      expect(productoService.addProductoToCollectionIfMissing).toHaveBeenCalledWith(
        productoCollection,
        ...additionalProductos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.productosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Carrito query and add missing value', () => {
      const carritoItem: ICarritoItem = { id: 13668 };
      const carrito: ICarrito = { id: 6821 };
      carritoItem.carrito = carrito;

      const carritoCollection: ICarrito[] = [{ id: 6821 }];
      vi.spyOn(carritoService, 'query').mockReturnValue(of(new HttpResponse({ body: carritoCollection })));
      const additionalCarritos = [carrito];
      const expectedCollection: ICarrito[] = [...additionalCarritos, ...carritoCollection];
      vi.spyOn(carritoService, 'addCarritoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ carritoItem });
      comp.ngOnInit();

      expect(carritoService.query).toHaveBeenCalled();
      expect(carritoService.addCarritoToCollectionIfMissing).toHaveBeenCalledWith(
        carritoCollection,
        ...additionalCarritos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.carritosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const carritoItem: ICarritoItem = { id: 13668 };
      const producto: IProducto = { id: 1896 };
      carritoItem.producto = producto;
      const carrito: ICarrito = { id: 6821 };
      carritoItem.carrito = carrito;

      activatedRoute.data = of({ carritoItem });
      comp.ngOnInit();

      expect(comp.productosSharedCollection()).toContainEqual(producto);
      expect(comp.carritosSharedCollection()).toContainEqual(carrito);
      expect(comp.carritoItem).toEqual(carritoItem);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<ICarritoItem>();
      const carritoItem = { id: 17765 };
      vi.spyOn(carritoItemFormService, 'getCarritoItem').mockReturnValue(carritoItem);
      vi.spyOn(carritoItemService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ carritoItem });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(carritoItem);
      saveSubject.complete();

      // THEN
      expect(carritoItemFormService.getCarritoItem).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(carritoItemService.update).toHaveBeenCalledWith(expect.objectContaining(carritoItem));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<ICarritoItem>();
      const carritoItem = { id: 17765 };
      vi.spyOn(carritoItemFormService, 'getCarritoItem').mockReturnValue({ id: null });
      vi.spyOn(carritoItemService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ carritoItem: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(carritoItem);
      saveSubject.complete();

      // THEN
      expect(carritoItemFormService.getCarritoItem).toHaveBeenCalled();
      expect(carritoItemService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<ICarritoItem>();
      const carritoItem = { id: 17765 };
      vi.spyOn(carritoItemService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ carritoItem });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(carritoItemService.update).toHaveBeenCalled();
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

    describe('compareCarrito', () => {
      it('should forward to carritoService', () => {
        const entity = { id: 6821 };
        const entity2 = { id: 29762 };
        vi.spyOn(carritoService, 'compareCarrito');
        comp.compareCarrito(entity, entity2);
        expect(carritoService.compareCarrito).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
