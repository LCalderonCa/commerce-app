import dayjs from 'dayjs/esm';

import { EstadoPago } from 'app/entities/enumerations/estado-pago.model';
import { MetodoPago } from 'app/entities/enumerations/metodo-pago.model';
import { Moneda } from 'app/entities/enumerations/moneda.model';
import { IPedido } from 'app/entities/pedido/pedido.model';

export interface IPago {
  id: number;
  metodo?: keyof typeof MetodoPago | null;
  subMetodo?: string | null;
  pasarela?: string | null;
  nroTransaccion?: string | null;
  moneda?: keyof typeof Moneda | null;
  monto?: number | null;
  estado?: keyof typeof EstadoPago | null;
  fechaPago?: dayjs.Dayjs | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  pedido?: Pick<IPedido, 'id' | 'nroPedido'> | null;
}

export type NewPago = Omit<IPago, 'id'> & { id: null };
