import dayjs from 'dayjs/esm';

import { ITienda, NewTienda } from './tienda.model';

export const sampleWithRequiredData: ITienda = {
  id: 17913,
  nombre: 'husband heartache',
  direccion: 'boldly gee',
  permiteRecojo: true,
  activo: false,
};

export const sampleWithPartialData: ITienda = {
  id: 30260,
  nombre: 'really larva',
  direccion: 'intently',
  telefono: 'save boastfully',
  permiteRecojo: false,
  activo: true,
  createdDate: dayjs('2023-12-09T23:38'),
  lastModifiedDate: dayjs('2023-12-10T00:41'),
};

export const sampleWithFullData: ITienda = {
  id: 15002,
  nombre: 'tired ripe uh-huh',
  direccion: 'mmm whose um',
  telefono: 'near ultimately',
  permiteRecojo: true,
  activo: false,
  createdBy: 'ham',
  createdDate: dayjs('2023-12-10T11:37'),
  lastModifiedBy: 'tool',
  lastModifiedDate: dayjs('2023-12-10T20:05'),
};

export const sampleWithNewData: NewTienda = {
  nombre: 'more huzzah worth',
  direccion: 'yippee opposite exasperation',
  permiteRecojo: false,
  activo: true,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
