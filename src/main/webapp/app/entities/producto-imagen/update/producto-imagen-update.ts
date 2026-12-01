import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IProductoImagen } from '../producto-imagen.model';
import { ProductoImagenService } from '../service/producto-imagen.service';

import { ProductoImagenFormGroup, ProductoImagenFormService } from './producto-imagen-form.service';

@Component({
  selector: 'jhi-producto-imagen-update',
  templateUrl: './producto-imagen-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class ProductoImagenUpdate implements OnInit {
  readonly isSaving = signal(false);
  productoImagen: IProductoImagen | null = null;

  productosSharedCollection = signal<IProducto[]>([]);

  protected productoImagenService = inject(ProductoImagenService);
  protected productoImagenFormService = inject(ProductoImagenFormService);
  protected productoService = inject(ProductoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ProductoImagenFormGroup = this.productoImagenFormService.createProductoImagenFormGroup();

  compareProducto = (o1: IProducto | null, o2: IProducto | null): boolean => this.productoService.compareProducto(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ productoImagen }) => {
      this.productoImagen = productoImagen;
      if (productoImagen) {
        this.updateForm(productoImagen);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const productoImagen = this.productoImagenFormService.getProductoImagen(this.editForm);
    if (productoImagen.id === null) {
      this.subscribeToSaveResponse(this.productoImagenService.create(productoImagen));
    } else {
      this.subscribeToSaveResponse(this.productoImagenService.update(productoImagen));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IProductoImagen | null>): void {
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

  protected updateForm(productoImagen: IProductoImagen): void {
    this.productoImagen = productoImagen;
    this.productoImagenFormService.resetForm(this.editForm, productoImagen);

    this.productosSharedCollection.update(productos =>
      this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, productoImagen.producto),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.productoService
      .query()
      .pipe(map((res: HttpResponse<IProducto[]>) => res.body ?? []))
      .pipe(
        map((productos: IProducto[]) =>
          this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, this.productoImagen?.producto),
        ),
      )
      .subscribe((productos: IProducto[]) => this.productosSharedCollection.set(productos));
  }
}
