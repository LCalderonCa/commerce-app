import dayjs from 'dayjs/esm';

import { ICliente } from 'app/entities/cliente/cliente.model';

export interface ICarrito {
  id: number;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  cliente?: Pick<ICliente, 'id' | 'codigo'> | null;
}

export type NewCarrito = Omit<ICarrito, 'id'> & { id: null };
