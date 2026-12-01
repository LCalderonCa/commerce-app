import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { ICliente, NewCliente } from '../cliente.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ICliente for edit and NewClienteFormGroupInput for create.
 */
type ClienteFormGroupInput = ICliente | PartialWithRequiredKeyOf<NewCliente>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ICliente | NewCliente> = Omit<T, 'fechaRegistro' | 'createdDate' | 'lastModifiedDate'> & {
  fechaRegistro?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type ClienteFormRawValue = FormValueOf<ICliente>;

type NewClienteFormRawValue = FormValueOf<NewCliente>;

type ClienteFormDefaults = Pick<NewCliente, 'id' | 'fechaRegistro' | 'aceptaPublicidad' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type ClienteFormGroupContent = {
  id: FormControl<ClienteFormRawValue['id'] | NewCliente['id']>;
  codigo: FormControl<ClienteFormRawValue['codigo']>;
  fechaRegistro: FormControl<ClienteFormRawValue['fechaRegistro']>;
  aceptaPublicidad: FormControl<ClienteFormRawValue['aceptaPublicidad']>;
  activo: FormControl<ClienteFormRawValue['activo']>;
  createdBy: FormControl<ClienteFormRawValue['createdBy']>;
  createdDate: FormControl<ClienteFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<ClienteFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<ClienteFormRawValue['lastModifiedDate']>;
  user: FormControl<ClienteFormRawValue['user']>;
  persona: FormControl<ClienteFormRawValue['persona']>;
};

export type ClienteFormGroup = FormGroup<ClienteFormGroupContent>;

@Service()
export class ClienteFormService {
  createClienteFormGroup(cliente?: ClienteFormGroupInput): ClienteFormGroup {
    const clienteRawValue = this.convertClienteToClienteRawValue({
      ...this.getFormDefaults(),
      ...(cliente ?? { id: null }),
    });

    return new FormGroup<ClienteFormGroupContent>({
      id: new FormControl(
        { value: clienteRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      codigo: new FormControl(clienteRawValue.codigo, {
        validators: [Validators.required, Validators.maxLength(20)],
      }),
      fechaRegistro: new FormControl(clienteRawValue.fechaRegistro, {
        validators: [Validators.required],
      }),
      aceptaPublicidad: new FormControl(clienteRawValue.aceptaPublicidad, {
        validators: [Validators.required],
      }),
      activo: new FormControl(clienteRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(clienteRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(clienteRawValue.createdDate),
      lastModifiedBy: new FormControl(clienteRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(clienteRawValue.lastModifiedDate),
      user: new FormControl(clienteRawValue.user, {
        validators: [Validators.required],
      }),
      persona: new FormControl(clienteRawValue.persona, {
        validators: [Validators.required],
      }),
    });
  }

  getCliente(form: ClienteFormGroup): ICliente | NewCliente {
    return this.convertClienteRawValueToCliente(form.getRawValue());
  }

  resetForm(form: ClienteFormGroup, cliente: ClienteFormGroupInput): void {
    const clienteRawValue = this.convertClienteToClienteRawValue({ ...this.getFormDefaults(), ...cliente });
    form.reset({
      ...clienteRawValue,
      id: { value: clienteRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): ClienteFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      fechaRegistro: currentTime,
      aceptaPublicidad: false,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertClienteRawValueToCliente(rawCliente: ClienteFormRawValue | NewClienteFormRawValue): ICliente | NewCliente {
    return {
      ...rawCliente,
      fechaRegistro: dayjs(rawCliente.fechaRegistro, DATE_TIME_FORMAT),
      createdDate: dayjs(rawCliente.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawCliente.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertClienteToClienteRawValue(
    cliente: ICliente | (Partial<NewCliente> & ClienteFormDefaults),
  ): ClienteFormRawValue | PartialWithRequiredKeyOf<NewClienteFormRawValue> {
    return {
      ...cliente,
      fechaRegistro: cliente.fechaRegistro ? cliente.fechaRegistro.format(DATE_TIME_FORMAT) : undefined,
      createdDate: cliente.createdDate ? cliente.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: cliente.lastModifiedDate ? cliente.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
