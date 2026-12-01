import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IEmpleado, NewEmpleado } from '../empleado.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IEmpleado for edit and NewEmpleadoFormGroupInput for create.
 */
type EmpleadoFormGroupInput = IEmpleado | PartialWithRequiredKeyOf<NewEmpleado>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IEmpleado | NewEmpleado> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type EmpleadoFormRawValue = FormValueOf<IEmpleado>;

type NewEmpleadoFormRawValue = FormValueOf<NewEmpleado>;

type EmpleadoFormDefaults = Pick<NewEmpleado, 'id' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type EmpleadoFormGroupContent = {
  id: FormControl<EmpleadoFormRawValue['id'] | NewEmpleado['id']>;
  codigo: FormControl<EmpleadoFormRawValue['codigo']>;
  cargo: FormControl<EmpleadoFormRawValue['cargo']>;
  fechaIngreso: FormControl<EmpleadoFormRawValue['fechaIngreso']>;
  fechaCese: FormControl<EmpleadoFormRawValue['fechaCese']>;
  activo: FormControl<EmpleadoFormRawValue['activo']>;
  createdBy: FormControl<EmpleadoFormRawValue['createdBy']>;
  createdDate: FormControl<EmpleadoFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<EmpleadoFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<EmpleadoFormRawValue['lastModifiedDate']>;
  user: FormControl<EmpleadoFormRawValue['user']>;
  persona: FormControl<EmpleadoFormRawValue['persona']>;
  tienda: FormControl<EmpleadoFormRawValue['tienda']>;
};

export type EmpleadoFormGroup = FormGroup<EmpleadoFormGroupContent>;

@Service()
export class EmpleadoFormService {
  createEmpleadoFormGroup(empleado?: EmpleadoFormGroupInput): EmpleadoFormGroup {
    const empleadoRawValue = this.convertEmpleadoToEmpleadoRawValue({
      ...this.getFormDefaults(),
      ...(empleado ?? { id: null }),
    });

    return new FormGroup<EmpleadoFormGroupContent>({
      id: new FormControl(
        { value: empleadoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      codigo: new FormControl(empleadoRawValue.codigo, {
        validators: [Validators.required, Validators.maxLength(20)],
      }),
      cargo: new FormControl(empleadoRawValue.cargo, {
        validators: [Validators.required],
      }),
      fechaIngreso: new FormControl(empleadoRawValue.fechaIngreso, {
        validators: [Validators.required],
      }),
      fechaCese: new FormControl(empleadoRawValue.fechaCese),
      activo: new FormControl(empleadoRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(empleadoRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(empleadoRawValue.createdDate),
      lastModifiedBy: new FormControl(empleadoRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(empleadoRawValue.lastModifiedDate),
      user: new FormControl(empleadoRawValue.user, {
        validators: [Validators.required],
      }),
      persona: new FormControl(empleadoRawValue.persona, {
        validators: [Validators.required],
      }),
      tienda: new FormControl(empleadoRawValue.tienda),
    });
  }

  getEmpleado(form: EmpleadoFormGroup): IEmpleado | NewEmpleado {
    return this.convertEmpleadoRawValueToEmpleado(form.getRawValue());
  }

  resetForm(form: EmpleadoFormGroup, empleado: EmpleadoFormGroupInput): void {
    const empleadoRawValue = this.convertEmpleadoToEmpleadoRawValue({ ...this.getFormDefaults(), ...empleado });
    form.reset({
      ...empleadoRawValue,
      id: { value: empleadoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): EmpleadoFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertEmpleadoRawValueToEmpleado(rawEmpleado: EmpleadoFormRawValue | NewEmpleadoFormRawValue): IEmpleado | NewEmpleado {
    return {
      ...rawEmpleado,
      createdDate: dayjs(rawEmpleado.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawEmpleado.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertEmpleadoToEmpleadoRawValue(
    empleado: IEmpleado | (Partial<NewEmpleado> & EmpleadoFormDefaults),
  ): EmpleadoFormRawValue | PartialWithRequiredKeyOf<NewEmpleadoFormRawValue> {
    return {
      ...empleado,
      createdDate: empleado.createdDate ? empleado.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: empleado.lastModifiedDate ? empleado.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
