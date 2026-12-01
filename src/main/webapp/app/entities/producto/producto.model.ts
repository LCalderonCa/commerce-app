import dayjs from 'dayjs/esm';

import { ICategoria } from 'app/entities/categoria/categoria.model';
import { IMarca } from 'app/entities/marca/marca.model';

export interface IProducto {
  id: number;
  sku?: string | null;
  nombre?: string | null;
  slug?: string | null;
  modelo?: string | null;
  descripcion?: string | null;
  especificaciones?: string | null;
  precioLista?: number | null;
  precioOferta?: number | null;
  pesoKg?: number | null;
  garantiaMeses?: number | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  categoria?: Pick<ICategoria, 'id' | 'nombre'> | null;
  marca?: Pick<IMarca, 'id' | 'nombre'> | null;
}

export type NewProducto = Omit<IProducto, 'id'> & { id: null };
