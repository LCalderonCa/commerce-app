import dayjs from 'dayjs/esm';

import { IPersona } from 'app/entities/persona/persona.model';
import { IUser } from 'app/entities/user/user.model';

export interface ICliente {
  id: number;
  codigo?: string | null;
  fechaRegistro?: dayjs.Dayjs | null;
  aceptaPublicidad?: boolean | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  user?: Pick<IUser, 'id' | 'login'> | null;
  persona?: Pick<IPersona, 'id' | 'nombres'> | null;
}

export type NewCliente = Omit<ICliente, 'id'> & { id: null };
