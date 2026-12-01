import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize, map } from 'rxjs';

import { EstadoSunat } from 'app/entities/enumerations/estado-sunat.model';
import { Moneda } from 'app/entities/enumerations/moneda.model';
import { TipoComprobante } from 'app/entities/enumerations/tipo-comprobante.model';
import { IPedido } from 'app/entities/pedido/pedido.model';
import { PedidoService } from 'app/entities/pedido/service/pedido.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IComprobante } from '../comprobante.model';
import { ComprobanteService } from '../service/comprobante.service';

import { ComprobanteFormGroup, ComprobanteFormService } from './comprobante-form.service';

@Component({
  selector: 'jhi-comprobante-update',
  templateUrl: './comprobante-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class ComprobanteUpdate implements OnInit {
  readonly isSaving = signal(false);
  comprobante: IComprobante | null = null;
  tipoComprobanteValues = Object.keys(TipoComprobante);
  monedaValues = Object.keys(Moneda);
  estadoSunatValues = Object.keys(EstadoSunat);

  comprobantesSharedCollection = signal<IComprobante[]>([]);
  pedidosSharedCollection = signal<IPedido[]>([]);

  protected comprobanteService = inject(ComprobanteService);
  protected comprobanteFormService = inject(ComprobanteFormService);
  protected pedidoService = inject(PedidoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ComprobanteFormGroup = this.comprobanteFormService.createComprobanteFormGroup();

  compareComprobante = (o1: IComprobante | null, o2: IComprobante | null): boolean => this.comprobanteService.compareComprobante(o1, o2);

  comparePedido = (o1: IPedido | null, o2: IPedido | null): boolean => this.pedidoService.comparePedido(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ comprobante }) => {
      this.comprobante = comprobante;
      if (comprobante) {
        this.updateForm(comprobante);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const comprobante = this.comprobanteFormService.getComprobante(this.editForm);
    if (comprobante.id === null) {
      this.subscribeToSaveResponse(this.comprobanteService.create(comprobante));
    } else {
      this.subscribeToSaveResponse(this.comprobanteService.update(comprobante));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IComprobante | null>): void {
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

  protected updateForm(comprobante: IComprobante): void {
    this.comprobante = comprobante;
    this.comprobanteFormService.resetForm(this.editForm, comprobante);

    this.comprobantesSharedCollection.update(comprobantes =>
      this.comprobanteService.addComprobanteToCollectionIfMissing<IComprobante>(comprobantes, comprobante.comprobanteReferencia),
    );
    this.pedidosSharedCollection.update(pedidos => this.pedidoService.addPedidoToCollectionIfMissing<IPedido>(pedidos, comprobante.pedido));
  }

  protected loadRelationshipsOptions(): void {
    this.comprobanteService
      .query()
      .pipe(map((res: HttpResponse<IComprobante[]>) => res.body ?? []))
      .pipe(
        map((comprobantes: IComprobante[]) =>
          this.comprobanteService.addComprobanteToCollectionIfMissing<IComprobante>(comprobantes, this.comprobante?.comprobanteReferencia),
        ),
      )
      .subscribe((comprobantes: IComprobante[]) => this.comprobantesSharedCollection.set(comprobantes));

    this.pedidoService
      .query()
      .pipe(map((res: HttpResponse<IPedido[]>) => res.body ?? []))
      .pipe(map((pedidos: IPedido[]) => this.pedidoService.addPedidoToCollectionIfMissing<IPedido>(pedidos, this.comprobante?.pedido)))
      .subscribe((pedidos: IPedido[]) => this.pedidosSharedCollection.set(pedidos));
  }
}
