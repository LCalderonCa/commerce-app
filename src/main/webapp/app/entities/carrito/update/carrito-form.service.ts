import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { ICarrito, NewCarrito } from '../carrito.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ICarrito for edit and NewCarritoFormGroupInput for create.
 */
type CarritoFormGroupInput = ICarrito | PartialWithRequiredKeyOf<NewCarrito>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ICarrito | NewCarrito> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type CarritoFormRawValue = FormValueOf<ICarrito>;

type NewCarritoFormRawValue = FormValueOf<NewCarrito>;

type CarritoFormDefaults = Pick<NewCarrito, 'id' | 'createdDate' | 'lastModifiedDate'>;

type CarritoFormGroupContent = {
  id: FormControl<CarritoFormRawValue['id'] | NewCarrito['id']>;
  createdBy: FormControl<CarritoFormRawValue['createdBy']>;
  createdDate: FormControl<CarritoFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<CarritoFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<CarritoFormRawValue['lastModifiedDate']>;
  cliente: FormControl<CarritoFormRawValue['cliente']>;
};

export type CarritoFormGroup = FormGroup<CarritoFormGroupContent>;

@Service()
export class CarritoFormService {
  createCarritoFormGroup(carrito?: CarritoFormGroupInput): CarritoFormGroup {
    const carritoRawValue = this.convertCarritoToCarritoRawValue({
      ...this.getFormDefaults(),
      ...(carrito ?? { id: null }),
    });

    return new FormGroup<CarritoFormGroupContent>({
      id: new FormControl(
        { value: carritoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      createdBy: new FormControl(carritoRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(carritoRawValue.createdDate),
      lastModifiedBy: new FormControl(carritoRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(carritoRawValue.lastModifiedDate),
      cliente: new FormControl(carritoRawValue.cliente, {
        validators: [Validators.required],
      }),
    });
  }

  getCarrito(form: CarritoFormGroup): ICarrito | NewCarrito {
    return this.convertCarritoRawValueToCarrito(form.getRawValue());
  }

  resetForm(form: CarritoFormGroup, carrito: CarritoFormGroupInput): void {
    const carritoRawValue = this.convertCarritoToCarritoRawValue({ ...this.getFormDefaults(), ...carrito });
    form.reset({
      ...carritoRawValue,
      id: { value: carritoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): CarritoFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertCarritoRawValueToCarrito(rawCarrito: CarritoFormRawValue | NewCarritoFormRawValue): ICarrito | NewCarrito {
    return {
      ...rawCarrito,
      createdDate: dayjs(rawCarrito.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawCarrito.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertCarritoToCarritoRawValue(
    carrito: ICarrito | (Partial<NewCarrito> & CarritoFormDefaults),
  ): CarritoFormRawValue | PartialWithRequiredKeyOf<NewCarritoFormRawValue> {
    return {
      ...carrito,
      createdDate: carrito.createdDate ? carrito.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: carrito.lastModifiedDate ? carrito.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
