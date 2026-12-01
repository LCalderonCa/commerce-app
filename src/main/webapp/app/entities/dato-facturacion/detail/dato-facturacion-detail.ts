import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IDatoFacturacion } from '../dato-facturacion.model';

@Component({
  selector: 'jhi-dato-facturacion-detail',
  templateUrl: './dato-facturacion-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class DatoFacturacionDetail {
  readonly datoFacturacion = input<IDatoFacturacion | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
