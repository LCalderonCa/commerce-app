import dayjs from 'dayjs/esm';

export interface IMarca {
  id: number;
  nombre?: string | null;
  logoUrl?: string | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
}

export type NewMarca = Omit<IMarca, 'id'> & { id: null };
