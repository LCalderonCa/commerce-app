import dayjs from 'dayjs/esm';

import { IPedido, NewPedido } from './pedido.model';

export const sampleWithRequiredData: IPedido = {
  id: 18617,
  nroPedido: 'how fidget that',
  tipoEntrega: 'RECOJO_TIENDA',
  tipoComprobante: 'FACTURA',
  estado: 'ENTREGADO',
  moneda: 'USD',
  subtotal: 1066.69,
  descuento: 18729.76,
  costoEnvio: 2525.46,
  igv: 22497.34,
  total: 4469.11,
  fechaPedido: dayjs('2023-12-10T15:10'),
  fechaExpiracion: dayjs('2023-12-10T17:56'),
};

export const sampleWithPartialData: IPedido = {
  id: 18563,
  nroPedido: 'gadzooks',
  tipoEntrega: 'DELIVERY',
  tipoComprobante: 'BOLETA',
  estado: 'RECHAZADO',
  moneda: 'USD',
  subtotal: 12095.81,
  descuento: 16540.7,
  costoEnvio: 12901.83,
  igv: 13367.93,
  total: 32590.09,
  fechaPedido: dayjs('2023-12-10T15:29'),
  fechaExpiracion: dayjs('2023-12-10T18:00'),
  observaciones: 'roasted ouch for',
  createdBy: 'phew',
  createdDate: dayjs('2023-12-10T19:22'),
};

export const sampleWithFullData: IPedido = {
  id: 29823,
  nroPedido: 'into soulful',
  tipoEntrega: 'RECOJO_TIENDA',
  tipoComprobante: 'FACTURA',
  estado: 'ENVIADO',
  moneda: 'PEN',
  subtotal: 6934.69,
  descuento: 15303.18,
  costoEnvio: 10675.48,
  igv: 29288.6,
  total: 7164.81,
  fechaPedido: dayjs('2023-12-10T12:52'),
  fechaExpiracion: dayjs('2023-12-10T13:42'),
  observaciones: 'mid since',
  createdBy: 'achieve harp',
  createdDate: dayjs('2023-12-10T04:59'),
  lastModifiedBy: 'heartbeat up',
  lastModifiedDate: dayjs('2023-12-10T11:04'),
};

export const sampleWithNewData: NewPedido = {
  nroPedido: 'pillbox clear self-r',
  tipoEntrega: 'RECOJO_TIENDA',
  tipoComprobante: 'FACTURA',
  estado: 'RECHAZADO',
  moneda: 'USD',
  subtotal: 1356.79,
  descuento: 24333.02,
  costoEnvio: 15353.34,
  igv: 22356.87,
  total: 1275.36,
  fechaPedido: dayjs('2023-12-10T20:15'),
  fechaExpiracion: dayjs('2023-12-10T17:54'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
