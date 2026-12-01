import dayjs from 'dayjs/esm';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { IUbigeo } from 'app/entities/ubigeo/ubigeo.model';

export interface IDireccion {
  id: number;
  alias?: string | null;
  direccion?: string | null;
  referencia?: string | null;
  nombreContacto?: string | null;
  telefonoContacto?: string | null;
  predeterminada?: boolean | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  ubigeo?: Pick<IUbigeo, 'id' | 'codigo'> | null;
  cliente?: Pick<ICliente, 'id' | 'codigo'> | null;
}

export type NewDireccion = Omit<IDireccion, 'id'> & { id: null };
