import dayjs from 'dayjs/esm';

import { IEmpleado, NewEmpleado } from './empleado.model';

export const sampleWithRequiredData: IEmpleado = {
  id: 9977,
  codigo: 'diversity capitalise',
  cargo: 'SUPERVISOR',
  fechaIngreso: dayjs('2023-12-10'),
  activo: false,
};

export const sampleWithPartialData: IEmpleado = {
  id: 18310,
  codigo: 'well-lit compromise ',
  cargo: 'ALMACENERO',
  fechaIngreso: dayjs('2023-12-10'),
  fechaCese: dayjs('2023-12-10'),
  activo: true,
  createdBy: 'optimistically reward',
};

export const sampleWithFullData: IEmpleado = {
  id: 30067,
  codigo: 'sweetly metallic',
  cargo: 'OPERADOR',
  fechaIngreso: dayjs('2023-12-10'),
  fechaCese: dayjs('2023-12-10'),
  activo: true,
  createdBy: 'graft because',
  createdDate: dayjs('2023-12-10T10:23'),
  lastModifiedBy: 'excluding wombat',
  lastModifiedDate: dayjs('2023-12-10T19:09'),
};

export const sampleWithNewData: NewEmpleado = {
  codigo: 'gee tough',
  cargo: 'OPERADOR',
  fechaIngreso: dayjs('2023-12-10'),
  activo: true,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
