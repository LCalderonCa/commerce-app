import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IDireccion, NewDireccion } from '../direccion.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IDireccion for edit and NewDireccionFormGroupInput for create.
 */
type DireccionFormGroupInput = IDireccion | PartialWithRequiredKeyOf<NewDireccion>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IDireccion | NewDireccion> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type DireccionFormRawValue = FormValueOf<IDireccion>;

type NewDireccionFormRawValue = FormValueOf<NewDireccion>;

type DireccionFormDefaults = Pick<NewDireccion, 'id' | 'predeterminada' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type DireccionFormGroupContent = {
  id: FormControl<DireccionFormRawValue['id'] | NewDireccion['id']>;
  alias: FormControl<DireccionFormRawValue['alias']>;
  direccion: FormControl<DireccionFormRawValue['direccion']>;
  referencia: FormControl<DireccionFormRawValue['referencia']>;
  nombreContacto: FormControl<DireccionFormRawValue['nombreContacto']>;
  telefonoContacto: FormControl<DireccionFormRawValue['telefonoContacto']>;
  predeterminada: FormControl<DireccionFormRawValue['predeterminada']>;
  activo: FormControl<DireccionFormRawValue['activo']>;
  createdBy: FormControl<DireccionFormRawValue['createdBy']>;
  createdDate: FormControl<DireccionFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<DireccionFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<DireccionFormRawValue['lastModifiedDate']>;
  ubigeo: FormControl<DireccionFormRawValue['ubigeo']>;
  cliente: FormControl<DireccionFormRawValue['cliente']>;
};

export type DireccionFormGroup = FormGroup<DireccionFormGroupContent>;

@Service()
export class DireccionFormService {
  createDireccionFormGroup(direccion?: DireccionFormGroupInput): DireccionFormGroup {
    const direccionRawValue = this.convertDireccionToDireccionRawValue({
      ...this.getFormDefaults(),
      ...(direccion ?? { id: null }),
    });

    return new FormGroup<DireccionFormGroupContent>({
      id: new FormControl(
        { value: direccionRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      alias: new FormControl(direccionRawValue.alias, {
        validators: [Validators.required, Validators.maxLength(30)],
      }),
      direccion: new FormControl(direccionRawValue.direccion, {
        validators: [Validators.required, Validators.maxLength(200)],
      }),
      referencia: new FormControl(direccionRawValue.referencia, {
        validators: [Validators.maxLength(200)],
      }),
      nombreContacto: new FormControl(direccionRawValue.nombreContacto, {
        validators: [Validators.maxLength(100)],
      }),
      telefonoContacto: new FormControl(direccionRawValue.telefonoContacto, {
        validators: [Validators.maxLength(15)],
      }),
      predeterminada: new FormControl(direccionRawValue.predeterminada, {
        validators: [Validators.required],
      }),
      activo: new FormControl(direccionRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(direccionRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(direccionRawValue.createdDate),
      lastModifiedBy: new FormControl(direccionRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(direccionRawValue.lastModifiedDate),
      ubigeo: new FormControl(direccionRawValue.ubigeo, {
        validators: [Validators.required],
      }),
      cliente: new FormControl(direccionRawValue.cliente, {
        validators: [Validators.required],
      }),
    });
  }

  getDireccion(form: DireccionFormGroup): IDireccion | NewDireccion {
    return this.convertDireccionRawValueToDireccion(form.getRawValue());
  }

  resetForm(form: DireccionFormGroup, direccion: DireccionFormGroupInput): void {
    const direccionRawValue = this.convertDireccionToDireccionRawValue({ ...this.getFormDefaults(), ...direccion });
    form.reset({
      ...direccionRawValue,
      id: { value: direccionRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): DireccionFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      predeterminada: false,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertDireccionRawValueToDireccion(rawDireccion: DireccionFormRawValue | NewDireccionFormRawValue): IDireccion | NewDireccion {
    return {
      ...rawDireccion,
      createdDate: dayjs(rawDireccion.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawDireccion.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertDireccionToDireccionRawValue(
    direccion: IDireccion | (Partial<NewDireccion> & DireccionFormDefaults),
  ): DireccionFormRawValue | PartialWithRequiredKeyOf<NewDireccionFormRawValue> {
    return {
      ...direccion,
      createdDate: direccion.createdDate ? direccion.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: direccion.lastModifiedDate ? direccion.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
