import dayjs from 'dayjs/esm';

export interface IUbigeo {
  id: number;
  codigo?: string | null;
  departamento?: string | null;
  provincia?: string | null;
  distrito?: string | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
}

export type NewUbigeo = Omit<IUbigeo, 'id'> & { id: null };
