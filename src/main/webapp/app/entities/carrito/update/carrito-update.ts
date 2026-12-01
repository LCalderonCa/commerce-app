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
import { ICarrito } from '../carrito.model';
import { CarritoService } from '../service/carrito.service';

import { CarritoFormGroup, CarritoFormService } from './carrito-form.service';

@Component({
  selector: 'jhi-carrito-update',
  templateUrl: './carrito-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class CarritoUpdate implements OnInit {
  readonly isSaving = signal(false);
  carrito: ICarrito | null = null;

  clientesCollection = signal<ICliente[]>([]);

  protected carritoService = inject(CarritoService);
  protected carritoFormService = inject(CarritoFormService);
  protected clienteService = inject(ClienteService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: CarritoFormGroup = this.carritoFormService.createCarritoFormGroup();

  compareCliente = (o1: ICliente | null, o2: ICliente | null): boolean => this.clienteService.compareCliente(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ carrito }) => {
      this.carrito = carrito;
      if (carrito) {
        this.updateForm(carrito);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const carrito = this.carritoFormService.getCarrito(this.editForm);
    if (carrito.id === null) {
      this.subscribeToSaveResponse(this.carritoService.create(carrito));
    } else {
      this.subscribeToSaveResponse(this.carritoService.update(carrito));
    }
  }

  protected subscribeToSaveResponse(result: Observable<ICarrito | null>): void {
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

  protected updateForm(carrito: ICarrito): void {
    this.carrito = carrito;
    this.carritoFormService.resetForm(this.editForm, carrito);

    this.clientesCollection.set(this.clienteService.addClienteToCollectionIfMissing<ICliente>(this.clientesCollection(), carrito.cliente));
  }

  protected loadRelationshipsOptions(): void {
    this.clienteService
      .query({ 'carritoId.specified': 'false' })
      .pipe(map((res: HttpResponse<ICliente[]>) => res.body ?? []))
      .pipe(map((clientes: ICliente[]) => this.clienteService.addClienteToCollectionIfMissing<ICliente>(clientes, this.carrito?.cliente)))
      .subscribe((clientes: ICliente[]) => this.clientesCollection.set(clientes));
  }
}
