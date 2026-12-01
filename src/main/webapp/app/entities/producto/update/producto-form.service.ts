import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IProducto, NewProducto } from '../producto.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IProducto for edit and NewProductoFormGroupInput for create.
 */
type ProductoFormGroupInput = IProducto | PartialWithRequiredKeyOf<NewProducto>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IProducto | NewProducto> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type ProductoFormRawValue = FormValueOf<IProducto>;

type NewProductoFormRawValue = FormValueOf<NewProducto>;

type ProductoFormDefaults = Pick<NewProducto, 'id' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type ProductoFormGroupContent = {
  id: FormControl<ProductoFormRawValue['id'] | NewProducto['id']>;
  sku: FormControl<ProductoFormRawValue['sku']>;
  nombre: FormControl<ProductoFormRawValue['nombre']>;
  slug: FormControl<ProductoFormRawValue['slug']>;
  modelo: FormControl<ProductoFormRawValue['modelo']>;
  descripcion: FormControl<ProductoFormRawValue['descripcion']>;
  especificaciones: FormControl<ProductoFormRawValue['especificaciones']>;
  precioLista: FormControl<ProductoFormRawValue['precioLista']>;
  precioOferta: FormControl<ProductoFormRawValue['precioOferta']>;
  pesoKg: FormControl<ProductoFormRawValue['pesoKg']>;
  garantiaMeses: FormControl<ProductoFormRawValue['garantiaMeses']>;
  activo: FormControl<ProductoFormRawValue['activo']>;
  createdBy: FormControl<ProductoFormRawValue['createdBy']>;
  createdDate: FormControl<ProductoFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<ProductoFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<ProductoFormRawValue['lastModifiedDate']>;
  categoria: FormControl<ProductoFormRawValue['categoria']>;
  marca: FormControl<ProductoFormRawValue['marca']>;
};

export type ProductoFormGroup = FormGroup<ProductoFormGroupContent>;

@Service()
export class ProductoFormService {
  createProductoFormGroup(producto?: ProductoFormGroupInput): ProductoFormGroup {
    const productoRawValue = this.convertProductoToProductoRawValue({
      ...this.getFormDefaults(),
      ...(producto ?? { id: null }),
    });

    return new FormGroup<ProductoFormGroupContent>({
      id: new FormControl(
        { value: productoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      sku: new FormControl(productoRawValue.sku, {
        validators: [Validators.required, Validators.maxLength(30)],
      }),
      nombre: new FormControl(productoRawValue.nombre, {
        validators: [Validators.required, Validators.maxLength(200)],
      }),
      slug: new FormControl(productoRawValue.slug, {
        validators: [Validators.required, Validators.maxLength(220)],
      }),
      modelo: new FormControl(productoRawValue.modelo, {
        validators: [Validators.maxLength(80)],
      }),
      descripcion: new FormControl(productoRawValue.descripcion, {
        validators: [Validators.maxLength(4000)],
      }),
      especificaciones: new FormControl(productoRawValue.especificaciones, {
        validators: [Validators.maxLength(4000)],
      }),
      precioLista: new FormControl(productoRawValue.precioLista, {
        validators: [Validators.required, Validators.min(0)],
      }),
      precioOferta: new FormControl(productoRawValue.precioOferta, {
        validators: [Validators.min(0)],
      }),
      pesoKg: new FormControl(productoRawValue.pesoKg, {
        validators: [Validators.min(0)],
      }),
      garantiaMeses: new FormControl(productoRawValue.garantiaMeses, {
        validators: [Validators.min(0)],
      }),
      activo: new FormControl(productoRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(productoRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(productoRawValue.createdDate),
      lastModifiedBy: new FormControl(productoRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(productoRawValue.lastModifiedDate),
      categoria: new FormControl(productoRawValue.categoria, {
        validators: [Validators.required],
      }),
      marca: new FormControl(productoRawValue.marca, {
        validators: [Validators.required],
      }),
    });
  }

  getProducto(form: ProductoFormGroup): IProducto | NewProducto {
    return this.convertProductoRawValueToProducto(form.getRawValue());
  }

  resetForm(form: ProductoFormGroup, producto: ProductoFormGroupInput): void {
    const productoRawValue = this.convertProductoToProductoRawValue({ ...this.getFormDefaults(), ...producto });
    form.reset({
      ...productoRawValue,
      id: { value: productoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): ProductoFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertProductoRawValueToProducto(rawProducto: ProductoFormRawValue | NewProductoFormRawValue): IProducto | NewProducto {
    return {
      ...rawProducto,
      createdDate: dayjs(rawProducto.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawProducto.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertProductoToProductoRawValue(
    producto: IProducto | (Partial<NewProducto> & ProductoFormDefaults),
  ): ProductoFormRawValue | PartialWithRequiredKeyOf<NewProductoFormRawValue> {
    return {
      ...producto,
      createdDate: producto.createdDate ? producto.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: producto.lastModifiedDate ? producto.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
