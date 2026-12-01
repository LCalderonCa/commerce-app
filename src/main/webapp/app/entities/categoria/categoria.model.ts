import dayjs from 'dayjs/esm';

export interface ICategoria {
  id: number;
  nombre?: string | null;
  slug?: string | null;
  orden?: number | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  padre?: Pick<ICategoria, 'id' | 'nombre'> | null;
}

export type NewCategoria = Omit<ICategoria, 'id'> & { id: null };
