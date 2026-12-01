import dayjs from 'dayjs/esm';

import { IResena, NewResena } from './resena.model';

export const sampleWithRequiredData: IResena = {
  id: 16932,
  calificacion: 2,
  compraVerificada: false,
  aprobada: false,
  fecha: dayjs('2023-12-09T22:51'),
};

export const sampleWithPartialData: IResena = {
  id: 5709,
  calificacion: 1,
  compraVerificada: true,
  aprobada: false,
  fecha: dayjs('2023-12-10T10:22'),
};

export const sampleWithFullData: IResena = {
  id: 4390,
  calificacion: 5,
  comentario: 'popularize accomplished cleverly',
  compraVerificada: false,
  aprobada: false,
  fecha: dayjs('2023-12-10T16:18'),
  createdBy: 'impeccable sew cruel',
  createdDate: dayjs('2023-12-10T02:09'),
  lastModifiedBy: 'smog',
  lastModifiedDate: dayjs('2023-12-10T03:03'),
};

export const sampleWithNewData: NewResena = {
  calificacion: 3,
  compraVerificada: false,
  aprobada: false,
  fecha: dayjs('2023-12-10T00:13'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
