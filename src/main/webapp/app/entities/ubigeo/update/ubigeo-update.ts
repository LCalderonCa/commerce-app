import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { UbigeoService } from '../service/ubigeo.service';
import { IUbigeo } from '../ubigeo.model';

import { UbigeoFormGroup, UbigeoFormService } from './ubigeo-form.service';

@Component({
  selector: 'jhi-ubigeo-update',
  templateUrl: './ubigeo-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class UbigeoUpdate implements OnInit {
  readonly isSaving = signal(false);
  ubigeo: IUbigeo | null = null;

  protected ubigeoService = inject(UbigeoService);
  protected ubigeoFormService = inject(UbigeoFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: UbigeoFormGroup = this.ubigeoFormService.createUbigeoFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ ubigeo }) => {
      this.ubigeo = ubigeo;
      if (ubigeo) {
        this.updateForm(ubigeo);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const ubigeo = this.ubigeoFormService.getUbigeo(this.editForm);
    if (ubigeo.id === null) {
      this.subscribeToSaveResponse(this.ubigeoService.create(ubigeo));
    } else {
      this.subscribeToSaveResponse(this.ubigeoService.update(ubigeo));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IUbigeo | null>): void {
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

  protected updateForm(ubigeo: IUbigeo): void {
    this.ubigeo = ubigeo;
    this.ubigeoFormService.resetForm(this.editForm, ubigeo);
  }
}
