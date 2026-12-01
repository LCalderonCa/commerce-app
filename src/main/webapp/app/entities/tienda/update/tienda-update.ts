import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { UbigeoService } from 'app/entities/ubigeo/service/ubigeo.service';
import { IUbigeo } from 'app/entities/ubigeo/ubigeo.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { TiendaService } from '../service/tienda.service';
import { ITienda } from '../tienda.model';

import { TiendaFormGroup, TiendaFormService } from './tienda-form.service';

@Component({
  selector: 'jhi-tienda-update',
  templateUrl: './tienda-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class TiendaUpdate implements OnInit {
  readonly isSaving = signal(false);
  tienda: ITienda | null = null;

  ubigeosSharedCollection = signal<IUbigeo[]>([]);

  protected tiendaService = inject(TiendaService);
  protected tiendaFormService = inject(TiendaFormService);
  protected ubigeoService = inject(UbigeoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: TiendaFormGroup = this.tiendaFormService.createTiendaFormGroup();

  compareUbigeo = (o1: IUbigeo | null, o2: IUbigeo | null): boolean => this.ubigeoService.compareUbigeo(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ tienda }) => {
      this.tienda = tienda;
      if (tienda) {
        this.updateForm(tienda);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const tienda = this.tiendaFormService.getTienda(this.editForm);
    if (tienda.id === null) {
      this.subscribeToSaveResponse(this.tiendaService.create(tienda));
    } else {
      this.subscribeToSaveResponse(this.tiendaService.update(tienda));
    }
  }

  protected subscribeToSaveResponse(result: Observable<ITienda | null>): void {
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

  protected updateForm(tienda: ITienda): void {
    this.tienda = tienda;
    this.tiendaFormService.resetForm(this.editForm, tienda);

    this.ubigeosSharedCollection.update(ubigeos => this.ubigeoService.addUbigeoToCollectionIfMissing<IUbigeo>(ubigeos, tienda.ubigeo));
  }

  protected loadRelationshipsOptions(): void {
    this.ubigeoService
      .query()
      .pipe(map((res: HttpResponse<IUbigeo[]>) => res.body ?? []))
      .pipe(map((ubigeos: IUbigeo[]) => this.ubigeoService.addUbigeoToCollectionIfMissing<IUbigeo>(ubigeos, this.tienda?.ubigeo)))
      .subscribe((ubigeos: IUbigeo[]) => this.ubigeosSharedCollection.set(ubigeos));
  }
}
