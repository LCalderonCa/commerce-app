import dayjs from 'dayjs/esm';

import { IDireccion } from 'app/entities/direccion/direccion.model';
import { EstadoEnvio } from 'app/entities/enumerations/estado-envio.model';
import { IPedido } from 'app/entities/pedido/pedido.model';

export interface IEnvio {
  id: number;
  courier?: string | null;
  tracking?: string | null;
  estado?: keyof typeof EstadoEnvio | null;
  direccionEntrega?: string | null;
  ubigeoEntrega?: string | null;
  referenciaEntrega?: string | null;
  nombreReceptor?: string | null;
  telefonoReceptor?: string | null;
  fechaEstimada?: dayjs.Dayjs | null;
  fechaEntrega?: dayjs.Dayjs | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  pedido?: Pick<IPedido, 'id' | 'nroPedido'> | null;
  direccion?: Pick<IDireccion, 'id' | 'alias'> | null;
}

export type NewEnvio = Omit<IEnvio, 'id'> & { id: null };
