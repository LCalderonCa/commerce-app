import dayjs from 'dayjs/esm';

import { IUbigeo } from 'app/entities/ubigeo/ubigeo.model';

export interface ITienda {
  id: number;
  nombre?: string | null;
  direccion?: string | null;
  telefono?: string | null;
  permiteRecojo?: boolean | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  ubigeo?: Pick<IUbigeo, 'id' | 'codigo'> | null;
}

export type NewTienda = Omit<ITienda, 'id'> & { id: null };
