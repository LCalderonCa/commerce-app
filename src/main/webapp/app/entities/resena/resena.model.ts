import dayjs from 'dayjs/esm';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { IProducto } from 'app/entities/producto/producto.model';

export interface IResena {
  id: number;
  calificacion?: number | null;
  comentario?: string | null;
  compraVerificada?: boolean | null;
  aprobada?: boolean | null;
  fecha?: dayjs.Dayjs | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  cliente?: Pick<ICliente, 'id' | 'codigo'> | null;
  producto?: Pick<IProducto, 'id' | 'sku'> | null;
}

export type NewResena = Omit<IResena, 'id'> & { id: null };
