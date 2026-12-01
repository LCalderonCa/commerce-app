import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IMedioContacto, NewMedioContacto } from '../medio-contacto.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IMedioContacto for edit and NewMedioContactoFormGroupInput for create.
 */
type MedioContactoFormGroupInput = IMedioContacto | PartialWithRequiredKeyOf<NewMedioContacto>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IMedioContacto | NewMedioContacto> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type MedioContactoFormRawValue = FormValueOf<IMedioContacto>;

type NewMedioContactoFormRawValue = FormValueOf<NewMedioContacto>;

type MedioContactoFormDefaults = Pick<NewMedioContacto, 'id' | 'principal' | 'verificado' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type MedioContactoFormGroupContent = {
  id: FormControl<MedioContactoFormRawValue['id'] | NewMedioContacto['id']>;
  tipo: FormControl<MedioContactoFormRawValue['tipo']>;
  valor: FormControl<MedioContactoFormRawValue['valor']>;
  codigoPais: FormControl<MedioContactoFormRawValue['codigoPais']>;
  anexo: FormControl<MedioContactoFormRawValue['anexo']>;
  principal: FormControl<MedioContactoFormRawValue['principal']>;
  verificado: FormControl<MedioContactoFormRawValue['verificado']>;
  activo: FormControl<MedioContactoFormRawValue['activo']>;
  createdBy: FormControl<MedioContactoFormRawValue['createdBy']>;
  createdDate: FormControl<MedioContactoFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<MedioContactoFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<MedioContactoFormRawValue['lastModifiedDate']>;
  persona: FormControl<MedioContactoFormRawValue['persona']>;
};

export type MedioContactoFormGroup = FormGroup<MedioContactoFormGroupContent>;

@Service()
export class MedioContactoFormService {
  createMedioContactoFormGroup(medioContacto?: MedioContactoFormGroupInput): MedioContactoFormGroup {
    const medioContactoRawValue = this.convertMedioContactoToMedioContactoRawValue({
      ...this.getFormDefaults(),
      ...(medioContacto ?? { id: null }),
    });

    return new FormGroup<MedioContactoFormGroupContent>({
      id: new FormControl(
        { value: medioContactoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      tipo: new FormControl(medioContactoRawValue.tipo, {
        validators: [Validators.required],
      }),
      valor: new FormControl(medioContactoRawValue.valor, {
        validators: [Validators.required, Validators.maxLength(100)],
      }),
      codigoPais: new FormControl(medioContactoRawValue.codigoPais, {
        validators: [Validators.maxLength(4)],
      }),
      anexo: new FormControl(medioContactoRawValue.anexo, {
        validators: [Validators.maxLength(6)],
      }),
      principal: new FormControl(medioContactoRawValue.principal, {
        validators: [Validators.required],
      }),
      verificado: new FormControl(medioContactoRawValue.verificado, {
        validators: [Validators.required],
      }),
      activo: new FormControl(medioContactoRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(medioContactoRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(medioContactoRawValue.createdDate),
      lastModifiedBy: new FormControl(medioContactoRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(medioContactoRawValue.lastModifiedDate),
      persona: new FormControl(medioContactoRawValue.persona, {
        validators: [Validators.required],
      }),
    });
  }

  getMedioContacto(form: MedioContactoFormGroup): IMedioContacto | NewMedioContacto {
    return this.convertMedioContactoRawValueToMedioContacto(form.getRawValue());
  }

  resetForm(form: MedioContactoFormGroup, medioContacto: MedioContactoFormGroupInput): void {
    const medioContactoRawValue = this.convertMedioContactoToMedioContactoRawValue({ ...this.getFormDefaults(), ...medioContacto });
    form.reset({
      ...medioContactoRawValue,
      id: { value: medioContactoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): MedioContactoFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      principal: false,
      verificado: false,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertMedioContactoRawValueToMedioContacto(
    rawMedioContacto: MedioContactoFormRawValue | NewMedioContactoFormRawValue,
  ): IMedioContacto | NewMedioContacto {
    return {
      ...rawMedioContacto,
      createdDate: dayjs(rawMedioContacto.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawMedioContacto.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertMedioContactoToMedioContactoRawValue(
    medioContacto: IMedioContacto | (Partial<NewMedioContacto> & MedioContactoFormDefaults),
  ): MedioContactoFormRawValue | PartialWithRequiredKeyOf<NewMedioContactoFormRawValue> {
    return {
      ...medioContacto,
      createdDate: medioContacto.createdDate ? medioContacto.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: medioContacto.lastModifiedDate ? medioContacto.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
