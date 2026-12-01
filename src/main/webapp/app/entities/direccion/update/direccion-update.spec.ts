import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { ClienteService } from 'app/entities/cliente/service/cliente.service';
import { UbigeoService } from 'app/entities/ubigeo/service/ubigeo.service';
import { IUbigeo } from 'app/entities/ubigeo/ubigeo.model';
import { IDireccion } from '../direccion.model';
import { DireccionService } from '../service/direccion.service';

import { DireccionFormService } from './direccion-form.service';
import { DireccionUpdate } from './direccion-update';

describe('Direccion Management Update Component', () => {
  let comp: DireccionUpdate;
  let fixture: ComponentFixture<DireccionUpdate>;
  let activatedRoute: ActivatedRoute;
  let direccionFormService: DireccionFormService;
  let direccionService: DireccionService;
  let ubigeoService: UbigeoService;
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

    fixture = TestBed.createComponent(DireccionUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    direccionFormService = TestBed.inject(DireccionFormService);
    direccionService = TestBed.inject(DireccionService);
    ubigeoService = TestBed.inject(UbigeoService);
    clienteService = TestBed.inject(ClienteService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Ubigeo query and add missing value', () => {
      const direccion: IDireccion = { id: 766 };
      const ubigeo: IUbigeo = { id: 20195 };
      direccion.ubigeo = ubigeo;

      const ubigeoCollection: IUbigeo[] = [{ id: 20195 }];
      vi.spyOn(ubigeoService, 'query').mockReturnValue(of(new HttpResponse({ body: ubigeoCollection })));
      const additionalUbigeos = [ubigeo];
      const expectedCollection: IUbigeo[] = [...additionalUbigeos, ...ubigeoCollection];
      vi.spyOn(ubigeoService, 'addUbigeoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ direccion });
      comp.ngOnInit();

      expect(ubigeoService.query).toHaveBeenCalled();
      expect(ubigeoService.addUbigeoToCollectionIfMissing).toHaveBeenCalledWith(
        ubigeoCollection,
        ...additionalUbigeos.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.ubigeosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Cliente query and add missing value', () => {
      const direccion: IDireccion = { id: 766 };
      const cliente: ICliente = { id: 13484 };
      direccion.cliente = cliente;

      const clienteCollection: ICliente[] = [{ id: 13484 }];
      vi.spyOn(clienteService, 'query').mockReturnValue(of(new HttpResponse({ body: clienteCollection })));
      const additionalClientes = [cliente];
      const expectedCollection: ICliente[] = [...additionalClientes, ...clienteCollection];
      vi.spyOn(clienteService, 'addClienteToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ direccion });
      comp.ngOnInit();

      expect(clienteService.query).toHaveBeenCalled();
      expect(clienteService.addClienteToCollectionIfMissing).toHaveBeenCalledWith(
        clienteCollection,
        ...additionalClientes.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.clientesSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const direccion: IDireccion = { id: 766 };
      const ubigeo: IUbigeo = { id: 20195 };
      direccion.ubigeo = ubigeo;
      const cliente: ICliente = { id: 13484 };
      direccion.cliente = cliente;

      activatedRoute.data = of({ direccion });
      comp.ngOnInit();

      expect(comp.ubigeosSharedCollection()).toContainEqual(ubigeo);
      expect(comp.clientesSharedCollection()).toContainEqual(cliente);
      expect(comp.direccion).toEqual(direccion);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IDireccion>();
      const direccion = { id: 31929 };
      vi.spyOn(direccionFormService, 'getDireccion').mockReturnValue(direccion);
      vi.spyOn(direccionService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ direccion });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(direccion);
      saveSubject.complete();

      // THEN
      expect(direccionFormService.getDireccion).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(direccionService.update).toHaveBeenCalledWith(expect.objectContaining(direccion));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IDireccion>();
      const direccion = { id: 31929 };
      vi.spyOn(direccionFormService, 'getDireccion').mockReturnValue({ id: null });
      vi.spyOn(direccionService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ direccion: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(direccion);
      saveSubject.complete();

      // THEN
      expect(direccionFormService.getDireccion).toHaveBeenCalled();
      expect(direccionService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IDireccion>();
      const direccion = { id: 31929 };
      vi.spyOn(direccionService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ direccion });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(direccionService.update).toHaveBeenCalled();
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
