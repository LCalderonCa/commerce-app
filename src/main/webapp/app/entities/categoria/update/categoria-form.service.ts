import { Service } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config';
import { ICategoria, NewCategoria } from '../categoria.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ICategoria for edit and NewCategoriaFormGroupInput for create.
 */
type CategoriaFormGroupInput = ICategoria | PartialWithRequiredKeyOf<NewCategoria>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ICategoria | NewCategoria> = Omit<T, 'createdDate' | 'lastModifiedDate'> & {
  createdDate?: string | null;
  lastModifiedDate?: string | null;
};

type CategoriaFormRawValue = FormValueOf<ICategoria>;

type NewCategoriaFormRawValue = FormValueOf<NewCategoria>;

type CategoriaFormDefaults = Pick<NewCategoria, 'id' | 'activo' | 'createdDate' | 'lastModifiedDate'>;

type CategoriaFormGroupContent = {
  id: FormControl<CategoriaFormRawValue['id'] | NewCategoria['id']>;
  nombre: FormControl<CategoriaFormRawValue['nombre']>;
  slug: FormControl<CategoriaFormRawValue['slug']>;
  orden: FormControl<CategoriaFormRawValue['orden']>;
  activo: FormControl<CategoriaFormRawValue['activo']>;
  createdBy: FormControl<CategoriaFormRawValue['createdBy']>;
  createdDate: FormControl<CategoriaFormRawValue['createdDate']>;
  lastModifiedBy: FormControl<CategoriaFormRawValue['lastModifiedBy']>;
  lastModifiedDate: FormControl<CategoriaFormRawValue['lastModifiedDate']>;
  padre: FormControl<CategoriaFormRawValue['padre']>;
};

export type CategoriaFormGroup = FormGroup<CategoriaFormGroupContent>;

@Service()
export class CategoriaFormService {
  createCategoriaFormGroup(categoria?: CategoriaFormGroupInput): CategoriaFormGroup {
    const categoriaRawValue = this.convertCategoriaToCategoriaRawValue({
      ...this.getFormDefaults(),
      ...(categoria ?? { id: null }),
    });

    return new FormGroup<CategoriaFormGroupContent>({
      id: new FormControl(
        { value: categoriaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nombre: new FormControl(categoriaRawValue.nombre, {
        validators: [Validators.required, Validators.maxLength(80)],
      }),
      slug: new FormControl(categoriaRawValue.slug, {
        validators: [Validators.required, Validators.maxLength(100)],
      }),
      orden: new FormControl(categoriaRawValue.orden),
      activo: new FormControl(categoriaRawValue.activo, {
        validators: [Validators.required],
      }),
      createdBy: new FormControl(categoriaRawValue.createdBy, {
        validators: [Validators.maxLength(50)],
      }),
      createdDate: new FormControl(categoriaRawValue.createdDate),
      lastModifiedBy: new FormControl(categoriaRawValue.lastModifiedBy, {
        validators: [Validators.maxLength(50)],
      }),
      lastModifiedDate: new FormControl(categoriaRawValue.lastModifiedDate),
      padre: new FormControl(categoriaRawValue.padre),
    });
  }

  getCategoria(form: CategoriaFormGroup): ICategoria | NewCategoria {
    return this.convertCategoriaRawValueToCategoria(form.getRawValue());
  }

  resetForm(form: CategoriaFormGroup, categoria: CategoriaFormGroupInput): void {
    const categoriaRawValue = this.convertCategoriaToCategoriaRawValue({ ...this.getFormDefaults(), ...categoria });
    form.reset({
      ...categoriaRawValue,
      id: { value: categoriaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): CategoriaFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      activo: false,
      createdDate: currentTime,
      lastModifiedDate: currentTime,
    };
  }

  private convertCategoriaRawValueToCategoria(rawCategoria: CategoriaFormRawValue | NewCategoriaFormRawValue): ICategoria | NewCategoria {
    return {
      ...rawCategoria,
      createdDate: dayjs(rawCategoria.createdDate, DATE_TIME_FORMAT),
      lastModifiedDate: dayjs(rawCategoria.lastModifiedDate, DATE_TIME_FORMAT),
    };
  }

  private convertCategoriaToCategoriaRawValue(
    categoria: ICategoria | (Partial<NewCategoria> & CategoriaFormDefaults),
  ): CategoriaFormRawValue | PartialWithRequiredKeyOf<NewCategoriaFormRawValue> {
    return {
      ...categoria,
      createdDate: categoria.createdDate ? categoria.createdDate.format(DATE_TIME_FORMAT) : undefined,
      lastModifiedDate: categoria.lastModifiedDate ? categoria.lastModifiedDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
