import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize, map } from 'rxjs';

import { TipoPrecio } from 'app/entities/enumerations/tipo-precio.model';
import { IPedido } from 'app/entities/pedido/pedido.model';
import { PedidoService } from 'app/entities/pedido/service/pedido.service';
import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IPedidoDetalle } from '../pedido-detalle.model';
import { PedidoDetalleService } from '../service/pedido-detalle.service';

import { PedidoDetalleFormGroup, PedidoDetalleFormService } from './pedido-detalle-form.service';

@Component({
  selector: 'jhi-pedido-detalle-update',
  templateUrl: './pedido-detalle-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class PedidoDetalleUpdate implements OnInit {
  readonly isSaving = signal(false);
  pedidoDetalle: IPedidoDetalle | null = null;
  tipoPrecioValues = Object.keys(TipoPrecio);

  productosSharedCollection = signal<IProducto[]>([]);
  pedidosSharedCollection = signal<IPedido[]>([]);

  protected pedidoDetalleService = inject(PedidoDetalleService);
  protected pedidoDetalleFormService = inject(PedidoDetalleFormService);
  protected productoService = inject(ProductoService);
  protected pedidoService = inject(PedidoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: PedidoDetalleFormGroup = this.pedidoDetalleFormService.createPedidoDetalleFormGroup();

  compareProducto = (o1: IProducto | null, o2: IProducto | null): boolean => this.productoService.compareProducto(o1, o2);

  comparePedido = (o1: IPedido | null, o2: IPedido | null): boolean => this.pedidoService.comparePedido(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ pedidoDetalle }) => {
      this.pedidoDetalle = pedidoDetalle;
      if (pedidoDetalle) {
        this.updateForm(pedidoDetalle);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const pedidoDetalle = this.pedidoDetalleFormService.getPedidoDetalle(this.editForm);
    if (pedidoDetalle.id === null) {
      this.subscribeToSaveResponse(this.pedidoDetalleService.create(pedidoDetalle));
    } else {
      this.subscribeToSaveResponse(this.pedidoDetalleService.update(pedidoDetalle));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IPedidoDetalle | null>): void {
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

  protected updateForm(pedidoDetalle: IPedidoDetalle): void {
    this.pedidoDetalle = pedidoDetalle;
    this.pedidoDetalleFormService.resetForm(this.editForm, pedidoDetalle);

    this.productosSharedCollection.update(productos =>
      this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, pedidoDetalle.producto),
    );
    this.pedidosSharedCollection.update(pedidos =>
      this.pedidoService.addPedidoToCollectionIfMissing<IPedido>(pedidos, pedidoDetalle.pedido),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.productoService
      .query()
      .pipe(map((res: HttpResponse<IProducto[]>) => res.body ?? []))
      .pipe(
        map((productos: IProducto[]) =>
          this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, this.pedidoDetalle?.producto),
        ),
      )
      .subscribe((productos: IProducto[]) => this.productosSharedCollection.set(productos));

    this.pedidoService
      .query()
      .pipe(map((res: HttpResponse<IPedido[]>) => res.body ?? []))
      .pipe(map((pedidos: IPedido[]) => this.pedidoService.addPedidoToCollectionIfMissing<IPedido>(pedidos, this.pedidoDetalle?.pedido)))
      .subscribe((pedidos: IPedido[]) => this.pedidosSharedCollection.set(pedidos));
  }
}
