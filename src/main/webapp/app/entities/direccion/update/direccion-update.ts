import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { ClienteService } from 'app/entities/cliente/service/cliente.service';
import { UbigeoService } from 'app/entities/ubigeo/service/ubigeo.service';
import { IUbigeo } from 'app/entities/ubigeo/ubigeo.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IDireccion } from '../direccion.model';
import { DireccionService } from '../service/direccion.service';

import { DireccionFormGroup, DireccionFormService } from './direccion-form.service';

@Component({
  selector: 'jhi-direccion-update',
  templateUrl: './direccion-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class DireccionUpdate implements OnInit {
  readonly isSaving = signal(false);
  direccion: IDireccion | null = null;

  ubigeosSharedCollection = signal<IUbigeo[]>([]);
  clientesSharedCollection = signal<ICliente[]>([]);

  protected direccionService = inject(DireccionService);
  protected direccionFormService = inject(DireccionFormService);
  protected ubigeoService = inject(UbigeoService);
  protected clienteService = inject(ClienteService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: DireccionFormGroup = this.direccionFormService.createDireccionFormGroup();

  compareUbigeo = (o1: IUbigeo | null, o2: IUbigeo | null): boolean => this.ubigeoService.compareUbigeo(o1, o2);

  compareCliente = (o1: ICliente | null, o2: ICliente | null): boolean => this.clienteService.compareCliente(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ direccion }) => {
      this.direccion = direccion;
      if (direccion) {
        this.updateForm(direccion);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const direccion = this.direccionFormService.getDireccion(this.editForm);
    if (direccion.id === null) {
      this.subscribeToSaveResponse(this.direccionService.create(direccion));
    } else {
      this.subscribeToSaveResponse(this.direccionService.update(direccion));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IDireccion | null>): void {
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

  protected updateForm(direccion: IDireccion): void {
    this.direccion = direccion;
    this.direccionFormService.resetForm(this.editForm, direccion);

    this.ubigeosSharedCollection.update(ubigeos => this.ubigeoService.addUbigeoToCollectionIfMissing<IUbigeo>(ubigeos, direccion.ubigeo));
    this.clientesSharedCollection.update(clientes =>
      this.clienteService.addClienteToCollectionIfMissing<ICliente>(clientes, direccion.cliente),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.ubigeoService
      .query()
      .pipe(map((res: HttpResponse<IUbigeo[]>) => res.body ?? []))
      .pipe(map((ubigeos: IUbigeo[]) => this.ubigeoService.addUbigeoToCollectionIfMissing<IUbigeo>(ubigeos, this.direccion?.ubigeo)))
      .subscribe((ubigeos: IUbigeo[]) => this.ubigeosSharedCollection.set(ubigeos));

    this.clienteService
      .query()
      .pipe(map((res: HttpResponse<ICliente[]>) => res.body ?? []))
      .pipe(map((clientes: ICliente[]) => this.clienteService.addClienteToCollectionIfMissing<ICliente>(clientes, this.direccion?.cliente)))
      .subscribe((clientes: ICliente[]) => this.clientesSharedCollection.set(clientes));
  }
}
