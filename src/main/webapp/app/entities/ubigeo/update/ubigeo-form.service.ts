import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IUbigeo, NewUbigeo } from '../ubigeo.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IUbigeo for edit and NewUbigeoFormGroupInput for create.
 */
type UbigeoFormGroupInput = IUbigeo | PartialWithRequiredKeyOf<NewUbigeo>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IUbigeo | NewUbigeo> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type UbigeoFormRawValue = FormValueOf<IUbigeo>;

type NewUbigeoFormRawValue = FormValueOf<NewUbigeo>;

type UbigeoFormDefaults = Pick<NewUbigeo, 'id' | 'createdDate' | 'lastModifiedDate'>;

type UbigeoFormGroupContent = {
  id: FormControl<UbigeoFormRawValue['id'] | NewUbigeo['id']>;
  codigo: FormControl<UbigeoFormRawValue['codigo']>;
  departamento: FormControl<UbigeoFormRawValue['departamento']>;
  provincia: FormControl<UbigeoFormRawValue['provincia']>;
  distrito: FormControl<UbigeoFormRawValue['distrito']>;
  createdBy: FormControl<UbigeoFormRawValue['createdBy']>;
  createdDate: FormControl<UbigeoFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<UbigeoFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<UbigeoFormRawValue['lastModifiedDate']>;
};

export type UbigeoFormGroup = FormGroup<UbigeoFormGroupContent>;

@Service()
export class UbigeoFormService {
  createUbigeoFormGroup(ubigeo?: UbigeoFormGroupInput): UbigeoFormGroup {
    const ubigeoRawValue = this.convertUbigeoToUbigeoRawValue({
      ...this.getFormDefaults(),
      ...(ubigeo ?? { id: null }),
    });

    return new FormGroup<UbigeoFormGroupContent>({
      id: new FormControl(
        { value: ubigeoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      codigo: new FormControl(ubigeoRawValue.codigo, {
        validators: [Validators.required, Validators.minLength(6), Validators.maxLength(6)],
      }),
      departamento: new FormControl(ubigeoRawValue.departamento, {
        validators: [Validators.required, Validators.maxLength(50)],
      }),
      provincia: new FormControl(ubigeoRawValue.provincia, {
        validators: [Validators.required, Validators.maxLength(50)],
      }),
      distrito: new FormControl(ubigeoRawValue.distrito, {
        validators: [Validators.required, Validators.maxLength(50)],
      }),
      createdBy: new FormControl(ubigeoRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(ubigeoRawValue.createdDate),
      lastModifiedBy: new FormControl(ubigeoRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(ubigeoRawValue.lastModifiedDate),
    });
  }

  getUbigeo(form: UbigeoFormGroup): IUbigeo | NewUbigeo {
    return this.convertUbigeoRawValueToUbigeo(form.getRawValue());
  }

  resetForm(form: UbigeoFormGroup, ubigeo: UbigeoFormGroupInput): void {
    const ubigeoRawValue = this.convertUbigeoToUbigeoRawValue({ ...this.getFormDefaults(), ...ubigeo });
    form.reset({
      ...ubigeoRawValue,
      id: { value: ubigeoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): UbigeoFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertUbigeoRawValueToUbigeo(rawUbigeo: UbigeoFormRawValue | NewUbigeoFormRawValue): IUbigeo | NewUbigeo {
    return {
      ...rawUbigeo,
      createdDate: dayjs(rawUbigeo.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawUbigeo.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertUbigeoToUbigeoRawValue(
    ubigeo: IUbigeo | (Partial<NewUbigeo> & UbigeoFormDefaults),
  ): UbigeoFormRawValue | PartialWithRequiredKeyOf<NewUbigeoFormRawValue> {
    return {
      ...ubigeo,
      createdDate: ubigeo.createdDate ? ubigeo.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: ubigeo.lastModifiedDate ? ubigeo.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
