import dayjs from 'dayjs/esm';

import { IPedidoDetalle, NewPedidoDetalle } from './pedido-detalle.model';

export const sampleWithRequiredData: IPedidoDetalle = {
  id: 14067,
  skuProducto: 'depend',
  nombreProducto: 'below',
  cantidad: 4314,
  tipoPrecio: 'LISTA',
  precioUnitario: 8639.06,
  descuento: 26710.78,
  subtotal: 23652.3,
};

export const sampleWithPartialData: IPedidoDetalle = {
  id: 14097,
  skuProducto: 'like',
  nombreProducto: 'uh-huh midst',
  cantidad: 11577,
  tipoPrecio: 'OFERTA',
  precioUnitario: 491.52,
  descuento: 4508.18,
  subtotal: 5393.72,
  createdBy: 'bide',
};

export const sampleWithFullData: IPedidoDetalle = {
  id: 6123,
  skuProducto: 'decryption confound fervently',
  nombreProducto: 'though yippee',
  cantidad: 30664,
  tipoPrecio: 'LISTA',
  precioUnitario: 20982.22,
  descuento: 19115.54,
  subtotal: 21.03,
  createdBy: 'ah tired astride',
  createdDate: dayjs('2023-12-10T10:48'),
  lastModifiedBy: 'funny',
  lastModifiedDate: dayjs('2023-12-09T23:01'),
};

export const sampleWithNewData: NewPedidoDetalle = {
  skuProducto: 'wherever pfft',
  nombreProducto: 'frenetically ugh',
  cantidad: 25831,
  tipoPrecio: 'LISTA',
  precioUnitario: 17696.82,
  descuento: 8257.05,
  subtotal: 2491.27,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
