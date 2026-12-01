import dayjs from 'dayjs/esm';

import { IPago, NewPago } from './pago.model';

export const sampleWithRequiredData: IPago = {
  id: 23658,
  metodo: 'TARJETA_CREDITO',
  moneda: 'USD',
  monto: 15759.35,
  estado: 'APROBADO',
  fechaPago: dayjs('2023-12-10T13:55'),
};

export const sampleWithPartialData: IPago = {
  id: 23291,
  metodo: 'TRANSFERENCIA',
  subMetodo: 'save phew',
  moneda: 'USD',
  monto: 21385.78,
  estado: 'PENDIENTE',
  fechaPago: dayjs('2023-12-10T22:22'),
  createdBy: 'total drat puff',
  createdDate: dayjs('2023-12-09T23:35'),
  lastModifiedDate: dayjs('2023-12-10T02:12'),
};

export const sampleWithFullData: IPago = {
  id: 9975,
  metodo: 'BILLETERA_DIGITAL',
  subMetodo: 'robust',
  pasarela: 'asset',
  nroTransaccion: 'psst overheard',
  moneda: 'USD',
  monto: 16074.28,
  estado: 'RECHAZADO',
  fechaPago: dayjs('2023-12-10T07:42'),
  createdBy: 'ha meander',
  createdDate: dayjs('2023-12-10T08:58'),
  lastModifiedBy: 'gosh astride cleave',
  lastModifiedDate: dayjs('2023-12-10T09:37'),
};

export const sampleWithNewData: NewPago = {
  metodo: 'EFECTIVO',
  moneda: 'USD',
  monto: 30090.89,
  estado: 'RECHAZADO',
  fechaPago: dayjs('2023-12-10T02:15'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
