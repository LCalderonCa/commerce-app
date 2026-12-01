import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IProductoImagen, NewProductoImagen } from '../producto-imagen.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IProductoImagen for edit and NewProductoImagenFormGroupInput for create.
 */
type ProductoImagenFormGroupInput = IProductoImagen | PartialWithRequiredKeyOf<NewProductoImagen>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IProductoImagen | NewProductoImagen> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type ProductoImagenFormRawValue = FormValueOf<IProductoImagen>;

type NewProductoImagenFormRawValue = FormValueOf<NewProductoImagen>;

type ProductoImagenFormDefaults = Pick<NewProductoImagen, 'id' | 'createdDate' | 'lastModifiedDate'>;

type ProductoImagenFormGroupContent = {
  id: FormControl<ProductoImagenFormRawValue['id'] | NewProductoImagen['id']>;
  url: FormControl<ProductoImagenFormRawValue['url']>;
  orden: FormControl<ProductoImagenFormRawValue['orden']>;
  createdBy: FormControl<ProductoImagenFormRawValue['createdBy']>;
  createdDate: FormControl<ProductoImagenFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<ProductoImagenFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<ProductoImagenFormRawValue['lastModifiedDate']>;
  producto: FormControl<ProductoImagenFormRawValue['producto']>;
};

export type ProductoImagenFormGroup = FormGroup<ProductoImagenFormGroupContent>;

@Service()
export class ProductoImagenFormService {
  createProductoImagenFormGroup(productoImagen?: ProductoImagenFormGroupInput): ProductoImagenFormGroup {
    const productoImagenRawValue = this.convertProductoImagenToProductoImagenRawValue({
      ...this.getFormDefaults(),
      ...(productoImagen ?? { id: null }),
    });

    return new FormGroup<ProductoImagenFormGroupContent>({
      id: new FormControl(
        { value: productoImagenRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      url: new FormControl(productoImagenRawValue.url, {
        validators: [Validators.required, Validators.maxLength(500)],
      }),
      orden: new FormControl(productoImagenRawValue.orden, {
        validators: [Validators.required, Validators.min(1)],
      }),
      createdBy: new FormControl(productoImagenRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(productoImagenRawValue.createdDate),
      lastModifiedBy: new FormControl(productoImagenRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(productoImagenRawValue.lastModifiedDate),
      producto: new FormControl(productoImagenRawValue.producto, {
        validators: [Validators.required],
      }),
    });
  }

  getProductoImagen(form: ProductoImagenFormGroup): IProductoImagen | NewProductoImagen {
    return this.convertProductoImagenRawValueToProductoImagen(form.getRawValue());
  }

  resetForm(form: ProductoImagenFormGroup, productoImagen: ProductoImagenFormGroupInput): void {
    const productoImagenRawValue = this.convertProductoImagenToProductoImagenRawValue({ ...this.getFormDefaults(), ...productoImagen });
    form.reset({
      ...productoImagenRawValue,
      id: { value: productoImagenRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): ProductoImagenFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertProductoImagenRawValueToProductoImagen(
    rawProductoImagen: ProductoImagenFormRawValue | NewProductoImagenFormRawValue,
  ): IProductoImagen | NewProductoImagen {
    return {
      ...rawProductoImagen,
      createdDate: dayjs(rawProductoImagen.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawProductoImagen.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertProductoImagenToProductoImagenRawValue(
    productoImagen: IProductoImagen | (Partial<NewProductoImagen> & ProductoImagenFormDefaults),
  ): ProductoImagenFormRawValue | PartialWithRequiredKeyOf<NewProductoImagenFormRawValue> {
    return {
      ...productoImagen,
      createdDate: productoImagen.createdDate ? productoImagen.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: productoImagen.lastModifiedDate ? productoImagen.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
