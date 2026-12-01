import dayjs from 'dayjs/esm';

import { TipoDocumento } from 'app/entities/enumerations/tipo-documento.model';
import { IPersona } from 'app/entities/persona/persona.model';

export interface IDocumentoIdentidad {
  id: number;
  tipoDocumento?: keyof typeof TipoDocumento | null;
  numero?: string | null;
  fechaVencimiento?: dayjs.Dayjs | null;
  principal?: boolean | null;
  vigente?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  persona?: Pick<IPersona, 'id' | 'nombres'> | null;
}

export type NewDocumentoIdentidad = Omit<IDocumentoIdentidad, 'id'> & { id: null };
