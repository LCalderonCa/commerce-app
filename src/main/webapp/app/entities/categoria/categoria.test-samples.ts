import dayjs from 'dayjs/esm';

import { ICategoria, NewCategoria } from './categoria.model';

export const sampleWithRequiredData: ICategoria = {
  id: 16672,
  nombre: 'clavicle',
  slug: 'and evil',
  activo: true,
};

export const sampleWithPartialData: ICategoria = {
  id: 13308,
  nombre: 'doodle throughout',
  slug: 'optimal',
  activo: true,
  lastModifiedBy: 'train',
};

export const sampleWithFullData: ICategoria = {
  id: 12751,
  nombre: 'what unlucky yowza',
  slug: 'respray',
  orden: 3062,
  activo: true,
  createdBy: 'pupil',
  createdDate: dayjs('2023-12-10T09:34'),
  lastModifiedBy: 'indeed until bitterly',
  lastModifiedDate: dayjs('2023-12-10T03:46'),
};

export const sampleWithNewData: NewCategoria = {
  nombre: 'unbalance delightfully like',
  slug: 'blah march',
  activo: true,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
