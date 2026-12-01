import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IEnvio, NewEnvio } from '../envio.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IEnvio for edit and NewEnvioFormGroupInput for create.
 */
type EnvioFormGroupInput = IEnvio | PartialWithRequiredKeyOf<NewEnvio>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IEnvio | NewEnvio> = Omit<T, 'fechaEntrega' | 'createdDate' | 'lastModifiedDate'> & {
  fechaEntrega?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type EnvioFormRawValue = FormValueOf<IEnvio>;

type NewEnvioFormRawValue = FormValueOf<NewEnvio>;

type EnvioFormDefaults = Pick<NewEnvio, 'id' | 'fechaEntrega' | 'createdDate' | 'lastModifiedDate'>;

type EnvioFormGroupContent = {
  id: FormControl<EnvioFormRawValue['id'] | NewEnvio['id']>;
  courier: FormControl<EnvioFormRawValue['courier']>;
  tracking: FormControl<EnvioFormRawValue['tracking']>;
  estado: FormControl<EnvioFormRawValue['estado']>;
  direccionEntrega: FormControl<EnvioFormRawValue['direccionEntrega']>;
  ubigeoEntrega: FormControl<EnvioFormRawValue['ubigeoEntrega']>;
  referenciaEntrega: FormControl<EnvioFormRawValue['referenciaEntrega']>;
  nombreReceptor: FormControl<EnvioFormRawValue['nombreReceptor']>;
  telefonoReceptor: FormControl<EnvioFormRawValue['telefonoReceptor']>;
  fechaEstimada: FormControl<EnvioFormRawValue['fechaEstimada']>;
  fechaEntrega: FormControl<EnvioFormRawValue['fechaEntrega']>;
  createdBy: FormControl<EnvioFormRawValue['createdBy']>;
  createdDate: FormControl<EnvioFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<EnvioFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<EnvioFormRawValue['lastModifiedDate']>;
  pedido: FormControl<EnvioFormRawValue['pedido']>;
  direccion: FormControl<EnvioFormRawValue['direccion']>;
};

export type EnvioFormGroup = FormGroup<EnvioFormGroupContent>;

@Service()
export class EnvioFormService {
  createEnvioFormGroup(envio?: EnvioFormGroupInput): EnvioFormGroup {
    const envioRawValue = this.convertEnvioToEnvioRawValue({
      ...this.getFormDefaults(),
      ...(envio ?? { id: null }),
    });

    return new FormGroup<EnvioFormGroupContent>({
      id: new FormControl(
        { value: envioRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      courier: new FormControl(envioRawValue.courier, {
        validators: [Validators.maxLength(80)],
      }),
      tracking: new FormControl(envioRawValue.tracking, {
        validators: [Validators.maxLength(100)],
      }),
      estado: new FormControl(envioRawValue.estado, {
        validators: [Validators.required],
      }),
      direccionEntrega: new FormControl(envioRawValue.direccionEntrega, {
        validators: [Validators.required, Validators.maxLength(200)],
      }),
      ubigeoEntrega: new FormControl(envioRawValue.ubigeoEntrega, {
        validators: [Validators.required, Validators.maxLength(6)],
      }),
      referenciaEntrega: new FormControl(envioRawValue.referenciaEntrega, {
        validators: [Validators.maxLength(200)],
      }),
      nombreReceptor: new FormControl(envioRawValue.nombreReceptor, {
        validators: [Validators.required, Validators.maxLength(100)],
      }),
      telefonoReceptor: new FormControl(envioRawValue.telefonoReceptor, {
        validators: [Validators.required, Validators.maxLength(15)],
      }),
      fechaEstimada: new FormControl(envioRawValue.fechaEstimada),
      fechaEntrega: new FormControl(envioRawValue.fechaEntrega),
      createdBy: new FormControl(envioRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(envioRawValue.createdDate),
      lastModifiedBy: new FormControl(envioRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(envioRawValue.lastModifiedDate),
      pedido: new FormControl(envioRawValue.pedido, {
        validators: [Validators.required],
      }),
      direccion: new FormControl(envioRawValue.direccion),
    });
  }

  getEnvio(form: EnvioFormGroup): IEnvio | NewEnvio {
    return this.convertEnvioRawValueToEnvio(form.getRawValue());
  }

  resetForm(form: EnvioFormGroup, envio: EnvioFormGroupInput): void {
    const envioRawValue = this.convertEnvioToEnvioRawValue({ ...this.getFormDefaults(), ...envio });
    form.reset({
      ...envioRawValue,
      id: { value: envioRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): EnvioFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      fechaEntrega: currentTime,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertEnvioRawValueToEnvio(rawEnvio: EnvioFormRawValue | NewEnvioFormRawValue): IEnvio | NewEnvio {
    return {
      ...rawEnvio,
      fechaEntrega: dayjs(rawEnvio.fechaEntrega, DATE_TIME_FORMAT),
      createdDate: dayjs(rawEnvio.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawEnvio.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertEnvioToEnvioRawValue(
    envio: IEnvio | (Partial<NewEnvio> & EnvioFormDefaults),
  ): EnvioFormRawValue | PartialWithRequiredKeyOf<NewEnvioFormRawValue> {
    return {
      ...envio,
      fechaEntrega: envio.fechaEntrega ? envio.fechaEntrega.format(DATE_TIME_FORMAT) : undefined,
      createdDate: envio.createdDate ? envio.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: envio.lastModifiedDate ? envio.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
