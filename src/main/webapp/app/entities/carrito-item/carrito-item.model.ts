import dayjs from 'dayjs/esm';

import { ICarrito } from 'app/entities/carrito/carrito.model';
import { EstadoItemCarrito } from 'app/entities/enumerations/estado-item-carrito.model';
import { IProducto } from 'app/entities/producto/producto.model';

export interface ICarritoItem {
  id: number;
  cantidad?: number | null;
  seleccionado?: boolean | null;
  estado?: keyof typeof EstadoItemCarrito | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  producto?: Pick<IProducto, 'id' | 'sku'> | null;
  carrito?: Pick<ICarrito, 'id'> | null;
}

export type NewCarritoItem = Omit<ICarritoItem, 'id'> & { id: null };
