import dayjs from 'dayjs/esm';

import { ICupon, NewCupon } from './cupon.model';

export const sampleWithRequiredData: ICupon = {
  id: 8995,
  codigo: 'indeed instantly',
  tipoDescuento: 'MONTO_FIJO',
  valor: 19581.13,
  fechaInicio: dayjs('2023-12-10'),
  fechaFin: dayjs('2023-12-10'),
  activo: false,
};

export const sampleWithPartialData: ICupon = {
  id: 21108,
  codigo: 'noisily tenant who',
  tipoDescuento: 'PORCENTAJE',
  valor: 24981.06,
  montoMinimo: 10128.67,
  fechaInicio: dayjs('2023-12-10'),
  fechaFin: dayjs('2023-12-10'),
  usosPorCliente: 32739,
  activo: false,
  createdBy: 'please colorless alb',
  lastModifiedBy: 'cinder',
  lastModifiedDate: dayjs('2023-12-09T22:51'),
};

export const sampleWithFullData: ICupon = {
  id: 13608,
  codigo: 'always ack huzzah',
  descripcion: 'dull cultivated',
  tipoDescuento: 'MONTO_FIJO',
  valor: 26355.42,
  montoMinimo: 20847.66,
  fechaInicio: dayjs('2023-12-10'),
  fechaFin: dayjs('2023-12-10'),
  usosMaximos: 6817,
  usosPorCliente: 13615,
  activo: true,
  createdBy: 'when',
  createdDate: dayjs('2023-12-10T00:07'),
  lastModifiedBy: 'woot overproduce cannon',
  lastModifiedDate: dayjs('2023-12-09T22:52'),
};

export const sampleWithNewData: NewCupon = {
  codigo: 'until label',
  tipoDescuento: 'PORCENTAJE',
  valor: 14441,
  fechaInicio: dayjs('2023-12-10'),
  fechaFin: dayjs('2023-12-10'),
  activo: true,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
