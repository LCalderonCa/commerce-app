import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { ClienteService } from 'app/entities/cliente/service/cliente.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IDatoFacturacion } from '../dato-facturacion.model';
import { DatoFacturacionService } from '../service/dato-facturacion.service';

import { DatoFacturacionFormGroup, DatoFacturacionFormService } from './dato-facturacion-form.service';

@Component({
  selector: 'jhi-dato-facturacion-update',
  templateUrl: './dato-facturacion-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class DatoFacturacionUpdate implements OnInit {
  readonly isSaving = signal(false);
  datoFacturacion: IDatoFacturacion | null = null;

  clientesSharedCollection = signal<ICliente[]>([]);

  protected datoFacturacionService = inject(DatoFacturacionService);
  protected datoFacturacionFormService = inject(DatoFacturacionFormService);
  protected clienteService = inject(ClienteService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: DatoFacturacionFormGroup = this.datoFacturacionFormService.createDatoFacturacionFormGroup();

  compareCliente = (o1: ICliente | null, o2: ICliente | null): boolean => this.clienteService.compareCliente(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ datoFacturacion }) => {
      this.datoFacturacion = datoFacturacion;
      if (datoFacturacion) {
        this.updateForm(datoFacturacion);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const datoFacturacion = this.datoFacturacionFormService.getDatoFacturacion(this.editForm);
    if (datoFacturacion.id === null) {
      this.subscribeToSaveResponse(this.datoFacturacionService.create(datoFacturacion));
    } else {
      this.subscribeToSaveResponse(this.datoFacturacionService.update(datoFacturacion));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IDatoFacturacion | null>): void {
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

  protected updateForm(datoFacturacion: IDatoFacturacion): void {
    this.datoFacturacion = datoFacturacion;
    this.datoFacturacionFormService.resetForm(this.editForm, datoFacturacion);

    this.clientesSharedCollection.update(clientes =>
      this.clienteService.addClienteToCollectionIfMissing<ICliente>(clientes, datoFacturacion.cliente),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.clienteService
      .query()
      .pipe(map((res: HttpResponse<ICliente[]>) => res.body ?? []))
      .pipe(
        map((clientes: ICliente[]) =>
          this.clienteService.addClienteToCollectionIfMissing<ICliente>(clientes, this.datoFacturacion?.cliente),
        ),
      )
      .subscribe((clientes: ICliente[]) => this.clientesSharedCollection.set(clientes));
  }
}
