import dayjs from 'dayjs/esm';

import { IDocumentoIdentidad, NewDocumentoIdentidad } from './documento-identidad.model';

export const sampleWithRequiredData: IDocumentoIdentidad = {
  id: 2879,
  tipoDocumento: 'OTRO',
  numero: 'above blacken s',
  principal: true,
  vigente: true,
};

export const sampleWithPartialData: IDocumentoIdentidad = {
  id: 11749,
  tipoDocumento: 'OTRO',
  numero: 'what pluck char',
  principal: true,
  vigente: false,
  createdBy: 'but',
  lastModifiedBy: 'unfortunately yet',
  lastModifiedDate: dayjs('2023-12-10T12:02'),
};

export const sampleWithFullData: IDocumentoIdentidad = {
  id: 6854,
  tipoDocumento: 'PASAPORTE',
  numero: 'inasmuch',
  fechaVencimiento: dayjs('2023-12-10'),
  principal: false,
  vigente: true,
  createdBy: 'pine highly',
  createdDate: dayjs('2023-12-09T22:53'),
  lastModifiedBy: 'lid esteemed',
  lastModifiedDate: dayjs('2023-12-10T07:05'),
};

export const sampleWithNewData: NewDocumentoIdentidad = {
  tipoDocumento: 'CE',
  numero: 'etch',
  principal: false,
  vigente: false,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
