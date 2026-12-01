import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { ITienda, NewTienda } from '../tienda.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ITienda for edit and NewTiendaFormGroupInput for create.
 */
type TiendaFormGroupInput = ITienda | PartialWithRequiredKeyOf<NewTienda>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ITienda | NewTienda> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type TiendaFormRawValue = FormValueOf<ITienda>;

type NewTiendaFormRawValue = FormValueOf<NewTienda>;

type TiendaFormDefaults = Pick<NewTienda, 'id' | 'permiteRecojo' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type TiendaFormGroupContent = {
  id: FormControl<TiendaFormRawValue['id'] | NewTienda['id']>;
  nombre: FormControl<TiendaFormRawValue['nombre']>;
  direccion: FormControl<TiendaFormRawValue['direccion']>;
  telefono: FormControl<TiendaFormRawValue['telefono']>;
  permiteRecojo: FormControl<TiendaFormRawValue['permiteRecojo']>;
  activo: FormControl<TiendaFormRawValue['activo']>;
  createdBy: FormControl<TiendaFormRawValue['createdBy']>;
  createdDate: FormControl<TiendaFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<TiendaFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<TiendaFormRawValue['lastModifiedDate']>;
  ubigeo: FormControl<TiendaFormRawValue['ubigeo']>;
};

export type TiendaFormGroup = FormGroup<TiendaFormGroupContent>;

@Service()
export class TiendaFormService {
  createTiendaFormGroup(tienda?: TiendaFormGroupInput): TiendaFormGroup {
    const tiendaRawValue = this.convertTiendaToTiendaRawValue({
      ...this.getFormDefaults(),
      ...(tienda ?? { id: null }),
    });

    return new FormGroup<TiendaFormGroupContent>({
      id: new FormControl(
        { value: tiendaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nombre: new FormControl(tiendaRawValue.nombre, {
        validators: [Validators.required, Validators.maxLength(100)],
      }),
      direccion: new FormControl(tiendaRawValue.direccion, {
        validators: [Validators.required, Validators.maxLength(200)],
      }),
      telefono: new FormControl(tiendaRawValue.telefono, {
        validators: [Validators.maxLength(15)],
      }),
      permiteRecojo: new FormControl(tiendaRawValue.permiteRecojo, {
        validators: [Validators.required],
      }),
      activo: new FormControl(tiendaRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(tiendaRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(tiendaRawValue.createdDate),
      lastModifiedBy: new FormControl(tiendaRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(tiendaRawValue.lastModifiedDate),
      ubigeo: new FormControl(tiendaRawValue.ubigeo, {
        validators: [Validators.required],
      }),
    });
  }

  getTienda(form: TiendaFormGroup): ITienda | NewTienda {
    return this.convertTiendaRawValueToTienda(form.getRawValue());
  }

  resetForm(form: TiendaFormGroup, tienda: TiendaFormGroupInput): void {
    const tiendaRawValue = this.convertTiendaToTiendaRawValue({ ...this.getFormDefaults(), ...tienda });
    form.reset({
      ...tiendaRawValue,
      id: { value: tiendaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): TiendaFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      permiteRecojo: false,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertTiendaRawValueToTienda(rawTienda: TiendaFormRawValue | NewTiendaFormRawValue): ITienda | NewTienda {
    return {
      ...rawTienda,
      createdDate: dayjs(rawTienda.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawTienda.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertTiendaToTiendaRawValue(
    tienda: ITienda | (Partial<NewTienda> & TiendaFormDefaults),
  ): TiendaFormRawValue | PartialWithRequiredKeyOf<NewTiendaFormRawValue> {
    return {
      ...tienda,
      createdDate: tienda.createdDate ? tienda.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: tienda.lastModifiedDate ? tienda.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
