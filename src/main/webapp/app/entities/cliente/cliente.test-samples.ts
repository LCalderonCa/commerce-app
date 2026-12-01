import dayjs from 'dayjs/esm';

import { ICliente, NewCliente } from './cliente.model';

export const sampleWithRequiredData: ICliente = {
  id: 2897,
  codigo: 'wherever alongside p',
  fechaRegistro: dayjs('2023-12-10T15:27'),
  aceptaPublicidad: true,
  activo: true,
};

export const sampleWithPartialData: ICliente = {
  id: 19216,
  codigo: 'battle',
  fechaRegistro: dayjs('2023-12-10T20:47'),
  aceptaPublicidad: false,
  activo: true,
  createdDate: dayjs('2023-12-10T11:14'),
  lastModifiedBy: 'less facilitate down',
};

export const sampleWithFullData: ICliente = {
  id: 17129,
  codigo: 'circumference',
  fechaRegistro: dayjs('2023-12-10T09:32'),
  aceptaPublicidad: false,
  activo: true,
  createdBy: 'angle',
  createdDate: dayjs('2023-12-10T10:57'),
  lastModifiedBy: 'furthermore truthfully bug',
  lastModifiedDate: dayjs('2023-12-10T01:23'),
};

export const sampleWithNewData: NewCliente = {
  codigo: 'under',
  fechaRegistro: dayjs('2023-12-10T00:43'),
  aceptaPublicidad: false,
  activo: true,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
