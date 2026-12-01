import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IDatoFacturacion, NewDatoFacturacion } from '../dato-facturacion.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IDatoFacturacion for edit and NewDatoFacturacionFormGroupInput for create.
 */
type DatoFacturacionFormGroupInput = IDatoFacturacion | PartialWithRequiredKeyOf<NewDatoFacturacion>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IDatoFacturacion | NewDatoFacturacion> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type DatoFacturacionFormRawValue = FormValueOf<IDatoFacturacion>;

type NewDatoFacturacionFormRawValue = FormValueOf<NewDatoFacturacion>;

type DatoFacturacionFormDefaults = Pick<NewDatoFacturacion, 'id' | 'predeterminado' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type DatoFacturacionFormGroupContent = {
  id: FormControl<DatoFacturacionFormRawValue['id'] | NewDatoFacturacion['id']>;
  ruc: FormControl<DatoFacturacionFormRawValue['ruc']>;
  razonSocial: FormControl<DatoFacturacionFormRawValue['razonSocial']>;
  direccionFiscal: FormControl<DatoFacturacionFormRawValue['direccionFiscal']>;
  predeterminado: FormControl<DatoFacturacionFormRawValue['predeterminado']>;
  activo: FormControl<DatoFacturacionFormRawValue['activo']>;
  createdBy: FormControl<DatoFacturacionFormRawValue['createdBy']>;
  createdDate: FormControl<DatoFacturacionFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<DatoFacturacionFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<DatoFacturacionFormRawValue['lastModifiedDate']>;
  cliente: FormControl<DatoFacturacionFormRawValue['cliente']>;
};

export type DatoFacturacionFormGroup = FormGroup<DatoFacturacionFormGroupContent>;

@Service()
export class DatoFacturacionFormService {
  createDatoFacturacionFormGroup(datoFacturacion?: DatoFacturacionFormGroupInput): DatoFacturacionFormGroup {
    const datoFacturacionRawValue = this.convertDatoFacturacionToDatoFacturacionRawValue({
      ...this.getFormDefaults(),
      ...(datoFacturacion ?? { id: null }),
    });

    return new FormGroup<DatoFacturacionFormGroupContent>({
      id: new FormControl(
        { value: datoFacturacionRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      ruc: new FormControl(datoFacturacionRawValue.ruc, {
        validators: [
          Validators.required,
          Validators.pattern('^(10|20)[0-9]{9}$'), // NOSONAR
        ],
      }),
      razonSocial: new FormControl(datoFacturacionRawValue.razonSocial, {
        validators: [Validators.required, Validators.maxLength(200)],
      }),
      direccionFiscal: new FormControl(datoFacturacionRawValue.direccionFiscal, {
        validators: [Validators.required, Validators.maxLength(250)],
      }),
      predeterminado: new FormControl(datoFacturacionRawValue.predeterminado, {
        validators: [Validators.required],
      }),
      activo: new FormControl(datoFacturacionRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(datoFacturacionRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(datoFacturacionRawValue.createdDate),
      lastModifiedBy: new FormControl(datoFacturacionRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(datoFacturacionRawValue.lastModifiedDate),
      cliente: new FormControl(datoFacturacionRawValue.cliente, {
        validators: [Validators.required],
      }),
    });
  }

  getDatoFacturacion(form: DatoFacturacionFormGroup): IDatoFacturacion | NewDatoFacturacion {
    return this.convertDatoFacturacionRawValueToDatoFacturacion(form.getRawValue());
  }

  resetForm(form: DatoFacturacionFormGroup, datoFacturacion: DatoFacturacionFormGroupInput): void {
    const datoFacturacionRawValue = this.convertDatoFacturacionToDatoFacturacionRawValue({ ...this.getFormDefaults(), ...datoFacturacion });
    form.reset({
      ...datoFacturacionRawValue,
      id: { value: datoFacturacionRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): DatoFacturacionFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      predeterminado: false,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertDatoFacturacionRawValueToDatoFacturacion(
    rawDatoFacturacion: DatoFacturacionFormRawValue | NewDatoFacturacionFormRawValue,
  ): IDatoFacturacion | NewDatoFacturacion {
    return {
      ...rawDatoFacturacion,
      createdDate: dayjs(rawDatoFacturacion.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawDatoFacturacion.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertDatoFacturacionToDatoFacturacionRawValue(
    datoFacturacion: IDatoFacturacion | (Partial<NewDatoFacturacion> & DatoFacturacionFormDefaults),
  ): DatoFacturacionFormRawValue | PartialWithRequiredKeyOf<NewDatoFacturacionFormRawValue> {
    return {
      ...datoFacturacion,
      createdDate: datoFacturacion.createdDate ? datoFacturacion.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: datoFacturacion.lastModifiedDate ? datoFacturacion.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
