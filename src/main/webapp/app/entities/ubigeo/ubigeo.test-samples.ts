import dayjs from 'dayjs/esm';

import { IUbigeo, NewUbigeo } from './ubigeo.model';

export const sampleWithRequiredData: IUbigeo = {
  id: 4828,
  codigo: 'worth ',
  departamento: 'second premise',
  provincia: 'whereas bah',
  distrito: 'er',
};

export const sampleWithPartialData: IUbigeo = {
  id: 15494,
  codigo: 'ifXXXX',
  departamento: 'tremendously',
  provincia: 'considering',
  distrito: 'wasteful',
};

export const sampleWithFullData: IUbigeo = {
  id: 29949,
  codigo: 'concep',
  departamento: 'rival impish',
  provincia: 'yahoo buzzing',
  distrito: 'or towards more',
  createdBy: 'swill',
  createdDate: dayjs('2023-12-10T10:04'),
  lastModifiedBy: 'woot until switch',
  lastModifiedDate: dayjs('2023-12-10T18:32'),
};

export const sampleWithNewData: NewUbigeo = {
  codigo: 'untoXX',
  departamento: 'icy psst',
  provincia: 'who punctually',
  distrito: 'brace',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
