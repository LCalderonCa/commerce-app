import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IPedidoEstadoHistorial, NewPedidoEstadoHistorial } from '../pedido-estado-historial.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IPedidoEstadoHistorial for edit and NewPedidoEstadoHistorialFormGroupInput for create.
 */
type PedidoEstadoHistorialFormGroupInput = IPedidoEstadoHistorial | PartialWithRequiredKeyOf<NewPedidoEstadoHistorial>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IPedidoEstadoHistorial | NewPedidoEstadoHistorial> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type PedidoEstadoHistorialFormRawValue = FormValueOf<IPedidoEstadoHistorial>;

type NewPedidoEstadoHistorialFormRawValue = FormValueOf<NewPedidoEstadoHistorial>;

type PedidoEstadoHistorialFormDefaults = Pick<NewPedidoEstadoHistorial, 'id' | 'createdDate' | 'lastModifiedDate'>;

type PedidoEstadoHistorialFormGroupContent = {
  id: FormControl<PedidoEstadoHistorialFormRawValue['id'] | NewPedidoEstadoHistorial['id']>;
  estado: FormControl<PedidoEstadoHistorialFormRawValue['estado']>;
  comentario: FormControl<PedidoEstadoHistorialFormRawValue['comentario']>;
  createdBy: FormControl<PedidoEstadoHistorialFormRawValue['createdBy']>;
  createdDate: FormControl<PedidoEstadoHistorialFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<PedidoEstadoHistorialFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<PedidoEstadoHistorialFormRawValue['lastModifiedDate']>;
  pedido: FormControl<PedidoEstadoHistorialFormRawValue['pedido']>;
};

export type PedidoEstadoHistorialFormGroup = FormGroup<PedidoEstadoHistorialFormGroupContent>;

@Service()
export class PedidoEstadoHistorialFormService {
  createPedidoEstadoHistorialFormGroup(pedidoEstadoHistorial?: PedidoEstadoHistorialFormGroupInput): PedidoEstadoHistorialFormGroup {
    const pedidoEstadoHistorialRawValue = this.convertPedidoEstadoHistorialToPedidoEstadoHistorialRawValue({
      ...this.getFormDefaults(),
      ...(pedidoEstadoHistorial ?? { id: null }),
    });

    return new FormGroup<PedidoEstadoHistorialFormGroupContent>({
      id: new FormControl(
        { value: pedidoEstadoHistorialRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      estado: new FormControl(pedidoEstadoHistorialRawValue.estado, {
        validators: [Validators.required],
      }),
      comentario: new FormControl(pedidoEstadoHistorialRawValue.comentario, {
        validators: [Validators.maxLength(500)],
      }),
      createdBy: new FormControl(pedidoEstadoHistorialRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(pedidoEstadoHistorialRawValue.createdDate),
      lastModifiedBy: new FormControl(pedidoEstadoHistorialRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(pedidoEstadoHistorialRawValue.lastModifiedDate),
      pedido: new FormControl(pedidoEstadoHistorialRawValue.pedido, {
        validators: [Validators.required],
      }),
    });
  }

  getPedidoEstadoHistorial(form: PedidoEstadoHistorialFormGroup): IPedidoEstadoHistorial | NewPedidoEstadoHistorial {
    return this.convertPedidoEstadoHistorialRawValueToPedidoEstadoHistorial(form.getRawValue());
  }

  resetForm(form: PedidoEstadoHistorialFormGroup, pedidoEstadoHistorial: PedidoEstadoHistorialFormGroupInput): void {
    const pedidoEstadoHistorialRawValue = this.convertPedidoEstadoHistorialToPedidoEstadoHistorialRawValue({
      ...this.getFormDefaults(),
      ...pedidoEstadoHistorial,
    });
    form.reset({
      ...pedidoEstadoHistorialRawValue,
      id: { value: pedidoEstadoHistorialRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): PedidoEstadoHistorialFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertPedidoEstadoHistorialRawValueToPedidoEstadoHistorial(
    rawPedidoEstadoHistorial: PedidoEstadoHistorialFormRawValue | NewPedidoEstadoHistorialFormRawValue,
  ): IPedidoEstadoHistorial | NewPedidoEstadoHistorial {
    return {
      ...rawPedidoEstadoHistorial,
      createdDate: dayjs(rawPedidoEstadoHistorial.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawPedidoEstadoHistorial.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertPedidoEstadoHistorialToPedidoEstadoHistorialRawValue(
    pedidoEstadoHistorial: IPedidoEstadoHistorial | (Partial<NewPedidoEstadoHistorial> & PedidoEstadoHistorialFormDefaults),
  ): PedidoEstadoHistorialFormRawValue | PartialWithRequiredKeyOf<NewPedidoEstadoHistorialFormRawValue> {
    return {
      ...pedidoEstadoHistorial,
      createdDate: pedidoEstadoHistorial.createdDate ? pedidoEstadoHistorial.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: pedidoEstadoHistorial.lastModifiedDate
        ? pedidoEstadoHistorial.lastModifiedDate.format(DATE_TIME_FORMAT)
        : undefined,
    };
  }
}
