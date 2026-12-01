import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { ClienteService } from 'app/entities/cliente/service/cliente.service';
import { IDatoFacturacion } from '../dato-facturacion.model';
import { DatoFacturacionService } from '../service/dato-facturacion.service';

import { DatoFacturacionFormService } from './dato-facturacion-form.service';
import { DatoFacturacionUpdate } from './dato-facturacion-update';

describe('DatoFacturacion Management Update Component', () => {
  let comp: DatoFacturacionUpdate;
  let fixture: ComponentFixture<DatoFacturacionUpdate>;
  let activatedRoute: ActivatedRoute;
  let datoFacturacionFormService: DatoFacturacionFormService;
  let datoFacturacionService: DatoFacturacionService;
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

    fixture = TestBed.createComponent(DatoFacturacionUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    datoFacturacionFormService = TestBed.inject(DatoFacturacionFormService);
    datoFacturacionService = TestBed.inject(DatoFacturacionService);
    clienteService = TestBed.inject(ClienteService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Cliente query and add missing value', () => {
      const datoFacturacion: IDatoFacturacion = { id: 29045 };
      const cliente: ICliente = { id: 13484 };
      datoFacturacion.cliente = cliente;

      const clienteCollection: ICliente[] = [{ id: 13484 }];
      vi.spyOn(clienteService, 'query').mockReturnValue(of(new HttpResponse({ body: clienteCollection })));
      const additionalClientes = [cliente];
      const expectedCollection: ICliente[] = [...additionalClientes, ...clienteCollection];
      vi.spyOn(clienteService, 'addClienteToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ datoFacturacion });
      comp.ngOnInit();

      expect(clienteService.query).toHaveBeenCalled();
      expect(clienteService.addClienteToCollectionIfMissing).toHaveBeenCalledWith(
        clienteCollection,
        ...additionalClientes.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.clientesSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const datoFacturacion: IDatoFacturacion = { id: 29045 };
      const cliente: ICliente = { id: 13484 };
      datoFacturacion.cliente = cliente;

      activatedRoute.data = of({ datoFacturacion });
      comp.ngOnInit();

      expect(comp.clientesSharedCollection()).toContainEqual(cliente);
      expect(comp.datoFacturacion).toEqual(datoFacturacion);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IDatoFacturacion>();
      const datoFacturacion = { id: 24689 };
      vi.spyOn(datoFacturacionFormService, 'getDatoFacturacion').mockReturnValue(datoFacturacion);
      vi.spyOn(datoFacturacionService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ datoFacturacion });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(datoFacturacion);
      saveSubject.complete();

      // THEN
      expect(datoFacturacionFormService.getDatoFacturacion).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(datoFacturacionService.update).toHaveBeenCalledWith(expect.objectContaining(datoFacturacion));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IDatoFacturacion>();
      const datoFacturacion = { id: 24689 };
      vi.spyOn(datoFacturacionFormService, 'getDatoFacturacion').mockReturnValue({ id: null });
      vi.spyOn(datoFacturacionService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ datoFacturacion: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(datoFacturacion);
      saveSubject.complete();

      // THEN
      expect(datoFacturacionFormService.getDatoFacturacion).toHaveBeenCalled();
      expect(datoFacturacionService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IDatoFacturacion>();
      const datoFacturacion = { id: 24689 };
      vi.spyOn(datoFacturacionService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ datoFacturacion });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(datoFacturacionService.update).toHaveBeenCalled();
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
