import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { ICupon, NewCupon } from '../cupon.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ICupon for edit and NewCuponFormGroupInput for create.
 */
type CuponFormGroupInput = ICupon | PartialWithRequiredKeyOf<NewCupon>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ICupon | NewCupon> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type CuponFormRawValue = FormValueOf<ICupon>;

type NewCuponFormRawValue = FormValueOf<NewCupon>;

type CuponFormDefaults = Pick<NewCupon, 'id' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type CuponFormGroupContent = {
  id: FormControl<CuponFormRawValue['id'] | NewCupon['id']>;
  codigo: FormControl<CuponFormRawValue['codigo']>;
  descripcion: FormControl<CuponFormRawValue['descripcion']>;
  tipoDescuento: FormControl<CuponFormRawValue['tipoDescuento']>;
  valor: FormControl<CuponFormRawValue['valor']>;
  montoMinimo: FormControl<CuponFormRawValue['montoMinimo']>;
  fechaInicio: FormControl<CuponFormRawValue['fechaInicio']>;
  fechaFin: FormControl<CuponFormRawValue['fechaFin']>;
  usosMaximos: FormControl<CuponFormRawValue['usosMaximos']>;
  usosPorCliente: FormControl<CuponFormRawValue['usosPorCliente']>;
  activo: FormControl<CuponFormRawValue['activo']>;
  createdBy: FormControl<CuponFormRawValue['createdBy']>;
  createdDate: FormControl<CuponFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<CuponFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<CuponFormRawValue['lastModifiedDate']>;
};

export type CuponFormGroup = FormGroup<CuponFormGroupContent>;

@Service()
export class CuponFormService {
  createCuponFormGroup(cupon?: CuponFormGroupInput): CuponFormGroup {
    const cuponRawValue = this.convertCuponToCuponRawValue({
      ...this.getFormDefaults(),
      ...(cupon ?? { id: null }),
    });

    return new FormGroup<CuponFormGroupContent>({
      id: new FormControl(
        { value: cuponRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      codigo: new FormControl(cuponRawValue.codigo, {
        validators: [Validators.required, Validators.maxLength(30)],
      }),
      descripcion: new FormControl(cuponRawValue.descripcion, {
        validators: [Validators.maxLength(200)],
      }),
      tipoDescuento: new FormControl(cuponRawValue.tipoDescuento, {
        validators: [Validators.required],
      }),
      valor: new FormControl(cuponRawValue.valor, {
        validators: [Validators.required, Validators.min(0)],
      }),
      montoMinimo: new FormControl(cuponRawValue.montoMinimo, {
        validators: [Validators.min(0)],
      }),
      fechaInicio: new FormControl(cuponRawValue.fechaInicio, {
        validators: [Validators.required],
      }),
      fechaFin: new FormControl(cuponRawValue.fechaFin, {
        validators: [Validators.required],
      }),
      usosMaximos: new FormControl(cuponRawValue.usosMaximos, {
        validators: [Validators.min(1)],
      }),
      usosPorCliente: new FormControl(cuponRawValue.usosPorCliente, {
        validators: [Validators.min(1)],
      }),
      activo: new FormControl(cuponRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(cuponRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(cuponRawValue.createdDate),
      lastModifiedBy: new FormControl(cuponRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(cuponRawValue.lastModifiedDate),
    });
  }

  getCupon(form: CuponFormGroup): ICupon | NewCupon {
    return this.convertCuponRawValueToCupon(form.getRawValue());
  }

  resetForm(form: CuponFormGroup, cupon: CuponFormGroupInput): void {
    const cuponRawValue = this.convertCuponToCuponRawValue({ ...this.getFormDefaults(), ...cupon });
    form.reset({
      ...cuponRawValue,
      id: { value: cuponRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): CuponFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertCuponRawValueToCupon(rawCupon: CuponFormRawValue | NewCuponFormRawValue): ICupon | NewCupon {
    return {
      ...rawCupon,
      createdDate: dayjs(rawCupon.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawCupon.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertCuponToCuponRawValue(
    cupon: ICupon | (Partial<NewCupon> & CuponFormDefaults),
  ): CuponFormRawValue | PartialWithRequiredKeyOf<NewCuponFormRawValue> {
    return {
      ...cupon,
      createdDate: cupon.createdDate ? cupon.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: cupon.lastModifiedDate ? cupon.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
