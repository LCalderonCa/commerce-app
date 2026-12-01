import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IInventario, NewInventario } from '../inventario.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IInventario for edit and NewInventarioFormGroupInput for create.
 */
type InventarioFormGroupInput = IInventario | PartialWithRequiredKeyOf<NewInventario>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IInventario | NewInventario> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type InventarioFormRawValue = FormValueOf<IInventario>;

type NewInventarioFormRawValue = FormValueOf<NewInventario>;

type InventarioFormDefaults = Pick<NewInventario, 'id' | 'createdDate' | 'lastModifiedDate'>;

type InventarioFormGroupContent = {
  id: FormControl<InventarioFormRawValue['id'] | NewInventario['id']>;
  stock: FormControl<InventarioFormRawValue['stock']>;
  stockReservado: FormControl<InventarioFormRawValue['stockReservado']>;
  stockMinimo: FormControl<InventarioFormRawValue['stockMinimo']>;
  createdBy: FormControl<InventarioFormRawValue['createdBy']>;
  createdDate: FormControl<InventarioFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<InventarioFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<InventarioFormRawValue['lastModifiedDate']>;
  producto: FormControl<InventarioFormRawValue['producto']>;
  tienda: FormControl<InventarioFormRawValue['tienda']>;
};

export type InventarioFormGroup = FormGroup<InventarioFormGroupContent>;

@Service()
export class InventarioFormService {
  createInventarioFormGroup(inventario?: InventarioFormGroupInput): InventarioFormGroup {
    const inventarioRawValue = this.convertInventarioToInventarioRawValue({
      ...this.getFormDefaults(),
      ...(inventario ?? { id: null }),
    });

    return new FormGroup<InventarioFormGroupContent>({
      id: new FormControl(
        { value: inventarioRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      stock: new FormControl(inventarioRawValue.stock, {
        validators: [Validators.required, Validators.min(0)],
      }),
      stockReservado: new FormControl(inventarioRawValue.stockReservado, {
        validators: [Validators.required, Validators.min(0)],
      }),
      stockMinimo: new FormControl(inventarioRawValue.stockMinimo, {
        validators: [Validators.min(0)],
      }),
      createdBy: new FormControl(inventarioRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(inventarioRawValue.createdDate),
      lastModifiedBy: new FormControl(inventarioRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(inventarioRawValue.lastModifiedDate),
      producto: new FormControl(inventarioRawValue.producto, {
        validators: [Validators.required],
      }),
      tienda: new FormControl(inventarioRawValue.tienda, {
        validators: [Validators.required],
      }),
    });
  }

  getInventario(form: InventarioFormGroup): IInventario | NewInventario {
    return this.convertInventarioRawValueToInventario(form.getRawValue());
  }

  resetForm(form: InventarioFormGroup, inventario: InventarioFormGroupInput): void {
    const inventarioRawValue = this.convertInventarioToInventarioRawValue({ ...this.getFormDefaults(), ...inventario });
    form.reset({
      ...inventarioRawValue,
      id: { value: inventarioRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): InventarioFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertInventarioRawValueToInventario(
    rawInventario: InventarioFormRawValue | NewInventarioFormRawValue,
  ): IInventario | NewInventario {
    return {
      ...rawInventario,
      createdDate: dayjs(rawInventario.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawInventario.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertInventarioToInventarioRawValue(
    inventario: IInventario | (Partial<NewInventario> & InventarioFormDefaults),
  ): InventarioFormRawValue | PartialWithRequiredKeyOf<NewInventarioFormRawValue> {
    return {
      ...inventario,
      createdDate: inventario.createdDate ? inventario.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: inventario.lastModifiedDate ? inventario.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
