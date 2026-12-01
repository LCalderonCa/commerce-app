import dayjs from 'dayjs/esm';

import { IProducto } from 'app/entities/producto/producto.model';

export interface IProductoImagen {
  id: number;
  url?: string | null;
  orden?: number | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  producto?: Pick<IProducto, 'id' | 'sku'> | null;
}

export type NewProductoImagen = Omit<IProductoImagen, 'id'> & { id: null };
