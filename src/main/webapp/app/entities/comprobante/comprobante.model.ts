import dayjs from 'dayjs/esm';

import { EstadoSunat } from 'app/entities/enumerations/estado-sunat.model';
import { Moneda } from 'app/entities/enumerations/moneda.model';
import { TipoComprobante } from 'app/entities/enumerations/tipo-comprobante.model';
import { IPedido } from 'app/entities/pedido/pedido.model';

export interface IComprobante {
  id: number;
  tipo?: keyof typeof TipoComprobante | null;
  serie?: string | null;
  numero?: number | null;
  fechaEmision?: dayjs.Dayjs | null;
  receptorTipoDocumento?: string | null;
  receptorNroDocumento?: string | null;
  receptorNombre?: string | null;
  receptorDireccion?: string | null;
  moneda?: keyof typeof Moneda | null;
  opGravada?: number | null;
  igv?: number | null;
  total?: number | null;
  estadoSunat?: keyof typeof EstadoSunat | null;
  xmlUrl?: string | null;
  pdfUrl?: string | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  comprobanteReferencia?: Pick<IComprobante, 'id' | 'numero'> | null;
  pedido?: Pick<IPedido, 'id' | 'nroPedido'> | null;
}

export type NewComprobante = Omit<IComprobante, 'id'> & { id: null };
