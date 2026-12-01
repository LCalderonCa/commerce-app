import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize, map } from 'rxjs';

import { ICarrito } from 'app/entities/carrito/carrito.model';
import { CarritoService } from 'app/entities/carrito/service/carrito.service';
import { EstadoItemCarrito } from 'app/entities/enumerations/estado-item-carrito.model';
import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { ICarritoItem } from '../carrito-item.model';
import { CarritoItemService } from '../service/carrito-item.service';

import { CarritoItemFormGroup, CarritoItemFormService } from './carrito-item-form.service';

@Component({
  selector: 'jhi-carrito-item-update',
  templateUrl: './carrito-item-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class CarritoItemUpdate implements OnInit {
  readonly isSaving = signal(false);
  carritoItem: ICarritoItem | null = null;
  estadoItemCarritoValues = Object.keys(EstadoItemCarrito);

  productosSharedCollection = signal<IProducto[]>([]);
  carritosSharedCollection = signal<ICarrito[]>([]);

  protected carritoItemService = inject(CarritoItemService);
  protected carritoItemFormService = inject(CarritoItemFormService);
  protected productoService = inject(ProductoService);
  protected carritoService = inject(CarritoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: CarritoItemFormGroup = this.carritoItemFormService.createCarritoItemFormGroup();

  compareProducto = (o1: IProducto | null, o2: IProducto | null): boolean => this.productoService.compareProducto(o1, o2);

  compareCarrito = (o1: ICarrito | null, o2: ICarrito | null): boolean => this.carritoService.compareCarrito(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ carritoItem }) => {
      this.carritoItem = carritoItem;
      if (carritoItem) {
        this.updateForm(carritoItem);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const carritoItem = this.carritoItemFormService.getCarritoItem(this.editForm);
    if (carritoItem.id === null) {
      this.subscribeToSaveResponse(this.carritoItemService.create(carritoItem));
    } else {
      this.subscribeToSaveResponse(this.carritoItemService.update(carritoItem));
    }
  }

  protected subscribeToSaveResponse(result: Observable<ICarritoItem | null>): void {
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

  protected updateForm(carritoItem: ICarritoItem): void {
    this.carritoItem = carritoItem;
    this.carritoItemFormService.resetForm(this.editForm, carritoItem);

    this.productosSharedCollection.update(productos =>
      this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, carritoItem.producto),
    );
    this.carritosSharedCollection.update(carritos =>
      this.carritoService.addCarritoToCollectionIfMissing<ICarrito>(carritos, carritoItem.carrito),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.productoService
      .query()
      .pipe(map((res: HttpResponse<IProducto[]>) => res.body ?? []))
      .pipe(
        map((productos: IProducto[]) =>
          this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, this.carritoItem?.producto),
        ),
      )
      .subscribe((productos: IProducto[]) => this.productosSharedCollection.set(productos));

    this.carritoService
      .query()
      .pipe(map((res: HttpResponse<ICarrito[]>) => res.body ?? []))
      .pipe(
        map((carritos: ICarrito[]) => this.carritoService.addCarritoToCollectionIfMissing<ICarrito>(carritos, this.carritoItem?.carrito)),
      )
      .subscribe((carritos: ICarrito[]) => this.carritosSharedCollection.set(carritos));
  }
}
