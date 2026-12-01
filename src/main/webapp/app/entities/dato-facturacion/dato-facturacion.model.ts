import dayjs from 'dayjs/esm';

import { ICliente } from 'app/entities/cliente/cliente.model';

export interface IDatoFacturacion {
  id: number;
  ruc?: string | null;
  razonSocial?: string | null;
  direccionFiscal?: string | null;
  predeterminado?: boolean | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  cliente?: Pick<ICliente, 'id' | 'codigo'> | null;
}

export type NewDatoFacturacion = Omit<IDatoFacturacion, 'id'> & { id: null };
