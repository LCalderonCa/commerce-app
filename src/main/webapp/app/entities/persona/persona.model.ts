import dayjs from 'dayjs/esm';

export interface IPersona {
  id: number;
  nombres?: string | null;
  apellidos?: string | null;
  fechaNacimiento?: dayjs.Dayjs | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
}

export type NewPersona = Omit<IPersona, 'id'> & { id: null };
