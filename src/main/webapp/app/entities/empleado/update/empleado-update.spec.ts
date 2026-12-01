import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Subject, from, of } from 'rxjs';

import { IPersona } from 'app/entities/persona/persona.model';
import { PersonaService } from 'app/entities/persona/service/persona.service';
import { TiendaService } from 'app/entities/tienda/service/tienda.service';
import { ITienda } from 'app/entities/tienda/tienda.model';
import { UserService } from 'app/entities/user/service/user.service';
import { IUser } from 'app/entities/user/user.model';
import { IEmpleado } from '../empleado.model';
import { EmpleadoService } from '../service/empleado.service';

import { EmpleadoFormService } from './empleado-form.service';
import { EmpleadoUpdate } from './empleado-update';

describe('Empleado Management Update Component', () => {
  let comp: EmpleadoUpdate;
  let fixture: ComponentFixture<EmpleadoUpdate>;
  let activatedRoute: ActivatedRoute;
  let empleadoFormService: EmpleadoFormService;
  let empleadoService: EmpleadoService;
  let userService: UserService;
  let personaService: PersonaService;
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

    fixture = TestBed.createComponent(EmpleadoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    empleadoFormService = TestBed.inject(EmpleadoFormService);
    empleadoService = TestBed.inject(EmpleadoService);
    userService = TestBed.inject(UserService);
    personaService = TestBed.inject(PersonaService);
    tiendaService = TestBed.inject(TiendaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call User query and add missing value', () => {
      const empleado: IEmpleado = { id: 25035 };
      const user: IUser = { id: 3944 };
      empleado.user = user;

      const userCollection: IUser[] = [{ id: 3944 }];
      vi.spyOn(userService, 'query').mockReturnValue(of(new HttpResponse({ body: userCollection })));
      const additionalUsers = [user];
      const expectedCollection: IUser[] = [...additionalUsers, ...userCollection];
      vi.spyOn(userService, 'addUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ empleado });
      comp.ngOnInit();

      expect(userService.query).toHaveBeenCalled();
      expect(userService.addUserToCollectionIfMissing).toHaveBeenCalledWith(
        userCollection,
        ...additionalUsers.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.usersSharedCollection()).toEqual(expectedCollection);
    });

    it('should call persona query and add missing value', () => {
      const empleado: IEmpleado = { id: 25035 };
      const persona: IPersona = { id: 7855 };
      empleado.persona = persona;

      const personaCollection: IPersona[] = [{ id: 7855 }];
      vi.spyOn(personaService, 'query').mockReturnValue(of(new HttpResponse({ body: personaCollection })));
      const expectedCollection: IPersona[] = [persona, ...personaCollection];
      vi.spyOn(personaService, 'addPersonaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ empleado });
      comp.ngOnInit();

      expect(personaService.query).toHaveBeenCalled();
      expect(personaService.addPersonaToCollectionIfMissing).toHaveBeenCalledWith(personaCollection, persona);
      expect(comp.personasCollection()).toEqual(expectedCollection);
    });

    it('should call Tienda query and add missing value', () => {
      const empleado: IEmpleado = { id: 25035 };
      const tienda: ITienda = { id: 19776 };
      empleado.tienda = tienda;

      const tiendaCollection: ITienda[] = [{ id: 19776 }];
      vi.spyOn(tiendaService, 'query').mockReturnValue(of(new HttpResponse({ body: tiendaCollection })));
      const additionalTiendas = [tienda];
      const expectedCollection: ITienda[] = [...additionalTiendas, ...tiendaCollection];
      vi.spyOn(tiendaService, 'addTiendaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ empleado });
      comp.ngOnInit();

      expect(tiendaService.query).toHaveBeenCalled();
      expect(tiendaService.addTiendaToCollectionIfMissing).toHaveBeenCalledWith(
        tiendaCollection,
        ...additionalTiendas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.tiendasSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const empleado: IEmpleado = { id: 25035 };
      const user: IUser = { id: 3944 };
      empleado.user = user;
      const persona: IPersona = { id: 7855 };
      empleado.persona = persona;
      const tienda: ITienda = { id: 19776 };
      empleado.tienda = tienda;

      activatedRoute.data = of({ empleado });
      comp.ngOnInit();

      expect(comp.usersSharedCollection()).toContainEqual(user);
      expect(comp.personasCollection()).toContainEqual(persona);
      expect(comp.tiendasSharedCollection()).toContainEqual(tienda);
      expect(comp.empleado).toEqual(empleado);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IEmpleado>();
      const empleado = { id: 11214 };
      vi.spyOn(empleadoFormService, 'getEmpleado').mockReturnValue(empleado);
      vi.spyOn(empleadoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ empleado });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(empleado);
      saveSubject.complete();

      // THEN
      expect(empleadoFormService.getEmpleado).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(empleadoService.update).toHaveBeenCalledWith(expect.objectContaining(empleado));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IEmpleado>();
      const empleado = { id: 11214 };
      vi.spyOn(empleadoFormService, 'getEmpleado').mockReturnValue({ id: null });
      vi.spyOn(empleadoService, 'create').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ empleado: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(empleado);
      saveSubject.complete();

      // THEN
      expect(empleadoFormService.getEmpleado).toHaveBeenCalled();
      expect(empleadoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IEmpleado>();
      const empleado = { id: 11214 };
      vi.spyOn(empleadoService, 'update').mockReturnValue(saveSubject);
      vi.spyOn(comp, 'previousState');
      activatedRoute.data = of({ empleado });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(empleadoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareUser', () => {
      it('should forward to userService', () => {
        const entity = { id: 3944 };
        const entity2 = { id: 6275 };
        vi.spyOn(userService, 'compareUser');
        comp.compareUser(entity, entity2);
        expect(userService.compareUser).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('comparePersona', () => {
      it('should forward to personaService', () => {
        const entity = { id: 7855 };
        const entity2 = { id: 12253 };
        vi.spyOn(personaService, 'comparePersona');
        comp.comparePersona(entity, entity2);
        expect(personaService.comparePersona).toHaveBeenCalledWith(entity, entity2);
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
