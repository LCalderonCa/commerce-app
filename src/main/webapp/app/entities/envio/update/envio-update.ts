import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbInputDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize, map } from 'rxjs';

import { IDireccion } from 'app/entities/direccion/direccion.model';
import { DireccionService } from 'app/entities/direccion/service/direccion.service';
import { EstadoEnvio } from 'app/entities/enumerations/estado-envio.model';
import { IPedido } from 'app/entities/pedido/pedido.model';
import { PedidoService } from 'app/entities/pedido/service/pedido.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';

import { IEnvio } from '../envio.model';
import { EnvioService } from '../service/envio.service';

import { EnvioFormGroup, EnvioFormService } from './envio-form.service';

@Component({
  selector: 'jhi-envio-update',
  templateUrl: './envio-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule, NgbInputDatepicker],
})
export class EnvioUpdate implements OnInit {
  readonly isSaving = signal(false);
  envio: IEnvio | null = null;
  estadoEnvioValues = Object.keys(EstadoEnvio);

  pedidosCollection = signal<IPedido[]>([]);
  direccionsSharedCollection = signal<IDireccion[]>([]);

  protected envioService = inject(EnvioService);
  protected envioFormService = inject(EnvioFormService);
  protected pedidoService = inject(PedidoService);
  protected direccionService = inject(DireccionService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: EnvioFormGroup = this.envioFormService.createEnvioFormGroup();

  comparePedido = (o1: IPedido | null, o2: IPedido | null): boolean => this.pedidoService.comparePedido(o1, o2);

  compareDireccion = (o1: IDireccion | null, o2: IDireccion | null): boolean => this.direccionService.compareDireccion(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ envio }) => {
      this.envio = envio;
      if (envio) {
        this.updateForm(envio);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const envio = this.envioFormService.getEnvio(this.editForm);
    if (envio.id === null) {
      this.subscribeToSaveResponse(this.envioService.create(envio));
    } else {
      this.subscribeToSaveResponse(this.envioService.update(envio));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IEnvio | null>): void {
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

  protected updateForm(envio: IEnvio): void {
    this.envio = envio;
    this.envioFormService.resetForm(this.editForm, envio);

    this.pedidosCollection.set(this.pedidoService.addPedidoToCollectionIfMissing<IPedido>(this.pedidosCollection(), envio.pedido));
    this.direccionsSharedCollection.update(direccions =>
      this.direccionService.addDireccionToCollectionIfMissing<IDireccion>(direccions, envio.direccion),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.pedidoService
      .query({ 'envioId.specified': 'false' })
      .pipe(map((res: HttpResponse<IPedido[]>) => res.body ?? []))
      .pipe(map((pedidos: IPedido[]) => this.pedidoService.addPedidoToCollectionIfMissing<IPedido>(pedidos, this.envio?.pedido)))
      .subscribe((pedidos: IPedido[]) => this.pedidosCollection.set(pedidos));

    this.direccionService
      .query()
      .pipe(map((res: HttpResponse<IDireccion[]>) => res.body ?? []))
      .pipe(
        map((direccions: IDireccion[]) =>
          this.direccionService.addDireccionToCollectionIfMissing<IDireccion>(direccions, this.envio?.direccion),
        ),
      )
      .subscribe((direccions: IDireccion[]) => this.direccionsSharedCollection.set(direccions));
  }
}
