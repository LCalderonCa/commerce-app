import dayjs from 'dayjs/esm';

import { IEnvio, NewEnvio } from './envio.model';

export const sampleWithRequiredData: IEnvio = {
  id: 17549,
  estado: 'EN_RUTA',
  direccionEntrega: 'athletic mmm',
  ubigeoEntrega: 'longbo',
  nombreReceptor: 'where',
  telefonoReceptor: 'fast verve',
};

export const sampleWithPartialData: IEnvio = {
  id: 18520,
  tracking: 'than absent',
  estado: 'EN_RUTA',
  direccionEntrega: 'taxicab really about',
  ubigeoEntrega: 'concer',
  nombreReceptor: 'electrify toward',
  telefonoReceptor: 'on',
};

export const sampleWithFullData: IEnvio = {
  id: 4047,
  courier: 'vice',
  tracking: 'why finally',
  estado: 'ENTREGADO',
  direccionEntrega: 'forenenst',
  ubigeoEntrega: 'provid',
  referenciaEntrega: 'pace decisive',
  nombreReceptor: 'till violently boggle',
  telefonoReceptor: 'er',
  fechaEstimada: dayjs('2023-12-10'),
  fechaEntrega: dayjs('2023-12-10T15:16'),
  createdBy: 'pish',
  createdDate: dayjs('2023-12-10T03:04'),
  lastModifiedBy: 'lest',
  lastModifiedDate: dayjs('2023-12-10T08:39'),
};

export const sampleWithNewData: NewEnvio = {
  estado: 'DEVUELTO',
  direccionEntrega: 'gee justly ha',
  ubigeoEntrega: 'since ',
  nombreReceptor: 'presell',
  telefonoReceptor: 'pfft appliance ',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
