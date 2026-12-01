import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { ICarritoItem, NewCarritoItem } from '../carrito-item.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ICarritoItem for edit and NewCarritoItemFormGroupInput for create.
 */
type CarritoItemFormGroupInput = ICarritoItem | PartialWithRequiredKeyOf<NewCarritoItem>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ICarritoItem | NewCarritoItem> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type CarritoItemFormRawValue = FormValueOf<ICarritoItem>;

type NewCarritoItemFormRawValue = FormValueOf<NewCarritoItem>;

type CarritoItemFormDefaults = Pick<NewCarritoItem, 'id' | 'seleccionado' | 'createdDate' | 'lastModifiedDate'>;

type CarritoItemFormGroupContent = {
  id: FormControl<CarritoItemFormRawValue['id'] | NewCarritoItem['id']>;
  cantidad: FormControl<CarritoItemFormRawValue['cantidad']>;
  seleccionado: FormControl<CarritoItemFormRawValue['seleccionado']>;
  estado: FormControl<CarritoItemFormRawValue['estado']>;
  createdBy: FormControl<CarritoItemFormRawValue['createdBy']>;
  createdDate: FormControl<CarritoItemFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<CarritoItemFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<CarritoItemFormRawValue['lastModifiedDate']>;
  producto: FormControl<CarritoItemFormRawValue['producto']>;
  carrito: FormControl<CarritoItemFormRawValue['carrito']>;
};

export type CarritoItemFormGroup = FormGroup<CarritoItemFormGroupContent>;

@Service()
export class CarritoItemFormService {
  createCarritoItemFormGroup(carritoItem?: CarritoItemFormGroupInput): CarritoItemFormGroup {
    const carritoItemRawValue = this.convertCarritoItemToCarritoItemRawValue({
      ...this.getFormDefaults(),
      ...(carritoItem ?? { id: null }),
    });

    return new FormGroup<CarritoItemFormGroupContent>({
      id: new FormControl(
        { value: carritoItemRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      cantidad: new FormControl(carritoItemRawValue.cantidad, {
        validators: [Validators.required, Validators.min(1)],
      }),
      seleccionado: new FormControl(carritoItemRawValue.seleccionado, {
        validators: [Validators.required],
      }),
      estado: new FormControl(carritoItemRawValue.estado, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(carritoItemRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(carritoItemRawValue.createdDate),
      lastModifiedBy: new FormControl(carritoItemRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(carritoItemRawValue.lastModifiedDate),
      producto: new FormControl(carritoItemRawValue.producto, {
        validators: [Validators.required],
      }),
      carrito: new FormControl(carritoItemRawValue.carrito, {
        validators: [Validators.required],
      }),
    });
  }

  getCarritoItem(form: CarritoItemFormGroup): ICarritoItem | NewCarritoItem {
    return this.convertCarritoItemRawValueToCarritoItem(form.getRawValue());
  }

  resetForm(form: CarritoItemFormGroup, carritoItem: CarritoItemFormGroupInput): void {
    const carritoItemRawValue = this.convertCarritoItemToCarritoItemRawValue({ ...this.getFormDefaults(), ...carritoItem });
    form.reset({
      ...carritoItemRawValue,
      id: { value: carritoItemRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): CarritoItemFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      seleccionado: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertCarritoItemRawValueToCarritoItem(
    rawCarritoItem: CarritoItemFormRawValue | NewCarritoItemFormRawValue,
  ): ICarritoItem | NewCarritoItem {
    return {
      ...rawCarritoItem,
      createdDate: dayjs(rawCarritoItem.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawCarritoItem.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertCarritoItemToCarritoItemRawValue(
    carritoItem: ICarritoItem | (Partial<NewCarritoItem> & CarritoItemFormDefaults),
  ): CarritoItemFormRawValue | PartialWithRequiredKeyOf<NewCarritoItemFormRawValue> {
    return {
      ...carritoItem,
      createdDate: carritoItem.createdDate ? carritoItem.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: carritoItem.lastModifiedDate ? carritoItem.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
