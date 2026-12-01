import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IPedido, NewPedido } from '../pedido.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IPedido for edit and NewPedidoFormGroupInput for create.
 */
type PedidoFormGroupInput = IPedido | PartialWithRequiredKeyOf<NewPedido>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IPedido | NewPedido> = Omit<T, 'fechaPedido' | 'fechaExpiracion' | 'createdDate' | 'lastModifiedDate'> & {
  fechaPedido?: string | null;
  fechaExpiracion?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type PedidoFormRawValue = FormValueOf<IPedido>;

type NewPedidoFormRawValue = FormValueOf<NewPedido>;

type PedidoFormDefaults = Pick<NewPedido, 'id' | 'fechaPedido' | 'fechaExpiracion' | 'createdDate' | 'lastModifiedDate'>;

type PedidoFormGroupContent = {
  id: FormControl<PedidoFormRawValue['id'] | NewPedido['id']>;
  nroPedido: FormControl<PedidoFormRawValue['nroPedido']>;
  tipoEntrega: FormControl<PedidoFormRawValue['tipoEntrega']>;
  tipoComprobante: FormControl<PedidoFormRawValue['tipoComprobante']>;
  estado: FormControl<PedidoFormRawValue['estado']>;
  moneda: FormControl<PedidoFormRawValue['moneda']>;
  subtotal: FormControl<PedidoFormRawValue['subtotal']>;
  descuento: FormControl<PedidoFormRawValue['descuento']>;
  costoEnvio: FormControl<PedidoFormRawValue['costoEnvio']>;
  igv: FormControl<PedidoFormRawValue['igv']>;
  total: FormControl<PedidoFormRawValue['total']>;
  fechaPedido: FormControl<PedidoFormRawValue['fechaPedido']>;
  fechaExpiracion: FormControl<PedidoFormRawValue['fechaExpiracion']>;
  observaciones: FormControl<PedidoFormRawValue['observaciones']>;
  createdBy: FormControl<PedidoFormRawValue['createdBy']>;
  createdDate: FormControl<PedidoFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<PedidoFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<PedidoFormRawValue['lastModifiedDate']>;
  cupon: FormControl<PedidoFormRawValue['cupon']>;
  tiendaRecojo: FormControl<PedidoFormRawValue['tiendaRecojo']>;
  atendidoPor: FormControl<PedidoFormRawValue['atendidoPor']>;
  cliente: FormControl<PedidoFormRawValue['cliente']>;
};

export type PedidoFormGroup = FormGroup<PedidoFormGroupContent>;

@Service()
export class PedidoFormService {
  createPedidoFormGroup(pedido?: PedidoFormGroupInput): PedidoFormGroup {
    const pedidoRawValue = this.convertPedidoToPedidoRawValue({
      ...this.getFormDefaults(),
      ...(pedido ?? { id: null }),
    });

    return new FormGroup<PedidoFormGroupContent>({
      id: new FormControl(
        { value: pedidoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nroPedido: new FormControl(pedidoRawValue.nroPedido, {
        validators: [Validators.required, Validators.maxLength(20)],
      }),
      tipoEntrega: new FormControl(pedidoRawValue.tipoEntrega, {
        validators: [Validators.required],
      }),
      tipoComprobante: new FormControl(pedidoRawValue.tipoComprobante, {
        validators: [Validators.required],
      }),
      estado: new FormControl(pedidoRawValue.estado, {
        validators: [Validators.required],
      }),
      moneda: new FormControl(pedidoRawValue.moneda, {
        validators: [Validators.required],
      }),
      subtotal: new FormControl(pedidoRawValue.subtotal, {
        validators: [Validators.required, Validators.min(0)],
      }),
      descuento: new FormControl(pedidoRawValue.descuento, {
        validators: [Validators.required, Validators.min(0)],
      }),
      costoEnvio: new FormControl(pedidoRawValue.costoEnvio, {
        validators: [Validators.required, Validators.min(0)],
      }),
      igv: new FormControl(pedidoRawValue.igv, {
        validators: [Validators.required, Validators.min(0)],
      }),
      total: new FormControl(pedidoRawValue.total, {
        validators: [Validators.required, Validators.min(0)],
      }),
      fechaPedido: new FormControl(pedidoRawValue.fechaPedido, {
        validators: [Validators.required],
      }),
      fechaExpiracion: new FormControl(pedidoRawValue.fechaExpiracion, {
        validators: [Validators.required],
      }),
      observaciones: new FormControl(pedidoRawValue.observaciones, {
        validators: [Validators.maxLength(500)],
      }),
      createdBy: new FormControl(pedidoRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(pedidoRawValue.createdDate),
      lastModifiedBy: new FormControl(pedidoRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(pedidoRawValue.lastModifiedDate),
      cupon: new FormControl(pedidoRawValue.cupon),
      tiendaRecojo: new FormControl(pedidoRawValue.tiendaRecojo),
      atendidoPor: new FormControl(pedidoRawValue.atendidoPor),
      cliente: new FormControl(pedidoRawValue.cliente, {
        validators: [Validators.required],
      }),
    });
  }

  getPedido(form: PedidoFormGroup): IPedido | NewPedido {
    return this.convertPedidoRawValueToPedido(form.getRawValue());
  }

  resetForm(form: PedidoFormGroup, pedido: PedidoFormGroupInput): void {
    const pedidoRawValue = this.convertPedidoToPedidoRawValue({ ...this.getFormDefaults(), ...pedido });
    form.reset({
      ...pedidoRawValue,
      id: { value: pedidoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): PedidoFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      fechaPedido: currentTime,
      fechaExpiracion: currentTime,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertPedidoRawValueToPedido(rawPedido: PedidoFormRawValue | NewPedidoFormRawValue): IPedido | NewPedido {
    return {
      ...rawPedido,
      fechaPedido: dayjs(rawPedido.fechaPedido, DATE_TIME_FORMAT),
      fechaExpiracion: dayjs(rawPedido.fechaExpiracion, DATE_TIME_FORMAT),
      createdDate: dayjs(rawPedido.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawPedido.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertPedidoToPedidoRawValue(
    pedido: IPedido | (Partial<NewPedido> & PedidoFormDefaults),
  ): PedidoFormRawValue | PartialWithRequiredKeyOf<NewPedidoFormRawValue> {
    return {
      ...pedido,
      fechaPedido: pedido.fechaPedido ? pedido.fechaPedido.format(DATE_TIME_FORMAT) : undefined,
      fechaExpiracion: pedido.fechaExpiracion ? pedido.fechaExpiracion.format(DATE_TIME_FORMAT) : undefined,
      createdDate: pedido.createdDate ? pedido.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: pedido.lastModifiedDate ? pedido.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
