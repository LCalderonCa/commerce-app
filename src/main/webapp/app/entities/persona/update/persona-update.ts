import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbInputDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IPersona } from '../persona.model';
import { PersonaService } from '../service/persona.service';

import { PersonaFormGroup, PersonaFormService } from './persona-form.service';

@Component({
  selector: 'jhi-persona-update',
  templateUrl: './persona-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule, NgbInputDatepicker],
})
export class PersonaUpdate implements OnInit {
  readonly isSaving = signal(false);
  persona: IPersona | null = null;

  protected personaService = inject(PersonaService);
  protected personaFormService = inject(PersonaFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: PersonaFormGroup = this.personaFormService.createPersonaFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ persona }) => {
      this.persona = persona;
      if (persona) {
        this.updateForm(persona);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const persona = this.personaFormService.getPersona(this.editForm);
    if (persona.id === null) {
      this.subscribeToSaveResponse(this.personaService.create(persona));
    } else {
      this.subscribeToSaveResponse(this.personaService.update(persona));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IPersona | null>): void {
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

  protected updateForm(persona: IPersona): void {
    this.persona = persona;
    this.personaFormService.resetForm(this.editForm, persona);
  }
}
