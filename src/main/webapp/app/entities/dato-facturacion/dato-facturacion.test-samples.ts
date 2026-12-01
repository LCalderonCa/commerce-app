import dayjs from 'dayjs/esm';

import { IDatoFacturacion, NewDatoFacturacion } from './dato-facturacion.model';

export const sampleWithRequiredData: IDatoFacturacion = {
  id: 31671,
  ruc: '10024623814',
  razonSocial: 'rust',
  direccionFiscal: 'officially ick instead',
  predeterminado: true,
  activo: true,
};

export const sampleWithPartialData: IDatoFacturacion = {
  id: 8587,
  ruc: '20670191192',
  razonSocial: 'physically legislature',
  direccionFiscal: 'and grass black',
  predeterminado: false,
  activo: true,
  createdDate: dayjs('2023-12-10T19:42'),
  lastModifiedBy: 'pale',
};

export const sampleWithFullData: IDatoFacturacion = {
  id: 11641,
  ruc: '20985411423',
  razonSocial: 'beyond er',
  direccionFiscal: 'promptly',
  predeterminado: true,
  activo: false,
  createdBy: 'oh out',
  createdDate: dayjs('2023-12-10T06:16'),
  lastModifiedBy: 'from toward',
  lastModifiedDate: dayjs('2023-12-09T23:17'),
};

export const sampleWithNewData: NewDatoFacturacion = {
  ruc: '20364194911',
  razonSocial: 'including',
  direccionFiscal: 'burly makeover carelessly',
  predeterminado: false,
  activo: false,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
