import dayjs from 'dayjs/esm';

import { TipoMedioContacto } from 'app/entities/enumerations/tipo-medio-contacto.model';
import { IPersona } from 'app/entities/persona/persona.model';

export interface IMedioContacto {
  id: number;
  tipo?: keyof typeof TipoMedioContacto | null;
  valor?: string | null;
  codigoPais?: string | null;
  anexo?: string | null;
  principal?: boolean | null;
  verificado?: boolean | null;
  activo?: boolean | null;
  createdBy?: string | null;
  createdDate?: dayjs.Dayjs | null;
  lastModifiedBy?: string | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  persona?: Pick<IPersona, 'id' | 'nombres'> | null;
}

export type NewMedioContacto = Omit<IMedioContacto, 'id'> & { id: null };
