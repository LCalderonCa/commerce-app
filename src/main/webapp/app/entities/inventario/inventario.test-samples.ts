import dayjs from 'dayjs/esm';

import { IInventario, NewInventario } from './inventario.model';

export const sampleWithRequiredData: IInventario = {
  id: 31766,
  stock: 3823,
  stockReservado: 17801,
};

export const sampleWithPartialData: IInventario = {
  id: 22011,
  stock: 16580,
  stockReservado: 10431,
  stockMinimo: 19037,
  lastModifiedDate: dayjs('2023-12-10T08:15'),
};

export const sampleWithFullData: IInventario = {
  id: 29713,
  stock: 9524,
  stockReservado: 19482,
  stockMinimo: 27894,
  createdBy: 'materialise',
  createdDate: dayjs('2023-12-10T05:19'),
  lastModifiedBy: 'ew confirm',
  lastModifiedDate: dayjs('2023-12-10T09:06'),
};

export const sampleWithNewData: NewInventario = {
  stock: 5579,
  stockReservado: 28172,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
