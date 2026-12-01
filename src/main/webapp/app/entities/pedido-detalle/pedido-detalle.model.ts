import dayjs from 'dayjs/esm';

import { TipoPrecio } from 'app/entities/enumerations/tipo-precio.model';
import { IPedido } from 'app/entities/pedido/pedido.model';
import { IProducto } from 'app/entities/producto/producto.model';

export interface IPedidoDetalle {
  id: number;
  skuProducto?: string | null;
  nombreProducto?: string | null;
  cantidad?: number | null;
  tipoPrecio?: keyof typeof TipoPrecio | null;
  precioUnitario?: number | null;
  descuento?: number | null;
  subtotal?: number | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  producto?: Pick<IProducto, 'id' | 'sku'> | null;
  pedido?: Pick<IPedido, 'id' | 'nroPedido'> | null;
}

export type NewPedidoDetalle = Omit<IPedidoDetalle, 'id'> & { id: null };
