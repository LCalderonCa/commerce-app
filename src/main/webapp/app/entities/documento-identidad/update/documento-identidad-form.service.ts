import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IDocumentoIdentidad, NewDocumentoIdentidad } from '../documento-identidad.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IDocumentoIdentidad for edit and NewDocumentoIdentidadFormGroupInput for create.
 */
type DocumentoIdentidadFormGroupInput = IDocumentoIdentidad | PartialWithRequiredKeyOf<NewDocumentoIdentidad>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IDocumentoIdentidad | NewDocumentoIdentidad> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type DocumentoIdentidadFormRawValue = FormValueOf<IDocumentoIdentidad>;

type NewDocumentoIdentidadFormRawValue = FormValueOf<NewDocumentoIdentidad>;

type DocumentoIdentidadFormDefaults = Pick<NewDocumentoIdentidad, 'id' | 'principal' | 'vigente' | 'createdDate' | 'lastModifiedDate'>;

type DocumentoIdentidadFormGroupContent = {
  id: FormControl<DocumentoIdentidadFormRawValue['id'] | NewDocumentoIdentidad['id']>;
  tipoDocumento: FormControl<DocumentoIdentidadFormRawValue['tipoDocumento']>;
  numero: FormControl<DocumentoIdentidadFormRawValue['numero']>;
  fechaVencimiento: FormControl<DocumentoIdentidadFormRawValue['fechaVencimiento']>;
  principal: FormControl<DocumentoIdentidadFormRawValue['principal']>;
  vigente: FormControl<DocumentoIdentidadFormRawValue['vigente']>;
  createdBy: FormControl<DocumentoIdentidadFormRawValue['createdBy']>;
  createdDate: FormControl<DocumentoIdentidadFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<DocumentoIdentidadFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<DocumentoIdentidadFormRawValue['lastModifiedDate']>;
  persona: FormControl<DocumentoIdentidadFormRawValue['persona']>;
};

export type DocumentoIdentidadFormGroup = FormGroup<DocumentoIdentidadFormGroupContent>;

@Service()
export class DocumentoIdentidadFormService {
  createDocumentoIdentidadFormGroup(documentoIdentidad?: DocumentoIdentidadFormGroupInput): DocumentoIdentidadFormGroup {
    const documentoIdentidadRawValue = this.convertDocumentoIdentidadToDocumentoIdentidadRawValue({
      ...this.getFormDefaults(),
      ...(documentoIdentidad ?? { id: null }),
    });

    return new FormGroup<DocumentoIdentidadFormGroupContent>({
      id: new FormControl(
        { value: documentoIdentidadRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      tipoDocumento: new FormControl(documentoIdentidadRawValue.tipoDocumento, {
        validators: [Validators.required],
      }),
      numero: new FormControl(documentoIdentidadRawValue.numero, {
        validators: [Validators.required, Validators.maxLength(15)],
      }),
      fechaVencimiento: new FormControl(documentoIdentidadRawValue.fechaVencimiento),
      principal: new FormControl(documentoIdentidadRawValue.principal, {
        validators: [Validators.required],
      }),
      vigente: new FormControl(documentoIdentidadRawValue.vigente, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(documentoIdentidadRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(documentoIdentidadRawValue.createdDate),
      lastModifiedBy: new FormControl(documentoIdentidadRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(documentoIdentidadRawValue.lastModifiedDate),
      persona: new FormControl(documentoIdentidadRawValue.persona, {
        validators: [Validators.required],
      }),
    });
  }

  getDocumentoIdentidad(form: DocumentoIdentidadFormGroup): IDocumentoIdentidad | NewDocumentoIdentidad {
    return this.convertDocumentoIdentidadRawValueToDocumentoIdentidad(form.getRawValue());
  }

  resetForm(form: DocumentoIdentidadFormGroup, documentoIdentidad: DocumentoIdentidadFormGroupInput): void {
    const documentoIdentidadRawValue = this.convertDocumentoIdentidadToDocumentoIdentidadRawValue({
      ...this.getFormDefaults(),
      ...documentoIdentidad,
    });
    form.reset({
      ...documentoIdentidadRawValue,
      id: { value: documentoIdentidadRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): DocumentoIdentidadFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      principal: false,
      vigente: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertDocumentoIdentidadRawValueToDocumentoIdentidad(
    rawDocumentoIdentidad: DocumentoIdentidadFormRawValue | NewDocumentoIdentidadFormRawValue,
  ): IDocumentoIdentidad | NewDocumentoIdentidad {
    return {
      ...rawDocumentoIdentidad,
      createdDate: dayjs(rawDocumentoIdentidad.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawDocumentoIdentidad.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertDocumentoIdentidadToDocumentoIdentidadRawValue(
    documentoIdentidad: IDocumentoIdentidad | (Partial<NewDocumentoIdentidad> & DocumentoIdentidadFormDefaults),
  ): DocumentoIdentidadFormRawValue | PartialWithRequiredKeyOf<NewDocumentoIdentidadFormRawValue> {
    return {
      ...documentoIdentidad,
      createdDate: documentoIdentidad.createdDate ? documentoIdentidad.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: documentoIdentidad.lastModifiedDate ? documentoIdentidad.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
