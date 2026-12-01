import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbInputDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize } from 'rxjs';

import { TipoDescuento } from 'app/entities/enumerations/tipo-descuento.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { ICupon } from '../cupon.model';
import { CuponService } from '../service/cupon.service';

import { CuponFormGroup, CuponFormService } from './cupon-form.service';

@Component({
  selector: 'jhi-cupon-update',
  templateUrl: './cupon-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule, NgbInputDatepicker],
})
export class CuponUpdate implements OnInit {
  readonly isSaving = signal(false);
  cupon: ICupon | null = null;
  tipoDescuentoValues = Object.keys(TipoDescuento);

  protected cuponService = inject(CuponService);
  protected cuponFormService = inject(CuponFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: CuponFormGroup = this.cuponFormService.createCuponFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ cupon }) => {
      this.cupon = cupon;
      if (cupon) {
        this.updateForm(cupon);
      }
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const cupon = this.cuponFormService.getCupon(this.editForm);
    if (cupon.id === null) {
      this.subscribeToSaveResponse(this.cuponService.create(cupon));
    } else {
      this.subscribeToSaveResponse(this.cuponService.update(cupon));
    }
  }

  protected subscribeToSaveResponse(result: Observable<ICupon | null>): void {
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

  protected updateForm(cupon: ICupon): void {
    this.cupon = cupon;
    this.cuponFormService.resetForm(this.editForm, cupon);
  }
}
