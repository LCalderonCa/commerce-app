import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IPersona } from 'app/entities/persona/persona.model';
import { PersonaService } from 'app/entities/persona/service/persona.service';
import { UserService } from 'app/entities/user/service/user.service';
import { IUser } from 'app/entities/user/user.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { ICliente } from '../cliente.model';
import { ClienteService } from '../service/cliente.service';

import { ClienteFormGroup, ClienteFormService } from './cliente-form.service';

@Component({
  selector: 'jhi-cliente-update',
  templateUrl: './cliente-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class ClienteUpdate implements OnInit {
  readonly isSaving = signal(false);
  cliente: ICliente | null = null;

  usersSharedCollection = signal<IUser[]>([]);
  personasCollection = signal<IPersona[]>([]);

  protected clienteService = inject(ClienteService);
  protected clienteFormService = inject(ClienteFormService);
  protected userService = inject(UserService);
  protected personaService = inject(PersonaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ClienteFormGroup = this.clienteFormService.createClienteFormGroup();

  compareUser = (o1: IUser | null, o2: IUser | null): boolean => this.userService.compareUser(o1, o2);

  comparePersona = (o1: IPersona | null, o2: IPersona | null): boolean => this.personaService.comparePersona(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ cliente }) => {
      this.cliente = cliente;
      if (cliente) {
        this.updateForm(cliente);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const cliente = this.clienteFormService.getCliente(this.editForm);
    if (cliente.id === null) {
      this.subscribeToSaveResponse(this.clienteService.create(cliente));
    } else {
      this.subscribeToSaveResponse(this.clienteService.update(cliente));
    }
  }

  protected subscribeToSaveResponse(result: Observable<ICliente | null>): void {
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

  protected updateForm(cliente: ICliente): void {
    this.cliente = cliente;
    this.clienteFormService.resetForm(this.editForm, cliente);

    this.usersSharedCollection.update(users => this.userService.addUserToCollectionIfMissing<IUser>(users, cliente.user));
    this.personasCollection.set(this.personaService.addPersonaToCollectionIfMissing<IPersona>(this.personasCollection(), cliente.persona));
  }

  protected loadRelationshipsOptions(): void {
    this.userService
      .query()
      .pipe(map((res: HttpResponse<IUser[]>) => res.body ?? []))
      .pipe(map((users: IUser[]) => this.userService.addUserToCollectionIfMissing<IUser>(users, this.cliente?.user)))
      .subscribe((users: IUser[]) => this.usersSharedCollection.set(users));

    this.personaService
      .query({ filter: 'cliente-is-null' })
      .pipe(map((res: HttpResponse<IPersona[]>) => res.body ?? []))
      .pipe(map((personas: IPersona[]) => this.personaService.addPersonaToCollectionIfMissing<IPersona>(personas, this.cliente?.persona)))
      .subscribe((personas: IPersona[]) => this.personasCollection.set(personas));
  }
}
