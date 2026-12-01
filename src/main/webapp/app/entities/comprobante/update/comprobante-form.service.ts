import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { IComprobante, NewComprobante } from '../comprobante.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IComprobante for edit and NewComprobanteFormGroupInput for create.
 */
type ComprobanteFormGroupInput = IComprobante | PartialWithRequiredKeyOf<NewComprobante>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IComprobante | NewComprobante> = Omit<T, 'fechaEmision' | 'createdDate' | 'lastModifiedDate'> & {
  fechaEmision?: string | null;
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type ComprobanteFormRawValue = FormValueOf<IComprobante>;

type NewComprobanteFormRawValue = FormValueOf<NewComprobante>;

type ComprobanteFormDefaults = Pick<NewComprobante, 'id' | 'fechaEmision' | 'createdDate' | 'lastModifiedDate'>;

type ComprobanteFormGroupContent = {
  id: FormControl<ComprobanteFormRawValue['id'] | NewComprobante['id']>;
  tipo: FormControl<ComprobanteFormRawValue['tipo']>;
  serie: FormControl<ComprobanteFormRawValue['serie']>;
  numero: FormControl<ComprobanteFormRawValue['numero']>;
  fechaEmision: FormControl<ComprobanteFormRawValue['fechaEmision']>;
  receptorTipoDocumento: FormControl<ComprobanteFormRawValue['receptorTipoDocumento']>;
  receptorNroDocumento: FormControl<ComprobanteFormRawValue['receptorNroDocumento']>;
  receptorNombre: FormControl<ComprobanteFormRawValue['receptorNombre']>;
  receptorDireccion: FormControl<ComprobanteFormRawValue['receptorDireccion']>;
  moneda: FormControl<ComprobanteFormRawValue['moneda']>;
  opGravada: FormControl<ComprobanteFormRawValue['opGravada']>;
  igv: FormControl<ComprobanteFormRawValue['igv']>;
  total: FormControl<ComprobanteFormRawValue['total']>;
  estadoSunat: FormControl<ComprobanteFormRawValue['estadoSunat']>;
  xmlUrl: FormControl<ComprobanteFormRawValue['xmlUrl']>;
  pdfUrl: FormControl<ComprobanteFormRawValue['pdfUrl']>;
  createdBy: FormControl<ComprobanteFormRawValue['createdBy']>;
  createdDate: FormControl<ComprobanteFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<ComprobanteFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<ComprobanteFormRawValue['lastModifiedDate']>;
  comprobanteReferencia: FormControl<ComprobanteFormRawValue['comprobanteReferencia']>;
  pedido: FormControl<ComprobanteFormRawValue['pedido']>;
};

export type ComprobanteFormGroup = FormGroup<ComprobanteFormGroupContent>;

@Service()
export class ComprobanteFormService {
  createComprobanteFormGroup(comprobante?: ComprobanteFormGroupInput): ComprobanteFormGroup {
    const comprobanteRawValue = this.convertComprobanteToComprobanteRawValue({
      ...this.getFormDefaults(),
      ...(comprobante ?? { id: null }),
    });

    return new FormGroup<ComprobanteFormGroupContent>({
      id: new FormControl(
        { value: comprobanteRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      tipo: new FormControl(comprobanteRawValue.tipo, {
        validators: [Validators.required],
      }),
      serie: new FormControl(comprobanteRawValue.serie, {
        validators: [Validators.required, Validators.minLength(4), Validators.maxLength(4)],
      }),
      numero: new FormControl(comprobanteRawValue.numero, {
        validators: [Validators.required, Validators.min(1)],
      }),
      fechaEmision: new FormControl(comprobanteRawValue.fechaEmision, {
        validators: [Validators.required],
      }),
      receptorTipoDocumento: new FormControl(comprobanteRawValue.receptorTipoDocumento, {
        validators: [Validators.required, Validators.maxLength(10)],
      }),
      receptorNroDocumento: new FormControl(comprobanteRawValue.receptorNroDocumento, {
        validators: [Validators.required, Validators.maxLength(15)],
      }),
      receptorNombre: new FormControl(comprobanteRawValue.receptorNombre, {
        validators: [Validators.required, Validators.maxLength(200)],
      }),
      receptorDireccion: new FormControl(comprobanteRawValue.receptorDireccion, {
        validators: [Validators.maxLength(250)],
      }),
      moneda: new FormControl(comprobanteRawValue.moneda, {
        validators: [Validators.required],
      }),
      opGravada: new FormControl(comprobanteRawValue.opGravada, {
        validators: [Validators.required, Validators.min(0)],
      }),
      igv: new FormControl(comprobanteRawValue.igv, {
        validators: [Validators.required, Validators.min(0)],
      }),
      total: new FormControl(comprobanteRawValue.total, {
        validators: [Validators.required, Validators.min(0)],
      }),
      estadoSunat: new FormControl(comprobanteRawValue.estadoSunat, {
        validators: [Validators.required],
      }),
      xmlUrl: new FormControl(comprobanteRawValue.xmlUrl, {
        validators: [Validators.maxLength(500)],
      }),
      pdfUrl: new FormControl(comprobanteRawValue.pdfUrl, {
        validators: [Validators.maxLength(500)],
      }),
      createdBy: new FormControl(comprobanteRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(comprobanteRawValue.createdDate),
      lastModifiedBy: new FormControl(comprobanteRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(comprobanteRawValue.lastModifiedDate),
      comprobanteReferencia: new FormControl(comprobanteRawValue.comprobanteReferencia),
      pedido: new FormControl(comprobanteRawValue.pedido, {
        validators: [Validators.required],
      }),
    });
  }

  getComprobante(form: ComprobanteFormGroup): IComprobante | NewComprobante {
    return this.convertComprobanteRawValueToComprobante(form.getRawValue());
  }

  resetForm(form: ComprobanteFormGroup, comprobante: ComprobanteFormGroupInput): void {
    const comprobanteRawValue = this.convertComprobanteToComprobanteRawValue({ ...this.getFormDefaults(), ...comprobante });
    form.reset({
      ...comprobanteRawValue,
      id: { value: comprobanteRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): ComprobanteFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      fechaEmision: currentTime,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertComprobanteRawValueToComprobante(
    rawComprobante: ComprobanteFormRawValue | NewComprobanteFormRawValue,
  ): IComprobante | NewComprobante {
    return {
      ...rawComprobante,
      fechaEmision: dayjs(rawComprobante.fechaEmision, DATE_TIME_FORMAT),
      createdDate: dayjs(rawComprobante.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawComprobante.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertComprobanteToComprobanteRawValue(
    comprobante: IComprobante | (Partial<NewComprobante> & ComprobanteFormDefaults),
  ): ComprobanteFormRawValue | PartialWithRequiredKeyOf<NewComprobanteFormRawValue> {
    return {
      ...comprobante,
      fechaEmision: comprobante.fechaEmision ? comprobante.fechaEmision.format(DATE_TIME_FORMAT) : undefined,
      createdDate: comprobante.createdDate ? comprobante.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: comprobante.lastModifiedDate ? comprobante.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
