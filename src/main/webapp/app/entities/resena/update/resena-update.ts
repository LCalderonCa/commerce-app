import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { ClienteService } from 'app/entities/cliente/service/cliente.service';
import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IResena } from '../resena.model';
import { ResenaService } from '../service/resena.service';

import { ResenaFormGroup, ResenaFormService } from './resena-form.service';

@Component({
  selector: 'jhi-resena-update',
  templateUrl: './resena-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class ResenaUpdate implements OnInit {
  readonly isSaving = signal(false);
  resena: IResena | null = null;

  clientesSharedCollection = signal<ICliente[]>([]);
  productosSharedCollection = signal<IProducto[]>([]);

  protected resenaService = inject(ResenaService);
  protected resenaFormService = inject(ResenaFormService);
  protected clienteService = inject(ClienteService);
  protected productoService = inject(ProductoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ResenaFormGroup = this.resenaFormService.createResenaFormGroup();

  compareCliente = (o1: ICliente | null, o2: ICliente | null): boolean => this.clienteService.compareCliente(o1, o2);

  compareProducto = (o1: IProducto | null, o2: IProducto | null): boolean => this.productoService.compareProducto(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ resena }) => {
      this.resena = resena;
      if (resena) {
        this.updateForm(resena);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const resena = this.resenaFormService.getResena(this.editForm);
    if (resena.id === null) {
      this.subscribeToSaveResponse(this.resenaService.create(resena));
    } else {
      this.subscribeToSaveResponse(this.resenaService.update(resena));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IResena | null>): void {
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

  protected updateForm(resena: IResena): void {
    this.resena = resena;
    this.resenaFormService.resetForm(this.editForm, resena);

    this.clientesSharedCollection.update(clientes =>
      this.clienteService.addClienteToCollectionIfMissing<ICliente>(clientes, resena.cliente),
    );
    this.productosSharedCollection.update(productos =>
      this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, resena.producto),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.clienteService
      .query()
      .pipe(map((res: HttpResponse<ICliente[]>) => res.body ?? []))
      .pipe(map((clientes: ICliente[]) => this.clienteService.addClienteToCollectionIfMissing<ICliente>(clientes, this.resena?.cliente)))
      .subscribe((clientes: ICliente[]) => this.clientesSharedCollection.set(clientes));

    this.productoService
      .query()
      .pipe(map((res: HttpResponse<IProducto[]>) => res.body ?? []))
      .pipe(
        map((productos: IProducto[]) => this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, this.resena?.producto)),
      )
      .subscribe((productos: IProducto[]) => this.productosSharedCollection.set(productos));
  }
}
