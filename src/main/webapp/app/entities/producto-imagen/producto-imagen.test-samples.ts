import dayjs from 'dayjs/esm';

import { IProductoImagen, NewProductoImagen } from './producto-imagen.model';

export const sampleWithRequiredData: IProductoImagen = {
  id: 7385,
  url: 'https://grave-depot.org/',
  orden: 5781,
};

export const sampleWithPartialData: IProductoImagen = {
  id: 15297,
  url: 'https://glass-thunderbolt.eus/',
  orden: 13581,
};

export const sampleWithFullData: IProductoImagen = {
  id: 13432,
  url: 'https://unwelcome-vein.org',
  orden: 14974,
  createdBy: 'hefty mesh',
  createdDate: dayjs('2023-12-10T13:01'),
  lastModifiedBy: 'blah',
  lastModifiedDate: dayjs('2023-12-10T03:14'),
};

export const sampleWithNewData: NewProductoImagen = {
  url: 'https://profitable-finger.eus/',
  orden: 6412,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
