import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { ClienteService } from 'app/entities/cliente/service/cliente.service';
import { ICarrito } from '../carrito.model';
import { CarritoService } from '../service/carrito.service';

import { CarritoFormService } from './carrito-form.service';
import { CarritoUpdate } from './carrito-update';

describe('Carrito Management Update Component', () => {
  let comp: CarritoUpdate;
  let fixture: ComponentFixture<CarritoUpdate>;
  let activatedRoute: ActivatedRoute;
  let carritoFormService: CarritoFormService;
  let carritoService: CarritoService;
  let clienteService: ClienteService;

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

    fixture = TestBed.createComponent(CarritoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    carritoFormService = TestBed.inject(CarritoFormService);
    carritoService = TestBed.inject(CarritoService);
    clienteService = TestBed.inject(ClienteService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call cliente query and add missing value', () => {
      const carrito: ICarrito = { id: 29762 };
      const cliente: ICliente = { id: 13484 };
      carrito.cliente = cliente;

      const clienteCollection: ICliente[] = [{ id: 13484 }];
      vi.spyOn(clienteService, 'query').mockReturnValue(of(new HttpResponse({ body: clienteCollection })));
      const expectedCollection: ICliente[] = [cliente, ...clienteCollection];
      vi.spyOn(clienteService, 'addClienteToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ carrito });
      comp.ngOnInit();

      expect(clienteService.query).toHaveBeenCalled();
      expect(clienteService.addClienteToCollectionIfMissing).toHaveBeenCalledWith(clienteCollection, cliente);
      expect(comp.clientesCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const carrito: ICarrito = { id: 29762 };
      const cliente: ICliente = { id: 13484 };
      carrito.cliente = cliente;

      activatedRoute.data = of({ carrito });
      comp.ngOnInit();

      expect(comp.clientesCollection()).toContainEqual(cliente);
      expect(comp.carrito).toEqual(carrito);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<ICarrito>();
      const carrito = { id: 6821 };
      vi.spyOn(carritoFormService, 'getCarrito').mockReturnValue(carrito);
      vi.spyOn(carritoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ carrito });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(carrito);
      saveSubject.complete();

      // THEN
      expect(carritoFormService.getCarrito).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(carritoService.update).toHaveBeenCalledWith(expect.objectContaining(carrito));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<ICarrito>();
      const carrito = { id: 6821 };
      vi.spyOn(carritoFormService, 'getCarrito').mockReturnValue({ id: null });
      vi.spyOn(carritoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ carrito: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(carrito);
      saveSubject.complete();

      // THEN
      expect(carritoFormService.getCarrito).toHaveBeenCalled();
      expect(carritoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<ICarrito>();
      const carrito = { id: 6821 };
      vi.spyOn(carritoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ carrito });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(carritoService.update).toHaveBeenCalled();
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
  });
});
