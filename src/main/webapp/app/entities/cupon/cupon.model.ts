import dayjs from 'dayjs/esm';

import { TipoDescuento } from 'app/entities/enumerations/tipo-descuento.model';

export interface ICupon {
  id: number;
  codigo?: string | null;
  descripcion?: string | null;
  tipoDescuento?: keyof typeof TipoDescuento | null;
  valor?: number | null;
  montoMinimo?: number | null;
  fechaInicio?: dayjs.Dayjs | null;
  fechaFin?: dayjs.Dayjs | null;
  usosMaximos?: number | null;
  usosPorCliente?: number | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
}

export type NewCupon = Omit<ICupon, 'id'> & { id: null };
