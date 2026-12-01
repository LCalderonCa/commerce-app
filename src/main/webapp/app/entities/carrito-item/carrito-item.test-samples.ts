import dayjs from 'dayjs/esm';

import { ICarritoItem, NewCarritoItem } from './carrito-item.model';

export const sampleWithRequiredData: ICarritoItem = {
  id: 17238,
  cantidad: 9458,
  seleccionado: true,
  estado: 'GUARDADO',
};

export const sampleWithPartialData: ICarritoItem = {
  id: 24014,
  cantidad: 14252,
  seleccionado: true,
  estado: 'ELIMINADO',
  createdBy: 'pfft',
};

export const sampleWithFullData: ICarritoItem = {
  id: 15044,
  cantidad: 15708,
  seleccionado: false,
  estado: 'GUARDADO',
  createdBy: 'now each',
  createdDate: dayjs('2023-12-10T20:31'),
  lastModifiedBy: 'whereas yippee crazy',
  lastModifiedDate: dayjs('2023-12-10T02:08'),
};

export const sampleWithNewData: NewCarritoItem = {
  cantidad: 27847,
  seleccionado: true,
  estado: 'CONVERTIDO',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
