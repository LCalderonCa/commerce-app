import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { ClienteService } from 'app/entities/cliente/service/cliente.service';
import { ICupon } from 'app/entities/cupon/cupon.model';
import { CuponService } from 'app/entities/cupon/service/cupon.service';
import { IEmpleado } from 'app/entities/empleado/empleado.model';
import { EmpleadoService } from 'app/entities/empleado/service/empleado.service';
import { TiendaService } from 'app/entities/tienda/service/tienda.service';
import { ITienda } from 'app/entities/tienda/tienda.model';
import { IPedido } from '../pedido.model';
import { PedidoService } from '../service/pedido.service';

import { PedidoFormService } from './pedido-form.service';
import { PedidoUpdate } from './pedido-update';

describe('Pedido Management Update Component', () => {
  let comp: PedidoUpdate;
  let fixture: ComponentFixture<PedidoUpdate>;
  let activatedRoute: ActivatedRoute;
  let pedidoFormService: PedidoFormService;
  let pedidoService: PedidoService;
  let cuponService: CuponService;
  let tiendaService: TiendaService;
  let empleadoService: EmpleadoService;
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

    fixture = TestBed.createComponent(PedidoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    pedidoFormService = TestBed.inject(PedidoFormService);
    pedidoService = TestBed.inject(PedidoService);
    cuponService = TestBed.inject(CuponService);
    tiendaService = TestBed.inject(TiendaService);
    empleadoService = TestBed.inject(EmpleadoService);
    clienteService = TestBed.inject(ClienteService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Cupon query and add missing value', () => {
      const pedido: IPedido = { id: 19016 };
      const cupon: ICupon = { id: 25083 };
      pedido.cupon = cupon;

      const cuponCollection: ICupon[] = [{ id: 25083 }];
      vi.spyOn(cuponService, 'query').mockReturnValue(of(new HttpResponse({ body: cuponCollection })));
      const additionalCupons = [cupon];
      const expectedCollection: ICupon[] = [...additionalCupons, ...cuponCollection];
      vi.spyOn(cuponService, 'addCuponToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ pedido });
      comp.ngOnInit();

      expect(cuponService.query).toHaveBeenCalled();
      expect(cuponService.addCuponToCollectionIfMissing).toHaveBeenCalledWith(
        cuponCollection,
        ...additionalCupons.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.cuponsSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Tienda query and add missing value', () => {
      const pedido: IPedido = { id: 19016 };
      const tiendaRecojo: ITienda = { id: 19776 };
      pedido.tiendaRecojo = tiendaRecojo;

      const tiendaCollection: ITienda[] = [{ id: 19776 }];
      vi.spyOn(tiendaService, 'query').mockReturnValue(of(new HttpResponse({ body: tiendaCollection })));
      const additionalTiendas = [tiendaRecojo];
      const expectedCollection: ITienda[] = [...additionalTiendas, ...tiendaCollection];
      vi.spyOn(tiendaService, 'addTiendaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ pedido });
      comp.ngOnInit();

      expect(tiendaService.query).toHaveBeenCalled();
      expect(tiendaService.addTiendaToCollectionIfMissing).toHaveBeenCalledWith(
        tiendaCollection,
        ...additionalTiendas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.tiendasSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Empleado query and add missing value', () => {
      const pedido: IPedido = { id: 19016 };
      const atendidoPor: IEmpleado = { id: 11214 };
      pedido.atendidoPor = atendidoPor;

      const empleadoCollection: IEmpleado[] = [{ id: 11214 }];
      vi.spyOn(empleadoService, 'query').mockReturnValue(of(new HttpResponse({ body: empleadoCollection })));
      const additionalEmpleados = [atendidoPor];
      const expectedCollection: IEmpleado[] = [...additionalEmpleados, ...empleadoCollection];
      vi.spyOn(empleadoService, 'addEmpleadoToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ pedido });
      comp.ngOnInit();

      expect(empleadoService.query).toHaveBeenCalled();
      expect(empleadoService.addEmpleadoToCollectionIfMissing).toHaveBeenCalledWith(
        empleadoCollection,
        ...additionalEmpleados.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.empleadosSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Cliente query and add missing value', () => {
      const pedido: IPedido = { id: 19016 };
      const cliente: ICliente = { id: 13484 };
      pedido.cliente = cliente;

      const clienteCollection: ICliente[] = [{ id: 13484 }];
      vi.spyOn(clienteService, 'query').mockReturnValue(of(new HttpResponse({ body: clienteCollection })));
      const additionalClientes = [cliente];
      const expectedCollection: ICliente[] = [...additionalClientes, ...clienteCollection];
      vi.spyOn(clienteService, 'addClienteToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ pedido });
      comp.ngOnInit();

      expect(clienteService.query).toHaveBeenCalled();
      expect(clienteService.addClienteToCollectionIfMissing).toHaveBeenCalledWith(
        clienteCollection,
        ...additionalClientes.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.clientesSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const pedido: IPedido = { id: 19016 };
      const cupon: ICupon = { id: 25083 };
      pedido.cupon = cupon;
      const tiendaRecojo: ITienda = { id: 19776 };
      pedido.tiendaRecojo = tiendaRecojo;
      const atendidoPor: IEmpleado = { id: 11214 };
      pedido.atendidoPor = atendidoPor;
      const cliente: ICliente = { id: 13484 };
      pedido.cliente = cliente;

      activatedRoute.data = of({ pedido });
      comp.ngOnInit();

      expect(comp.cuponsSharedCollection()).toContainEqual(cupon);
      expect(comp.tiendasSharedCollection()).toContainEqual(tiendaRecojo);
      expect(comp.empleadosSharedCollection()).toContainEqual(atendidoPor);
      expect(comp.clientesSharedCollection()).toContainEqual(cliente);
      expect(comp.pedido).toEqual(pedido);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPedido>();
      const pedido = { id: 24162 };
      vi.spyOn(pedidoFormService, 'getPedido').mockReturnValue(pedido);
      vi.spyOn(pedidoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ pedido });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(pedido);
      saveSubject.complete();

      // THEN
      expect(pedidoFormService.getPedido).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(pedidoService.update).toHaveBeenCalledWith(expect.objectContaining(pedido));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IPedido>();
      const pedido = { id: 24162 };
      vi.spyOn(pedidoFormService, 'getPedido').mockReturnValue({ id: null });
      vi.spyOn(pedidoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ pedido: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(pedido);
      saveSubject.complete();

      // THEN
      expect(pedidoFormService.getPedido).toHaveBeenCalled();
      expect(pedidoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IPedido>();
      const pedido = { id: 24162 };
      vi.spyOn(pedidoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ pedido });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(pedidoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareCupon', () => {
      it('should forward to cuponService', () => {
        const entity = { id: 25083 };
        const entity2 = { id: 4085 };
        vi.spyOn(cuponService, 'compareCupon');
        comp.compareCupon(entity, entity2);
        expect(cuponService.compareCupon).toHaveBeenCalledWith(entity, entity2);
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

    describe('compareEmpleado', () => {
      it('should forward to empleadoService', () => {
        const entity = { id: 11214 };
        const entity2 = { id: 25035 };
        vi.spyOn(empleadoService, 'compareEmpleado');
        comp.compareEmpleado(entity, entity2);
        expect(empleadoService.compareEmpleado).toHaveBeenCalledWith(entity, entity2);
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
