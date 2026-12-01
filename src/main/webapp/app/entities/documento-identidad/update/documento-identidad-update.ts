import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbInputDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize, map } from 'rxjs';

import { TipoDocumento } from 'app/entities/enumerations/tipo-documento.model';
import { IPersona } from 'app/entities/persona/persona.model';
import { PersonaService } from 'app/entities/persona/service/persona.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IDocumentoIdentidad } from '../documento-identidad.model';
import { DocumentoIdentidadService } from '../service/documento-identidad.service';

import { DocumentoIdentidadFormGroup, DocumentoIdentidadFormService } from './documento-identidad-form.service';

@Component({
  selector: 'jhi-documento-identidad-update',
  templateUrl: './documento-identidad-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule, NgbInputDatepicker],
})
export class DocumentoIdentidadUpdate implements OnInit {
  readonly isSaving = signal(false);
  documentoIdentidad: IDocumentoIdentidad | null = null;
  tipoDocumentoValues = Object.keys(TipoDocumento);

  personasSharedCollection = signal<IPersona[]>([]);

  protected documentoIdentidadService = inject(DocumentoIdentidadService);
  protected documentoIdentidadFormService = inject(DocumentoIdentidadFormService);
  protected personaService = inject(PersonaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: DocumentoIdentidadFormGroup = this.documentoIdentidadFormService.createDocumentoIdentidadFormGroup();

  comparePersona = (o1: IPersona | null, o2: IPersona | null): boolean => this.personaService.comparePersona(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ documentoIdentidad }) => {
      this.documentoIdentidad = documentoIdentidad;
      if (documentoIdentidad) {
        this.updateForm(documentoIdentidad);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const documentoIdentidad = this.documentoIdentidadFormService.getDocumentoIdentidad(this.editForm);
    if (documentoIdentidad.id === null) {
      this.subscribeToSaveResponse(this.documentoIdentidadService.create(documentoIdentidad));
    } else {
      this.subscribeToSaveResponse(this.documentoIdentidadService.update(documentoIdentidad));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IDocumentoIdentidad | null>): void {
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

  protected updateForm(documentoIdentidad: IDocumentoIdentidad): void {
    this.documentoIdentidad = documentoIdentidad;
    this.documentoIdentidadFormService.resetForm(this.editForm, documentoIdentidad);

    this.personasSharedCollection.update(personas =>
      this.personaService.addPersonaToCollectionIfMissing<IPersona>(personas, documentoIdentidad.persona),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.personaService
      .query()
      .pipe(map((res: HttpResponse<IPersona[]>) => res.body ?? []))
      .pipe(
        map((personas: IPersona[]) =>
          this.personaService.addPersonaToCollectionIfMissing<IPersona>(personas, this.documentoIdentidad?.persona),
        ),
      )
      .subscribe((personas: IPersona[]) => this.personasSharedCollection.set(personas));
  }
}
