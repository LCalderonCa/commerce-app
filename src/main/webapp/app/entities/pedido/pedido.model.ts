import dayjs from 'dayjs/esm';

import { ICliente } from 'app/entities/cliente/cliente.model';
import { ICupon } from 'app/entities/cupon/cupon.model';
import { IEmpleado } from 'app/entities/empleado/empleado.model';
import { EstadoPedido } from 'app/entities/enumerations/estado-pedido.model';
import { Moneda } from 'app/entities/enumerations/moneda.model';
import { TipoComprobantePedido } from 'app/entities/enumerations/tipo-comprobante-pedido.model';
import { TipoEntrega } from 'app/entities/enumerations/tipo-entrega.model';
import { ITienda } from 'app/entities/tienda/tienda.model';

export interface IPedido {
  id: number;
  nroPedido?: string | null;
  tipoEntrega?: keyof typeof TipoEntrega | null;
  tipoComprobante?: keyof typeof TipoComprobantePedido | null;
  estado?: keyof typeof EstadoPedido | null;
  moneda?: keyof typeof Moneda | null;
  subtotal?: number | null;
  descuento?: number | null;
  costoEnvio?: number | null;
  igv?: number | null;
  total?: number | null;
  fechaPedido?: dayjs.Dayjs | null;
  fechaExpiracion?: dayjs.Dayjs | null;
  observaciones?: string | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  cupon?: Pick<ICupon, 'id' | 'codigo'> | null;
  tiendaRecojo?: Pick<ITienda, 'id' | 'nombre'> | null;
  atendidoPor?: Pick<IEmpleado, 'id' | 'codigo'> | null;
  cliente?: Pick<ICliente, 'id' | 'codigo'> | null;
}

export type NewPedido = Omit<IPedido, 'id'> & { id: null };
