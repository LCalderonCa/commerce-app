import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { IProductoImagen } from '../producto-imagen.model';
import { ProductoImagenService } from '../service/producto-imagen.service';

import { ProductoImagenFormService } from './producto-imagen-form.service';
import { ProductoImagenUpdate } from './producto-imagen-update';

describe('ProductoImagen Management Update Component', () => {
  let comp: ProductoImagenUpdate;
  let fixture: ComponentFixture<ProductoImagenUpdate>;
  let activatedRoute: ActivatedRoute;
  let productoImagenFormService: ProductoImagenFormService;
  let productoImagenService: ProductoImagenService;
  let productoService: ProductoService;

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

    fixture = TestBed.createComponent(ProductoImagenUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    productoImagenFormService = TestBed.inject(ProductoImagenFormService);
    productoImagenService = TestBed.inject(ProductoImagenService);
    productoService = TestBed.inject(ProductoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Producto query and add missing value', () => {
      const productoImagen: IProductoImagen = { id: 21174 };
      const producto: IProducto = { id: 1896 };
      productoImagen.producto = producto;

      const productoCollection: IProducto[] = [{ id: 1896 }];
      vi.spyOn(productoService, 'query').mockReturnValue(of(new HttpResponse({ body: productoCollection })));
      const additionalProductos = [producto];
      const expectedCollection: IProducto[] = [...additionalProductos, ...productoCollection];
      vi.spyOn(productoService, 'addProductoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ productoImagen });
      comp.ngOnInit();

      expect(productoService.query).toHaveBeenCalled();
      expect(productoService.addProductoToCollectionIfMissing).toHaveBeenCalledWith(
        productoCollection,
        ...additionalProductos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.productosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const productoImagen: IProductoImagen = { id: 21174 };
      const producto: IProducto = { id: 1896 };
      productoImagen.producto = producto;

      activatedRoute.data = of({ productoImagen });
      comp.ngOnInit();

      expect(comp.productosSharedCollection()).toContainEqual(producto);
      expect(comp.productoImagen).toEqual(productoImagen);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IProductoImagen>();
      const productoImagen = { id: 20613 };
      vi.spyOn(productoImagenFormService, 'getProductoImagen').mockReturnValue(productoImagen);
      vi.spyOn(productoImagenService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ productoImagen });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(productoImagen);
      saveSubject.complete();

      // THEN
      expect(productoImagenFormService.getProductoImagen).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(productoImagenService.update).toHaveBeenCalledWith(expect.objectContaining(productoImagen));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IProductoImagen>();
      const productoImagen = { id: 20613 };
      vi.spyOn(productoImagenFormService, 'getProductoImagen').mockReturnValue({ id: null });
      vi.spyOn(productoImagenService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ productoImagen: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(productoImagen);
      saveSubject.complete();

      // THEN
      expect(productoImagenFormService.getProductoImagen).toHaveBeenCalled();
      expect(productoImagenService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IProductoImagen>();
      const productoImagen = { id: 20613 };
      vi.spyOn(productoImagenService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ productoImagen });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(productoImagenService.update).toHaveBeenCalled();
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
  });
});
