import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IPedidoDetalle, NewPedidoDetalle } from '../pedido-detalle.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IPedidoDetalle for edit and NewPedidoDetalleFormGroupInput for create.
 */
type PedidoDetalleFormGroupInput = IPedidoDetalle | PartialWithRequiredKeyOf<NewPedidoDetalle>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IPedidoDetalle | NewPedidoDetalle> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type PedidoDetalleFormRawValue = FormValueOf<IPedidoDetalle>;

type NewPedidoDetalleFormRawValue = FormValueOf<NewPedidoDetalle>;

type PedidoDetalleFormDefaults = Pick<NewPedidoDetalle, 'id' | 'createdDate' | 'lastModifiedDate'>;

type PedidoDetalleFormGroupContent = {
  id: FormControl<PedidoDetalleFormRawValue['id'] | NewPedidoDetalle['id']>;
  skuProducto: FormControl<PedidoDetalleFormRawValue['skuProducto']>;
  nombreProducto: FormControl<PedidoDetalleFormRawValue['nombreProducto']>;
  cantidad: FormControl<PedidoDetalleFormRawValue['cantidad']>;
  tipoPrecio: FormControl<PedidoDetalleFormRawValue['tipoPrecio']>;
  precioUnitario: FormControl<PedidoDetalleFormRawValue['precioUnitario']>;
  descuento: FormControl<PedidoDetalleFormRawValue['descuento']>;
  subtotal: FormControl<PedidoDetalleFormRawValue['subtotal']>;
  createdBy: FormControl<PedidoDetalleFormRawValue['createdBy']>;
  createdDate: FormControl<PedidoDetalleFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<PedidoDetalleFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<PedidoDetalleFormRawValue['lastModifiedDate']>;
  producto: FormControl<PedidoDetalleFormRawValue['producto']>;
  pedido: FormControl<PedidoDetalleFormRawValue['pedido']>;
};

export type PedidoDetalleFormGroup = FormGroup<PedidoDetalleFormGroupContent>;

@Service()
export class PedidoDetalleFormService {
  createPedidoDetalleFormGroup(pedidoDetalle?: PedidoDetalleFormGroupInput): PedidoDetalleFormGroup {
    const pedidoDetalleRawValue = this.convertPedidoDetalleToPedidoDetalleRawValue({
      ...this.getFormDefaults(),
      ...(pedidoDetalle ?? { id: null }),
    });

    return new FormGroup<PedidoDetalleFormGroupContent>({
      id: new FormControl(
        { value: pedidoDetalleRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      skuProducto: new FormControl(pedidoDetalleRawValue.skuProducto, {
        validators: [Validators.required, Validators.maxLength(30)],
      }),
      nombreProducto: new FormControl(pedidoDetalleRawValue.nombreProducto, {
        validators: [Validators.required, Validators.maxLength(200)],
      }),
      cantidad: new FormControl(pedidoDetalleRawValue.cantidad, {
        validators: [Validators.required, Validators.min(1)],
      }),
      tipoPrecio: new FormControl(pedidoDetalleRawValue.tipoPrecio, {
        validators: [Validators.required],
      }),
      precioUnitario: new FormControl(pedidoDetalleRawValue.precioUnitario, {
        validators: [Validators.required, Validators.min(0)],
      }),
      descuento: new FormControl(pedidoDetalleRawValue.descuento, {
        validators: [Validators.required, Validators.min(0)],
      }),
      subtotal: new FormControl(pedidoDetalleRawValue.subtotal, {
        validators: [Validators.required, Validators.min(0)],
      }),
      createdBy: new FormControl(pedidoDetalleRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(pedidoDetalleRawValue.createdDate),
      lastModifiedBy: new FormControl(pedidoDetalleRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(pedidoDetalleRawValue.lastModifiedDate),
      producto: new FormControl(pedidoDetalleRawValue.producto, {
        validators: [Validators.required],
      }),
      pedido: new FormControl(pedidoDetalleRawValue.pedido, {
        validators: [Validators.required],
      }),
    });
  }

  getPedidoDetalle(form: PedidoDetalleFormGroup): IPedidoDetalle | NewPedidoDetalle {
    return this.convertPedidoDetalleRawValueToPedidoDetalle(form.getRawValue());
  }

  resetForm(form: PedidoDetalleFormGroup, pedidoDetalle: PedidoDetalleFormGroupInput): void {
    const pedidoDetalleRawValue = this.convertPedidoDetalleToPedidoDetalleRawValue({ ...this.getFormDefaults(), ...pedidoDetalle });
    form.reset({
      ...pedidoDetalleRawValue,
      id: { value: pedidoDetalleRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): PedidoDetalleFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertPedidoDetalleRawValueToPedidoDetalle(
    rawPedidoDetalle: PedidoDetalleFormRawValue | NewPedidoDetalleFormRawValue,
  ): IPedidoDetalle | NewPedidoDetalle {
    return {
      ...rawPedidoDetalle,
      createdDate: dayjs(rawPedidoDetalle.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawPedidoDetalle.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertPedidoDetalleToPedidoDetalleRawValue(
    pedidoDetalle: IPedidoDetalle | (Partial<NewPedidoDetalle> & PedidoDetalleFormDefaults),
  ): PedidoDetalleFormRawValue | PartialWithRequiredKeyOf<NewPedidoDetalleFormRawValue> {
    return {
      ...pedidoDetalle,
      createdDate: pedidoDetalle.createdDate ? pedidoDetalle.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: pedidoDetalle.lastModifiedDate ? pedidoDetalle.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
