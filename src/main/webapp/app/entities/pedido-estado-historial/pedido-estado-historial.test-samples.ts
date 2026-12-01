import dayjs from 'dayjs/esm';

import { IPedidoEstadoHistorial, NewPedidoEstadoHistorial } from './pedido-estado-historial.model';

export const sampleWithRequiredData: IPedidoEstadoHistorial = {
  id: 10495,
  estado: 'LISTO_RECOJO',
};

export const sampleWithPartialData: IPedidoEstadoHistorial = {
  id: 8141,
  estado: 'ENVIADO',
  comentario: 'trusty yum',
};

export const sampleWithFullData: IPedidoEstadoHistorial = {
  id: 19286,
  estado: 'EXPIRADO',
  comentario: 'nucleotidase sport',
  createdBy: 'first',
  createdDate: dayjs('2023-12-10T10:03'),
  lastModifiedBy: 'unwelcome rim gee',
  lastModifiedDate: dayjs('2023-12-10T20:18'),
};

export const sampleWithNewData: NewPedidoEstadoHistorial = {
  estado: 'PAGADO',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
