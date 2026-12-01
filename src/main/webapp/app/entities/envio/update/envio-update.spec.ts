import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IDireccion } from 'app/entities/direccion/direccion.model';
import { DireccionService } from 'app/entities/direccion/service/direccion.service';
import { IPedido } from 'app/entities/pedido/pedido.model';
import { PedidoService } from 'app/entities/pedido/service/pedido.service';
import { IEnvio } from '../envio.model';
import { EnvioService } from '../service/envio.service';

import { EnvioFormService } from './envio-form.service';
import { EnvioUpdate } from './envio-update';

describe('Envio Management Update Component', () => {
  let comp: EnvioUpdate;
  let fixture: ComponentFixture<EnvioUpdate>;
  let activatedRoute: ActivatedRoute;
  let envioFormService: EnvioFormService;
  let envioService: EnvioService;
  let pedidoService: PedidoService;
  let direccionService: DireccionService;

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

    fixture = TestBed.createComponent(EnvioUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    envioFormService = TestBed.inject(EnvioFormService);
    envioService = TestBed.inject(EnvioService);
    pedidoService = TestBed.inject(PedidoService);
    direccionService = TestBed.inject(DireccionService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call pedido query and add missing value', () => {
      const envio: IEnvio = { id: 26812 };
      const pedido: IPedido = { id: 24162 };
      envio.pedido = pedido;

      const pedidoCollection: IPedido[] = [{ id: 24162 }];
      vi.spyOn(pedidoService, 'query').mockReturnValue(of(new HttpResponse({ body: pedidoCollection })));
      const expectedCollection: IPedido[] = [pedido, ...pedidoCollection];
      vi.spyOn(pedidoService, 'addPedidoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ envio });
      comp.ngOnInit();

      expect(pedidoService.query).toHaveBeenCalled();
      expect(pedidoService.addPedidoToCollectionIfMissing).toHaveBeenCalledWith(pedidoCollection, pedido);
      expect(comp.pedidosCollection()).toEqual(expectedCollection);
    });

    it('should call Direccion query and add missing value', () => {
      const envio: IEnvio = { id: 26812 };
      const direccion: IDireccion = { id: 31929 };
      envio.direccion = direccion;

      const direccionCollection: IDireccion[] = [{ id: 31929 }];
      vi.spyOn(direccionService, 'query').mockReturnValue(of(new HttpResponse({ body: direccionCollection })));
      const additionalDireccions = [direccion];
      const expectedCollection: IDireccion[] = [...additionalDireccions, ...direccionCollection];
      vi.spyOn(direccionService, 'addDireccionToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ envio });
      comp.ngOnInit();

      expect(direccionService.query).toHaveBeenCalled();
      expect(direccionService.addDireccionToCollectionIfMissing).toHaveBeenCalledWith(
        direccionCollection,
        ...additionalDireccions.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.direccionsSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const envio: IEnvio = { id: 26812 };
      const pedido: IPedido = { id: 24162 };
      envio.pedido = pedido;
      const direccion: IDireccion = { id: 31929 };
      envio.direccion = direccion;

      activatedRoute.data = of({ envio });
      comp.ngOnInit();

      expect(comp.pedidosCollection()).toContainEqual(pedido);
      expect(comp.direccionsSharedCollection()).toContainEqual(direccion);
      expect(comp.envio).toEqual(envio);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IEnvio>();
      const envio = { id: 225 };
      vi.spyOn(envioFormService, 'getEnvio').mockReturnValue(envio);
      vi.spyOn(envioService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ envio });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(envio);
      saveSubject.complete();

      // THEN
      expect(envioFormService.getEnvio).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(envioService.update).toHaveBeenCalledWith(expect.objectContaining(envio));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IEnvio>();
      const envio = { id: 225 };
      vi.spyOn(envioFormService, 'getEnvio').mockReturnValue({ id: null });
      vi.spyOn(envioService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ envio: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(envio);
      saveSubject.complete();

      // THEN
      expect(envioFormService.getEnvio).toHaveBeenCalled();
      expect(envioService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IEnvio>();
      const envio = { id: 225 };
      vi.spyOn(envioService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ envio });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(envioService.update).toHaveBeenCalled();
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

    describe('compareDireccion', () => {
      it('should forward to direccionService', () => {
        const entity = { id: 31929 };
        const entity2 = { id: 766 };
        vi.spyOn(direccionService, 'compareDireccion');
        comp.compareDireccion(entity, entity2);
        expect(direccionService.compareDireccion).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
