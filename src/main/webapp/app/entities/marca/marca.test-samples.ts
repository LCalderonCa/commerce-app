import dayjs from 'dayjs/esm';

import { IMarca, NewMarca } from './marca.model';

export const sampleWithRequiredData: IMarca = {
  id: 3237,
  nombre: 'scruple pro speedily',
  activo: true,
};

export const sampleWithPartialData: IMarca = {
  id: 6417,
  nombre: 'besides gadzooks',
  logoUrl: 'blah mentor sequester',
  activo: false,
  createdBy: 'yum',
};

export const sampleWithFullData: IMarca = {
  id: 29751,
  nombre: 'veto via',
  logoUrl: 'knavishly yearly fast',
  activo: false,
  createdBy: 'next',
  createdDate: dayjs('2023-12-10T08:27'),
  lastModifiedBy: 'conservative',
  lastModifiedDate: dayjs('2023-12-10T10:48'),
};

export const sampleWithNewData: NewMarca = {
  nombre: 'meh wry vice',
  activo: false,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
