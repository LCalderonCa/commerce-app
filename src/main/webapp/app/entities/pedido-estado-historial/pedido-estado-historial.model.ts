import dayjs from 'dayjs/esm';

import { EstadoPedido } from 'app/entities/enumerations/estado-pedido.model';
import { IPedido } from 'app/entities/pedido/pedido.model';

export interface IPedidoEstadoHistorial {
  id: number;
  estado?: keyof typeof EstadoPedido | null;
  comentario?: string | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  pedido?: Pick<IPedido, 'id' | 'nroPedido'> | null;
}

export type NewPedidoEstadoHistorial = Omit<IPedidoEstadoHistorial, 'id'> & { id: null };
