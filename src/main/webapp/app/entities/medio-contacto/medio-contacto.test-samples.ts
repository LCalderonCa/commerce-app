import dayjs from 'dayjs/esm';

import { IMedioContacto, NewMedioContacto } from './medio-contacto.model';

export const sampleWithRequiredData: IMedioContacto = {
  id: 23124,
  tipo: 'WHATSAPP',
  valor: 'merrily above valiantly',
  principal: true,
  verificado: false,
  activo: false,
};

export const sampleWithPartialData: IMedioContacto = {
  id: 15046,
  tipo: 'CELULAR',
  valor: 'since gee ring',
  principal: true,
  verificado: true,
  activo: true,
  createdDate: dayjs('2023-12-10T21:37'),
  lastModifiedBy: 'fake bliss frankly',
};

export const sampleWithFullData: IMedioContacto = {
  id: 30253,
  tipo: 'EMAIL_TRABAJO',
  valor: 'jubilantly suffocate after',
  codigoPais: 'key ',
  anexo: 'likewi',
  principal: true,
  verificado: false,
  activo: true,
  createdBy: 'wherever as duh',
  createdDate: dayjs('2023-12-10T16:40'),
  lastModifiedBy: 'fog consequently',
  lastModifiedDate: dayjs('2023-12-10T14:54'),
};

export const sampleWithNewData: NewMedioContacto = {
  tipo: 'EMAIL_TRABAJO',
  valor: 'taxicab spirit crackle',
  principal: true,
  verificado: false,
  activo: true,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
