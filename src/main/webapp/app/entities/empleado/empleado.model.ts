import dayjs from 'dayjs/esm';

import { Cargo } from 'app/entities/enumerations/cargo.model';
import { IPersona } from 'app/entities/persona/persona.model';
import { ITienda } from 'app/entities/tienda/tienda.model';
import { IUser } from 'app/entities/user/user.model';

export interface IEmpleado {
  id: number;
  codigo?: string | null;
  cargo?: keyof typeof Cargo | null;
  fechaIngreso?: dayjs.Dayjs | null;
  fechaCese?: dayjs.Dayjs | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  user?: Pick<IUser, 'id' | 'login'> | null;
  persona?: Pick<IPersona, 'id' | 'nombres'> | null;
  tienda?: Pick<ITienda, 'id' | 'nombre'> | null;
}

export type NewEmpleado = Omit<IEmpleado, 'id'> & { id: null };
