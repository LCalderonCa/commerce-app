import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize, map } from 'rxjs';

import { EstadoPedido } from 'app/entities/enumerations/estado-pedido.model';
import { IPedido } from 'app/entities/pedido/pedido.model';
import { PedidoService } from 'app/entities/pedido/service/pedido.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IPedidoEstadoHistorial } from '../pedido-estado-historial.model';
import { PedidoEstadoHistorialService } from '../service/pedido-estado-historial.service';

import { PedidoEstadoHistorialFormGroup, PedidoEstadoHistorialFormService } from './pedido-estado-historial-form.service';

@Component({
  selector: 'jhi-pedido-estado-historial-update',
  templateUrl: './pedido-estado-historial-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class PedidoEstadoHistorialUpdate implements OnInit {
  readonly isSaving = signal(false);
  pedidoEstadoHistorial: IPedidoEstadoHistorial | null = null;
  estadoPedidoValues = Object.keys(EstadoPedido);

  pedidosSharedCollection = signal<IPedido[]>([]);

  protected pedidoEstadoHistorialService = inject(PedidoEstadoHistorialService);
  protected pedidoEstadoHistorialFormService = inject(PedidoEstadoHistorialFormService);
  protected pedidoService = inject(PedidoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: PedidoEstadoHistorialFormGroup = this.pedidoEstadoHistorialFormService.createPedidoEstadoHistorialFormGroup();

  comparePedido = (o1: IPedido | null, o2: IPedido | null): boolean => this.pedidoService.comparePedido(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ pedidoEstadoHistorial }) => {
      this.pedidoEstadoHistorial = pedidoEstadoHistorial;
      if (pedidoEstadoHistorial) {
        this.updateForm(pedidoEstadoHistorial);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const pedidoEstadoHistorial = this.pedidoEstadoHistorialFormService.getPedidoEstadoHistorial(this.editForm);
    if (pedidoEstadoHistorial.id === null) {
      this.subscribeToSaveResponse(this.pedidoEstadoHistorialService.create(pedidoEstadoHistorial));
    } else {
      this.subscribeToSaveResponse(this.pedidoEstadoHistorialService.update(pedidoEstadoHistorial));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IPedidoEstadoHistorial | null>): void {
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

  protected updateForm(pedidoEstadoHistorial: IPedidoEstadoHistorial): void {
    this.pedidoEstadoHistorial = pedidoEstadoHistorial;
    this.pedidoEstadoHistorialFormService.resetForm(this.editForm, pedidoEstadoHistorial);

    this.pedidosSharedCollection.update(pedidos =>
      this.pedidoService.addPedidoToCollectionIfMissing<IPedido>(pedidos, pedidoEstadoHistorial.pedido),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.pedidoService
      .query()
      .pipe(map((res: HttpResponse<IPedido[]>) => res.body ?? []))
      .pipe(
        map((pedidos: IPedido[]) =>
          this.pedidoService.addPedidoToCollectionIfMissing<IPedido>(pedidos, this.pedidoEstadoHistorial?.pedido),
        ),
      )
      .subscribe((pedidos: IPedido[]) => this.pedidosSharedCollection.set(pedidos));
  }
}
