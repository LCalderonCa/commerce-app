import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbInputDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize, map } from 'rxjs';

import { Cargo } from 'app/entities/enumerations/cargo.model';
import { IPersona } from 'app/entities/persona/persona.model';
import { PersonaService } from 'app/entities/persona/service/persona.service';
import { UserService } from 'app/entities/user/service/user.service';
import { IUser } from 'app/entities/user/user.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';

import { IEmpleado } from '../empleado.model';
import { EmpleadoService } from '../service/empleado.service';

import { EmpleadoFormGroup, EmpleadoFormService } from './empleado-form.service';
import { ITienda } from 'app/entities/tienda/tienda.model';
import { TiendaService } from 'app/entities/tienda/service/tienda.service';

@Component({
  selector: 'jhi-empleado-update',
  templateUrl: './empleado-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule, NgbInputDatepicker],
})
export class EmpleadoUpdate implements OnInit {
  readonly isSaving = signal(false);
  empleado: IEmpleado | null = null;
  cargoValues = Object.keys(Cargo);

  usersSharedCollection = signal<IUser[]>([]);
  personasCollection = signal<IPersona[]>([]);
  tiendasSharedCollection = signal<ITienda[]>([]);

  protected empleadoService = inject(EmpleadoService);
  protected empleadoFormService = inject(EmpleadoFormService);
  protected userService = inject(UserService);
  protected personaService = inject(PersonaService);
  protected tiendaService = inject(TiendaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: EmpleadoFormGroup = this.empleadoFormService.createEmpleadoFormGroup();

  compareUser = (o1: IUser | null, o2: IUser | null): boolean => this.userService.compareUser(o1, o2);

  comparePersona = (o1: IPersona | null, o2: IPersona | null): boolean => this.personaService.comparePersona(o1, o2);

  compareTienda = (o1: ITienda | null, o2: ITienda | null): boolean => this.tiendaService.compareTienda(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ empleado }) => {
      this.empleado = empleado;
      if (empleado) {
        this.updateForm(empleado);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const empleado = this.empleadoFormService.getEmpleado(this.editForm);
    if (empleado.id === null) {
      this.subscribeToSaveResponse(this.empleadoService.create(empleado));
    } else {
      this.subscribeToSaveResponse(this.empleadoService.update(empleado));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IEmpleado | null>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving.set(false);
  }

  protected updateForm(empleado: IEmpleado): void {
    this.empleado = empleado;
    this.empleadoFormService.resetForm(this.editForm, empleado);

    this.usersSharedCollection.update(users => this.userService.addUserToCollectionIfMissing<IUser>(users, empleado.user));
    this.personasCollection.set(this.personaService.addPersonaToCollectionIfMissing<IPersona>(this.personasCollection(), empleado.persona));
    this.tiendasSharedCollection.update(tiendas => this.tiendaService.addTiendaToCollectionIfMissing<ITienda>(tiendas, empleado.tienda));
  }

  protected loadRelationshipsOptions(): void {
    this.userService
      .query()
      .pipe(map((res: HttpResponse<IUser[]>) => res.body ?? []))
      .pipe(map((users: IUser[]) => this.userService.addUserToCollectionIfMissing<IUser>(users, this.empleado?.user)))
      .subscribe((users: IUser[]) => this.usersSharedCollection.set(users));

    this.personaService
      .query({ filter: 'empleado-is-null' })
      .pipe(map((res: HttpResponse<IPersona[]>) => res.body ?? []))
      .pipe(map((personas: IPersona[]) => this.personaService.addPersonaToCollectionIfMissing<IPersona>(personas, this.empleado?.persona)))
      .subscribe((personas: IPersona[]) => this.personasCollection.set(personas));

    this.tiendaService
      .query()
      .pipe(map((res: HttpResponse<ITienda[]>) => res.body ?? []))
      .pipe(map((tiendas: ITienda[]) => this.tiendaService.addTiendaToCollectionIfMissing<ITienda>(tiendas, this.empleado?.tienda)))
      .subscribe((tiendas: ITienda[]) => this.tiendasSharedCollection.set(tiendas));
  }
}
