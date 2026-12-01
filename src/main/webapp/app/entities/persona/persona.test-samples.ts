import dayjs from 'dayjs/esm';

import { IPersona, NewPersona } from './persona.model';

export const sampleWithRequiredData: IPersona = {
  id: 8057,
  nombres: 'overcharge',
  apellidos: 'er',
};

export const sampleWithPartialData: IPersona = {
  id: 11714,
  nombres: 'bad',
  apellidos: 'relaunch incidentally innocent',
  createdBy: 'for',
  createdDate: dayjs('2023-12-10T07:03'),
};

export const sampleWithFullData: IPersona = {
  id: 13854,
  nombres: 'despite',
  apellidos: 'within recompense',
  fechaNacimiento: dayjs('2023-12-10'),
  createdBy: 'deny lace',
  createdDate: dayjs('2023-12-10T21:50'),
  lastModifiedBy: 'raw if',
  lastModifiedDate: dayjs('2023-12-10T16:00'),
};

export const sampleWithNewData: NewPersona = {
  nombres: 'wisely grouper sheepishly',
  apellidos: 'down aged',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
