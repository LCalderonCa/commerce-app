import dayjs from 'dayjs/esm';

import { ICarrito, NewCarrito } from './carrito.model';

export const sampleWithRequiredData: ICarrito = {
  id: 20824,
};

export const sampleWithPartialData: ICarrito = {
  id: 23435,
  createdDate: dayjs('2023-12-10T08:17'),
  lastModifiedBy: 'commonly',
  lastModifiedDate: dayjs('2023-12-10T00:53'),
};

export const sampleWithFullData: ICarrito = {
  id: 15045,
  createdBy: 'rule',
  createdDate: dayjs('2023-12-10T08:08'),
  lastModifiedBy: 'deck',
  lastModifiedDate: dayjs('2023-12-10T13:56'),
};

export const sampleWithNewData: NewCarrito = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
