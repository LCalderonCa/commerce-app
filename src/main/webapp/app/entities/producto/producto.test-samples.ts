import dayjs from 'dayjs/esm';

import { IProducto, NewProducto } from './producto.model';

export const sampleWithRequiredData: IProducto = {
  id: 26142,
  sku: 'till',
  nombre: 'finding ferociously',
  slug: 'hm never lobster',
  precioLista: 20772.72,
  activo: false,
};

export const sampleWithPartialData: IProducto = {
  id: 3659,
  sku: 'fashion memorable militate',
  nombre: 'reiterate doting very',
  slug: 'consequently represent',
  descripcion: 'mealy geez',
  especificaciones: 'outfox uh-huh ashamed',
  precioLista: 3343.98,
  garantiaMeses: 10194,
  activo: true,
  createdBy: 'ew',
  createdDate: dayjs('2023-12-10T18:36'),
  lastModifiedBy: 'liquid brook failing',
};

export const sampleWithFullData: IProducto = {
  id: 31795,
  sku: 'er behold needily',
  nombre: 'huzzah roasted',
  slug: 'lest yuck biodegrade',
  modelo: 'excluding',
  descripcion: 'correctly shell sentimental',
  especificaciones: 'seemingly verbally broadcast',
  precioLista: 22462.88,
  precioOferta: 12198.43,
  pesoKg: 26756.07,
  garantiaMeses: 519,
  activo: true,
  createdBy: 'mysteriously outrun',
  createdDate: dayjs('2023-12-10T00:16'),
  lastModifiedBy: 'concerning stoop',
  lastModifiedDate: dayjs('2023-12-10T12:41'),
};

export const sampleWithNewData: NewProducto = {
  sku: 'perfection highly quickly',
  nombre: 'that whose empty',
  slug: 'rubbery',
  precioLista: 20574.64,
  activo: false,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
