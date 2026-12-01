import dayjs from 'dayjs/esm';

import { IComprobante, NewComprobante } from './comprobante.model';

export const sampleWithRequiredData: IComprobante = {
  id: 29614,
  tipo: 'FACTURA',
  serie: 'ick ',
  numero: 15851,
  fechaEmision: dayjs('2023-12-10T18:31'),
  receptorTipoDocumento: 'majestical',
  receptorNroDocumento: 'bah merrily pig',
  receptorNombre: 'sightseeing uh-huh',
  moneda: 'USD',
  opGravada: 4019.06,
  igv: 28162.81,
  total: 24998.62,
  estadoSunat: 'RECHAZADO',
};

export const sampleWithPartialData: IComprobante = {
  id: 13607,
  tipo: 'NOTA_CREDITO',
  serie: 'posi',
  numero: 28676,
  fechaEmision: dayjs('2023-12-10T03:04'),
  receptorTipoDocumento: 'huzzah vic',
  receptorNroDocumento: 'upon popularity',
  receptorNombre: 'near',
  receptorDireccion: 'hexagon',
  moneda: 'USD',
  opGravada: 15953.4,
  igv: 16839.57,
  total: 9478.27,
  estadoSunat: 'OBSERVADO',
  xmlUrl: 'while nor',
  pdfUrl: 'vulgarise knowledgeably',
};

export const sampleWithFullData: IComprobante = {
  id: 27197,
  tipo: 'NOTA_CREDITO',
  serie: 'inde',
  numero: 9445,
  fechaEmision: dayjs('2023-12-10T16:41'),
  receptorTipoDocumento: 'inside unl',
  receptorNroDocumento: 'furiously hence',
  receptorNombre: 'nervous intensely',
  receptorDireccion: 'yowza phew reschedule',
  moneda: 'USD',
  opGravada: 9195.84,
  igv: 12527.7,
  total: 15015.02,
  estadoSunat: 'OBSERVADO',
  xmlUrl: 'log',
  pdfUrl: 'er follower neatly',
  createdBy: 'outside championship',
  createdDate: dayjs('2023-12-10T17:13'),
  lastModifiedBy: 'before while',
  lastModifiedDate: dayjs('2023-12-10T10:04'),
};

export const sampleWithNewData: NewComprobante = {
  tipo: 'FACTURA',
  serie: 'brie',
  numero: 29867,
  fechaEmision: dayjs('2023-12-10T01:59'),
  receptorTipoDocumento: 'including ',
  receptorNroDocumento: 'jut oh',
  receptorNombre: 'bathhouse daily',
  moneda: 'USD',
  opGravada: 17265.46,
  igv: 27199.43,
  total: 23556.01,
  estadoSunat: 'OBSERVADO',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
