import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '@ngx-translate/core';
import { Observable, finalize, map } from 'rxjs';

import { EmpleadoService } from 'app/entities/empleado/service/empleado.service';
import { ICliente } from 'app/entities/cliente/cliente.model';
import { ClienteService } from 'app/entities/cliente/service/cliente.service';
import { ICupon } from 'app/entities/cupon/cupon.model';
import { CuponService } from 'app/entities/cupon/service/cupon.service';
import { IEmpleado } from 'app/entities/empleado/empleado.model';
import { TipoEntrega } from 'app/entities/enumerations/tipo-entrega.model';
import { EstadoPedido } from 'app/entities/enumerations/estado-pedido.model';
import { Moneda } from 'app/entities/enumerations/moneda.model';
import { TipoComprobantePedido } from 'app/entities/enumerations/tipo-comprobante-pedido.model';
import { TiendaService } from 'app/entities/tienda/service/tienda.service';
import { ITienda } from 'app/entities/tienda/tienda.model';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IPedido } from '../pedido.model';
import { PedidoService } from '../service/pedido.service';

import { PedidoFormGroup, PedidoFormService } from './pedido-form.service';

@Component({
  selector: 'jhi-pedido-update',
  templateUrl: './pedido-update.html',
  imports: [TranslateDirective, TranslatePipe, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class PedidoUpdate implements OnInit {
  readonly isSaving = signal(false);
  pedido: IPedido | null = null;
  tipoEntregaValues = Object.keys(TipoEntrega);
  tipoComprobantePedidoValues = Object.keys(TipoComprobantePedido);
  estadoPedidoValues = Object.keys(EstadoPedido);
  monedaValues = Object.keys(Moneda);

  cuponsSharedCollection = signal<ICupon[]>([]);
  tiendasSharedCollection = signal<ITienda[]>([]);
  empleadosSharedCollection = signal<IEmpleado[]>([]);
  clientesSharedCollection = signal<ICliente[]>([]);

  protected pedidoService = inject(PedidoService);
  protected pedidoFormService = inject(PedidoFormService);
  protected cuponService = inject(CuponService);
  protected tiendaService = inject(TiendaService);
  protected empleadoService = inject(EmpleadoService);
  protected clienteService = inject(ClienteService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: PedidoFormGroup = this.pedidoFormService.createPedidoFormGroup();

  compareCupon = (o1: ICupon | null, o2: ICupon | null): boolean => this.cuponService.compareCupon(o1, o2);

  compareTienda = (o1: ITienda | null, o2: ITienda | null): boolean => this.tiendaService.compareTienda(o1, o2);

  compareEmpleado = (o1: IEmpleado | null, o2: IEmpleado | null): boolean => this.empleadoService.compareEmpleado(o1, o2);

  compareCliente = (o1: ICliente | null, o2: ICliente | null): boolean => this.clienteService.compareCliente(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ pedido }) => {
      this.pedido = pedido;
      if (pedido) {
        this.updateForm(pedido);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const pedido = this.pedidoFormService.getPedido(this.editForm);
    if (pedido.id === null) {
      this.subscribeToSaveResponse(this.pedidoService.create(pedido));
    } else {
      this.subscribeToSaveResponse(this.pedidoService.update(pedido));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IPedido | null>): void {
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

  protected updateForm(pedido: IPedido): void {
    this.pedido = pedido;
    this.pedidoFormService.resetForm(this.editForm, pedido);

    this.cuponsSharedCollection.update(cupons => this.cuponService.addCuponToCollectionIfMissing<ICupon>(cupons, pedido.cupon));
    this.tiendasSharedCollection.update(tiendas =>
      this.tiendaService.addTiendaToCollectionIfMissing<ITienda>(tiendas, pedido.tiendaRecojo),
    );
    this.empleadosSharedCollection.update(empleados =>
      this.empleadoService.addEmpleadoToCollectionIfMissing<IEmpleado>(empleados, pedido.atendidoPor),
    );
    this.clientesSharedCollection.update(clientes =>
      this.clienteService.addClienteToCollectionIfMissing<ICliente>(clientes, pedido.cliente),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.cuponService
      .query()
      .pipe(map((res: HttpResponse<ICupon[]>) => res.body ?? []))
      .pipe(map((cupons: ICupon[]) => this.cuponService.addCuponToCollectionIfMissing<ICupon>(cupons, this.pedido?.cupon)))
      .subscribe((cupons: ICupon[]) => this.cuponsSharedCollection.set(cupons));

    this.tiendaService
      .query()
      .pipe(map((res: HttpResponse<ITienda[]>) => res.body ?? []))
      .pipe(map((tiendas: ITienda[]) => this.tiendaService.addTiendaToCollectionIfMissing<ITienda>(tiendas, this.pedido?.tiendaRecojo)))
      .subscribe((tiendas: ITienda[]) => this.tiendasSharedCollection.set(tiendas));

    this.empleadoService
      .query()
      .pipe(map((res: HttpResponse<IEmpleado[]>) => res.body ?? []))
      .pipe(
        map((empleados: IEmpleado[]) =>
          this.empleadoService.addEmpleadoToCollectionIfMissing<IEmpleado>(empleados, this.pedido?.atendidoPor),
        ),
      )
      .subscribe((empleados: IEmpleado[]) => this.empleadosSharedCollection.set(empleados));

    this.clienteService
      .query()
      .pipe(map((res: HttpResponse<ICliente[]>) => res.body ?? []))
      .pipe(map((clientes: ICliente[]) => this.clienteService.addClienteToCollectionIfMissing<ICliente>(clientes, this.pedido?.cliente)))
      .subscribe((clientes: ICliente[]) => this.clientesSharedCollection.set(clientes));
  }
}
