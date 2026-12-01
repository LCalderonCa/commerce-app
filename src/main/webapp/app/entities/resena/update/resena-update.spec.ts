import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { ClienteService } from 'app/entities/cliente/service/cliente.service';
import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { IResena } from '../resena.model';
import { ResenaService } from '../service/resena.service';

import { ResenaFormService } from './resena-form.service';
import { ResenaUpdate } from './resena-update';

describe('Resena Management Update Component', () => {
  let comp: ResenaUpdate;
  let fixture: ComponentFixture<ResenaUpdate>;
  let activatedRoute: ActivatedRoute;
  let resenaFormService: ResenaFormService;
  let resenaService: ResenaService;
  let clienteService: ClienteService;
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

    fixture = TestBed.createComponent(ResenaUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    resenaFormService = TestBed.inject(ResenaFormService);
    resenaService = TestBed.inject(ResenaService);
    clienteService = TestBed.inject(ClienteService);
    productoService = TestBed.inject(ProductoService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Cliente query and add missing value', () => {
      const resena: IResena = { id: 15133 };
      const cliente: ICliente = { id: 13484 };
      resena.cliente = cliente;

      const clienteCollection: ICliente[] = [{ id: 13484 }];
      vi.spyOn(clienteService, 'query').mockReturnValue(of(new HttpResponse({ body: clienteCollection })));
      const additionalClientes = [cliente];
      const expectedCollection: ICliente[] = [...additionalClientes, ...clienteCollection];
      vi.spyOn(clienteService, 'addClienteToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ resena });
      comp.ngOnInit();

      expect(clienteService.query).toHaveBeenCalled();
      expect(clienteService.addClienteToCollectionIfMissing).toHaveBeenCalledWith(
        clienteCollection,
        ...additionalClientes.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.clientesSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Producto query and add missing value', () => {
      const resena: IResena = { id: 15133 };
      const producto: IProducto = { id: 1896 };
      resena.producto = producto;

      const productoCollection: IProducto[] = [{ id: 1896 }];
      vi.spyOn(productoService, 'query').mockReturnValue(of(new HttpResponse({ body: productoCollection })));
      const additionalProductos = [producto];
      const expectedCollection: IProducto[] = [...additionalProductos, ...productoCollection];
      vi.spyOn(productoService, 'addProductoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ resena });
      comp.ngOnInit();

      expect(productoService.query).toHaveBeenCalled();
      expect(productoService.addProductoToCollectionIfMissing).toHaveBeenCalledWith(
        productoCollection,
        ...additionalProductos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.productosSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const resena: IResena = { id: 15133 };
      const cliente: ICliente = { id: 13484 };
      resena.cliente = cliente;
      const producto: IProducto = { id: 1896 };
      resena.producto = producto;

      activatedRoute.data = of({ resena });
      comp.ngOnInit();

      expect(comp.clientesSharedCollection()).toContainEqual(cliente);
      expect(comp.productosSharedCollection()).toContainEqual(producto);
      expect(comp.resena).toEqual(resena);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IResena>();
      const resena = { id: 8940 };
      vi.spyOn(resenaFormService, 'getResena').mockReturnValue(resena);
      vi.spyOn(resenaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ resena });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(resena);
      saveSubject.complete();

      // THEN
      expect(resenaFormService.getResena).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(resenaService.update).toHaveBeenCalledWith(expect.objectContaining(resena));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IResena>();
      const resena = { id: 8940 };
      vi.spyOn(resenaFormService, 'getResena').mockReturnValue({ id: null });
      vi.spyOn(resenaService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ resena: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(resena);
      saveSubject.complete();

      // THEN
      expect(resenaFormService.getResena).toHaveBeenCalled();
      expect(resenaService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IResena>();
      const resena = { id: 8940 };
      vi.spyOn(resenaService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ resena });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(resenaService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareCliente', () => {
      it('should forward to clienteService', () => {
        const entity = { id: 13484 };
        const entity2 = { id: 20795 };
        vi.spyOn(clienteService, 'compareCliente');
        comp.compareCliente(entity, entity2);
        expect(clienteService.compareCliente).toHaveBeenCalledWith(entity, entity2);
      });
    });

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
