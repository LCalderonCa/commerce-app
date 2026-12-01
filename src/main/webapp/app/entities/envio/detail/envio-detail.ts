import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IEnvio } from '../envio.model';

@Component({
  selector: 'jhi-envio-detail',
  templateUrl: './envio-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class EnvioDetail {
  readonly envio = input<IEnvio | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
