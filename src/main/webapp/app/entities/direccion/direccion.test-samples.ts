import dayjs from 'dayjs/esm';

import { IDireccion, NewDireccion } from './direccion.model';

export const sampleWithRequiredData: IDireccion = {
  id: 9445,
  alias: 'certification yahoo',
  direccion: 'uh-huh a hawk',
  predeterminada: false,
  activo: false,
};

export const sampleWithPartialData: IDireccion = {
  id: 8721,
  alias: 'wire however ew',
  direccion: 'offensively why',
  referencia: 'tune meh minus',
  nombreContacto: 'marksman happy',
  telefonoContacto: 'boiling writhin',
  predeterminada: true,
  activo: false,
  createdBy: 'reschedule birth',
  lastModifiedBy: 'forenenst populist before',
};

export const sampleWithFullData: IDireccion = {
  id: 12937,
  alias: 'upon yowza',
  direccion: 'brand gah supposing',
  referencia: 'rim typeface dismal',
  nombreContacto: 'past',
  telefonoContacto: 'queasily plain ',
  predeterminada: true,
  activo: false,
  createdBy: 'yet right',
  createdDate: dayjs('2023-12-10T06:38'),
  lastModifiedBy: 'rationalise',
  lastModifiedDate: dayjs('2023-12-10T00:45'),
};

export const sampleWithNewData: NewDireccion = {
  alias: 'anti why trustworthy',
  direccion: 'considering',
  predeterminada: false,
  activo: true,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
