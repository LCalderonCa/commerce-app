import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { TiendaService } from 'app/entities/tienda/service/tienda.service';
import { ITienda } from 'app/entities/tienda/tienda.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IInventario } from '../inventario.model';
import { InventarioService } from '../service/inventario.service';

import { InventarioFormGroup, InventarioFormService } from './inventario-form.service';

@Component({
  selector: 'jhi-inventario-update',
  templateUrl: './inventario-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class InventarioUpdate implements OnInit {
  readonly isSaving = signal(false);
  inventario: IInventario | null = null;

  productosSharedCollection = signal<IProducto[]>([]);
  tiendasSharedCollection = signal<ITienda[]>([]);

  protected inventarioService = inject(InventarioService);
  protected inventarioFormService = inject(InventarioFormService);
  protected productoService = inject(ProductoService);
  protected tiendaService = inject(TiendaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: InventarioFormGroup = this.inventarioFormService.createInventarioFormGroup();

  compareProducto = (o1: IProducto | null, o2: IProducto | null): boolean => this.productoService.compareProducto(o1, o2);

  compareTienda = (o1: ITienda | null, o2: ITienda | null): boolean => this.tiendaService.compareTienda(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ inventario }) => {
      this.inventario = inventario;
      if (inventario) {
        this.updateForm(inventario);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const inventario = this.inventarioFormService.getInventario(this.editForm);
    if (inventario.id === null) {
      this.subscribeToSaveResponse(this.inventarioService.create(inventario));
    } else {
      this.subscribeToSaveResponse(this.inventarioService.update(inventario));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IInventario | null>): void {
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

  protected updateForm(inventario: IInventario): void {
    this.inventario = inventario;
    this.inventarioFormService.resetForm(this.editForm, inventario);

    this.productosSharedCollection.update(productos =>
      this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, inventario.producto),
    );
    this.tiendasSharedCollection.update(tiendas => this.tiendaService.addTiendaToCollectionIfMissing<ITienda>(tiendas, inventario.tienda));
  }

  protected loadRelationshipsOptions(): void {
    this.productoService
      .query()
      .pipe(map((res: HttpResponse<IProducto[]>) => res.body ?? []))
      .pipe(
        map((productos: IProducto[]) =>
          this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, this.inventario?.producto),
        ),
      )
      .subscribe((productos: IProducto[]) => this.productosSharedCollection.set(productos));

    this.tiendaService
      .query()
      .pipe(map((res: HttpResponse<ITienda[]>) => res.body ?? []))
      .pipe(map((tiendas: ITienda[]) => this.tiendaService.addTiendaToCollectionIfMissing<ITienda>(tiendas, this.inventario?.tienda)))
      .subscribe((tiendas: ITienda[]) => this.tiendasSharedCollection.set(tiendas));
  }
}
