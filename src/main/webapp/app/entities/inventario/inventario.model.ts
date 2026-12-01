import dayjs from 'dayjs/esm';

import { IProducto } from 'app/entities/producto/producto.model';
import { ITienda } from 'app/entities/tienda/tienda.model';

export interface IInventario {
  id: number;
  stock?: number | null;
  stockReservado?: number | null;
  stockMinimo?: number | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  producto?: Pick<IProducto, 'id' | 'sku'> | null;
  tienda?: Pick<ITienda, 'id' | 'nombre'> | null;
}

export type NewInventario = Omit<IInventario, 'id'> & { id: null };
