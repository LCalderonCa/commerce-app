import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IMarca, NewMarca } from '../marca.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IMarca for edit and NewMarcaFormGroupInput for create.
 */
type MarcaFormGroupInput = IMarca | PartialWithRequiredKeyOf<NewMarca>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IMarca | NewMarca> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type MarcaFormRawValue = FormValueOf<IMarca>;

type NewMarcaFormRawValue = FormValueOf<NewMarca>;

type MarcaFormDefaults = Pick<NewMarca, 'id' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type MarcaFormGroupContent = {
  id: FormControl<MarcaFormRawValue['id'] | NewMarca['id']>;
  nombre: FormControl<MarcaFormRawValue['nombre']>;
  logoUrl: FormControl<MarcaFormRawValue['logoUrl']>;
  activo: FormControl<MarcaFormRawValue['activo']>;
  createdBy: FormControl<MarcaFormRawValue['createdBy']>;
  createdDate: FormControl<MarcaFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<MarcaFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<MarcaFormRawValue['lastModifiedDate']>;
};

export type MarcaFormGroup = FormGroup<MarcaFormGroupContent>;

@Service()
export class MarcaFormService {
  createMarcaFormGroup(marca?: MarcaFormGroupInput): MarcaFormGroup {
    const marcaRawValue = this.convertMarcaToMarcaRawValue({
      ...this.getFormDefaults(),
      ...(marca ?? { id: null }),
    });

    return new FormGroup<MarcaFormGroupContent>({
      id: new FormControl(
        { value: marcaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nombre: new FormControl(marcaRawValue.nombre, {
        validators: [Validators.required, Validators.maxLength(80)],
      }),
      logoUrl: new FormControl(marcaRawValue.logoUrl, {
        validators: [Validators.maxLength(500)],
      }),
      activo: new FormControl(marcaRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(marcaRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(marcaRawValue.createdDate),
      lastModifiedBy: new FormControl(marcaRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(marcaRawValue.lastModifiedDate),
    });
  }

  getMarca(form: MarcaFormGroup): IMarca | NewMarca {
    return this.convertMarcaRawValueToMarca(form.getRawValue());
  }

  resetForm(form: MarcaFormGroup, marca: MarcaFormGroupInput): void {
    const marcaRawValue = this.convertMarcaToMarcaRawValue({ ...this.getFormDefaults(), ...marca });
    form.reset({
      ...marcaRawValue,
      id: { value: marcaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): MarcaFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertMarcaRawValueToMarca(rawMarca: MarcaFormRawValue | NewMarcaFormRawValue): IMarca | NewMarca {
    return {
      ...rawMarca,
      createdDate: dayjs(rawMarca.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawMarca.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertMarcaToMarcaRawValue(
    marca: IMarca | (Partial<NewMarca> & MarcaFormDefaults),
  ): MarcaFormRawValue | PartialWithRequiredKeyOf<NewMarcaFormRawValue> {
    return {
      ...marca,
      createdDate: marca.createdDate ? marca.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: marca.lastModifiedDate ? marca.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
