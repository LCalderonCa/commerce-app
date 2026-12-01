import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IPersona, NewPersona } from '../persona.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IPersona for edit and NewPersonaFormGroupInput for create.
 */
type PersonaFormGroupInput = IPersona | PartialWithRequiredKeyOf<NewPersona>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IPersona | NewPersona> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type PersonaFormRawValue = FormValueOf<IPersona>;

type NewPersonaFormRawValue = FormValueOf<NewPersona>;

type PersonaFormDefaults = Pick<NewPersona, 'id' | 'createdDate' | 'lastModifiedDate'>;

type PersonaFormGroupContent = {
  id: FormControl<PersonaFormRawValue['id'] | NewPersona['id']>;
  nombres: FormControl<PersonaFormRawValue['nombres']>;
  apellidos: FormControl<PersonaFormRawValue['apellidos']>;
  fechaNacimiento: FormControl<PersonaFormRawValue['fechaNacimiento']>;
  createdBy: FormControl<PersonaFormRawValue['createdBy']>;
  createdDate: FormControl<PersonaFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<PersonaFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<PersonaFormRawValue['lastModifiedDate']>;
};

export type PersonaFormGroup = FormGroup<PersonaFormGroupContent>;

@Service()
export class PersonaFormService {
  createPersonaFormGroup(persona?: PersonaFormGroupInput): PersonaFormGroup {
    const personaRawValue = this.convertPersonaToPersonaRawValue({
      ...this.getFormDefaults(),
      ...(persona ?? { id: null }),
    });

    return new FormGroup<PersonaFormGroupContent>({
      id: new FormControl(
        { value: personaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nombres: new FormControl(personaRawValue.nombres, {
        validators: [Validators.required, Validators.maxLength(100)],
      }),
      apellidos: new FormControl(personaRawValue.apellidos, {
        validators: [Validators.required, Validators.maxLength(100)],
      }),
      fechaNacimiento: new FormControl(personaRawValue.fechaNacimiento),
      createdBy: new FormControl(personaRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(personaRawValue.createdDate),
      lastModifiedBy: new FormControl(personaRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(personaRawValue.lastModifiedDate),
    });
  }

  getPersona(form: PersonaFormGroup): IPersona | NewPersona {
    return this.convertPersonaRawValueToPersona(form.getRawValue());
  }

  resetForm(form: PersonaFormGroup, persona: PersonaFormGroupInput): void {
    const personaRawValue = this.convertPersonaToPersonaRawValue({ ...this.getFormDefaults(), ...persona });
    form.reset({
      ...personaRawValue,
      id: { value: personaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): PersonaFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertPersonaRawValueToPersona(rawPersona: PersonaFormRawValue | NewPersonaFormRawValue): IPersona | NewPersona {
    return {
      ...rawPersona,
      createdDate: dayjs(rawPersona.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawPersona.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertPersonaToPersonaRawValue(
    persona: IPersona | (Partial<NewPersona> & PersonaFormDefaults),
  ): PersonaFormRawValue | PartialWithRequiredKeyOf<NewPersonaFormRawValue> {
    return {
      ...persona,
      createdDate: persona.createdDate ? persona.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: persona.lastModifiedDate ? persona.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
