import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IMarca } from '../marca.model';
import { MarcaService } from '../service/marca.service';

import { MarcaFormGroup, MarcaFormService } from './marca-form.service';

@Component({
  selector: 'jhi-marca-update',
  templateUrl: './marca-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class MarcaUpdate implements OnInit {
  readonly isSaving = signal(false);
  marca: IMarca | null = null;

  protected marcaService = inject(MarcaService);
  protected marcaFormService = inject(MarcaFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: MarcaFormGroup = this.marcaFormService.createMarcaFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ marca }) => {
      this.marca = marca;
      if (marca) {
        this.updateForm(marca);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const marca = this.marcaFormService.getMarca(this.editForm);
    if (marca.id === null) {
      this.subscribeToSaveResponse(this.marcaService.create(marca));
    } else {
      this.subscribeToSaveResponse(this.marcaService.update(marca));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IMarca | null>): void {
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

  protected updateForm(marca: IMarca): void {
    this.marca = marca;
    this.marcaFormService.resetForm(this.editForm, marca);
  }
}
