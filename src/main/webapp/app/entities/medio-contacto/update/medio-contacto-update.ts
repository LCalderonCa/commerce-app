import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize, map } from 'rxjs';

import { TipoMedioContacto } from 'app/entities/enumerations/tipo-medio-contacto.model';
import { IPersona } from 'app/entities/persona/persona.model';
import { PersonaService } from 'app/entities/persona/service/persona.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IMedioContacto } from '../medio-contacto.model';
import { MedioContactoService } from '../service/medio-contacto.service';

import { MedioContactoFormGroup, MedioContactoFormService } from './medio-contacto-form.service';

@Component({
  selector: 'jhi-medio-contacto-update',
  templateUrl: './medio-contacto-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class MedioContactoUpdate implements OnInit {
  readonly isSaving = signal(false);
  medioContacto: IMedioContacto | null = null;
  tipoMedioContactoValues = Object.keys(TipoMedioContacto);

  personasSharedCollection = signal<IPersona[]>([]);

  protected medioContactoService = inject(MedioContactoService);
  protected medioContactoFormService = inject(MedioContactoFormService);
  protected personaService = inject(PersonaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: MedioContactoFormGroup = this.medioContactoFormService.createMedioContactoFormGroup();

  comparePersona = (o1: IPersona | null, o2: IPersona | null): boolean => this.personaService.comparePersona(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ medioContacto }) => {
      this.medioContacto = medioContacto;
      if (medioContacto) {
        this.updateForm(medioContacto);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const medioContacto = this.medioContactoFormService.getMedioContacto(this.editForm);
    if (medioContacto.id === null) {
      this.subscribeToSaveResponse(this.medioContactoService.create(medioContacto));
    } else {
      this.subscribeToSaveResponse(this.medioContactoService.update(medioContacto));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IMedioContacto | null>): void {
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

  protected updateForm(medioContacto: IMedioContacto): void {
    this.medioContacto = medioContacto;
    this.medioContactoFormService.resetForm(this.editForm, medioContacto);

    this.personasSharedCollection.update(personas =>
      this.personaService.addPersonaToCollectionIfMissing<IPersona>(personas, medioContacto.persona),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.personaService
      .query()
      .pipe(map((res: HttpResponse<IPersona[]>) => res.body ?? []))
      .pipe(
        map((personas: IPersona[]) => this.personaService.addPersonaToCollectionIfMissing<IPersona>(personas, this.medioContacto?.persona)),
      )
      .subscribe((personas: IPersona[]) => this.personasSharedCollection.set(personas));
  }
}
