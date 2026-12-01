import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IResena, NewResena } from '../resena.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IResena for edit and NewResenaFormGroupInput for create.
 */
type ResenaFormGroupInput = IResena | PartialWithRequiredKeyOf<NewResena>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IResena | NewResena> = Omit<T, 'fecha' | 'createdDate' | 'lastModifiedDate'> & {
  fecha?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type ResenaFormRawValue = FormValueOf<IResena>;

type NewResenaFormRawValue = FormValueOf<NewResena>;

type ResenaFormDefaults = Pick<NewResena, 'id' | 'compraVerificada' | 'aprobada' | 'fecha' | 'createdDate' | 'lastModifiedDate'>;

type ResenaFormGroupContent = {
  id: FormControl<ResenaFormRawValue['id'] | NewResena['id']>;
  calificacion: FormControl<ResenaFormRawValue['calificacion']>;
  comentario: FormControl<ResenaFormRawValue['comentario']>;
  compraVerificada: FormControl<ResenaFormRawValue['compraVerificada']>;
  aprobada: FormControl<ResenaFormRawValue['aprobada']>;
  fecha: FormControl<ResenaFormRawValue['fecha']>;
  createdBy: FormControl<ResenaFormRawValue['createdBy']>;
  createdDate: FormControl<ResenaFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<ResenaFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<ResenaFormRawValue['lastModifiedDate']>;
  cliente: FormControl<ResenaFormRawValue['cliente']>;
  producto: FormControl<ResenaFormRawValue['producto']>;
};

export type ResenaFormGroup = FormGroup<ResenaFormGroupContent>;

@Service()
export class ResenaFormService {
  createResenaFormGroup(resena?: ResenaFormGroupInput): ResenaFormGroup {
    const resenaRawValue = this.convertResenaToResenaRawValue({
      ...this.getFormDefaults(),
      ...(resena ?? { id: null }),
    });

    return new FormGroup<ResenaFormGroupContent>({
      id: new FormControl(
        { value: resenaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      calificacion: new FormControl(resenaRawValue.calificacion, {
        validators: [Validators.required, Validators.min(1), Validators.max(5)],
      }),
      comentario: new FormControl(resenaRawValue.comentario, {
        validators: [Validators.maxLength(1000)],
      }),
      compraVerificada: new FormControl(resenaRawValue.compraVerificada, {
        validators: [Validators.required],
      }),
      aprobada: new FormControl(resenaRawValue.aprobada, {
        validators: [Validators.required],
      }),
      fecha: new FormControl(resenaRawValue.fecha, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(resenaRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(resenaRawValue.createdDate),
      lastModifiedBy: new FormControl(resenaRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(resenaRawValue.lastModifiedDate),
      cliente: new FormControl(resenaRawValue.cliente, {
        validators: [Validators.required],
      }),
      producto: new FormControl(resenaRawValue.producto, {
        validators: [Validators.required],
      }),
    });
  }

  getResena(form: ResenaFormGroup): IResena | NewResena {
    return this.convertResenaRawValueToResena(form.getRawValue());
  }

  resetForm(form: ResenaFormGroup, resena: ResenaFormGroupInput): void {
    const resenaRawValue = this.convertResenaToResenaRawValue({ ...this.getFormDefaults(), ...resena });
    form.reset({
      ...resenaRawValue,
      id: { value: resenaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): ResenaFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      compraVerificada: false,
      aprobada: false,
      fecha: currentTime,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertResenaRawValueToResena(rawResena: ResenaFormRawValue | NewResenaFormRawValue): IResena | NewResena {
    return {
      ...rawResena,
      fecha: dayjs(rawResena.fecha, DATE_TIME_FORMAT),
      createdDate: dayjs(rawResena.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawResena.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertResenaToResenaRawValue(
    resena: IResena | (Partial<NewResena> & ResenaFormDefaults),
  ): ResenaFormRawValue | PartialWithRequiredKeyOf<NewResenaFormRawValue> {
    return {
      ...resena,
      fecha: resena.fecha ? resena.fecha.format(DATE_TIME_FORMAT) : undefined,
      createdDate: resena.createdDate ? resena.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: resena.lastModifiedDate ? resena.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
